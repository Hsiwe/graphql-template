# Decisions

Why this project is built the way it is, in the owner's own words. Each
`<!-- OWNER: ... -->` block is for you to replace with your answer.

## Money type

Chosen: `amount` is `BigInt`

Storing amount as BigInt and stores cents(or some other lowest currency denominator) 
because `Float` is just a bad idea(rounding errors), something like 
`numeric(19,4)` can be fine too, but it requires more code to handle.

If we used Float instead, then API responses would contain decimal points, so
for example instead of `balance: 592368` it would return `balance: 5923.68`

## Primary keys and seed data

Chosen: `SERIAL` ids.

The first id hits a PK conflict because the seed transaction does not advance
PG sequences. Fixed it by running setval() + pg_get_serial_sequence.
Created a new migration that does it automatically.


## Balance and available

Chosen: 
`balance` = (sum of COMPLETED incoming) - (COMPLETED outgoing)
transactions 
`available` = `balance` - (HELD outgoing (reserved))
FAILED never counts

For example: EUR account of user Alice has: 
`{"balance": 97262, "available": 97262}` because there are no outgoing HELD
transactions.


## Monthly stats

Chosen: months are cut by UTC `YYYY-MM`; 
Each statistic is scoped per currency (one row per month/currency pair)
Self-transfers between accounts of the same user do not count as income or
expense, also only COMPLETED transactions are counted.

## Mutations and concurrency

Chosen: mutations on one account are serialized in-process by a per-account
promise chain, with no database-level locks.
This is safe across replicas because nginx pins each client to a single replica
with consistent hashing.

But it can be dangerous if one client has different devices with different IPs,
or if withdrawals can come from external resources. In case we need a true
distributed lock use something like Redis+Redlock or Postgresql serialization.

## Nested data in GraphQL

Chosen: the `user` query loads the whole aggregate(over-fetches) in a single 
db call (user with accounts, each with incoming and outgoing transactions) 
and computes `balance`, `available` and `monthlyStats` in TypeScript.

Most user queries will need accounts+transactions info anyway(there are basically
no other data to be fetched). So if we try to remove over-fetching we will just
waste time on something that will not be relevant most of the time.

## Database initialization

Chosen: prisma migrate deploy

Migrations are called from Dockerfile before starting the app.
Prisma migrations already take advisory lock on Postgres migration table, so
they run exactly once.


## Dockerfile

Chosen: Use node:alpine base image, install dependencies and run the app

Final image has dependencies, runs migrations and the app itself. Size is ~750Mb,
startup time around 6 seconds on local machine.

## Replicas

Chosen: `app` runs as two replicas (`deploy.replicas: 2`,
docker-compose.yml); nginx uses `hash $remote_addr consistent` to pin each 
client to a single replica with.

The simplest way since we already have docker-compose.yml, so we don't have to
use tools like pm2.
