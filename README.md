Wallet
======

Backend for a wallet: NestJS + Prisma + GraphQL + Docker.

## Getting started

### Docker container
```bash
docker compose up # (database + app replicas behind nginx)
docker compose stop # and remove containers and volumes
```

### Without docker
```bash
npm run start:dev
```

## Prisma schemas and migrations
Generate Prisma client with
```bash
npm run postinstall
```

And run migrations with
```bash
npm run migrate:prod
```

## Examples of requests

For user `Alice`:
```json
{
  "data": {
    "user": {
      "name": "Alice",
      "accounts": [
        {
          "currency": "USD",
          "balance": 592368,
          "available": 547301,
          "id": "101",
          "transactions": [
            {
              "amount": 250010,
              "createdAt": "2025-12-15T09:00:00.000Z"
            },
            {
              "amount": 10,
              "createdAt": "2026-01-02T10:00:00.000Z"
            },
            {
              "amount": 20,
              "createdAt": "2026-01-02T10:05:00.000Z"
            },
            {
              "amount": 4567,
              "createdAt": "2026-01-05T18:00:00.000Z"
            },
            {
              "amount": 4567,
              "createdAt": "2026-01-06T03:00:00.000Z"
            },
            {
              "amount": 100000,
              "createdAt": "2026-01-10T12:00:00.000Z"
            },
            {
              "amount": 250010,
              "createdAt": "2026-01-15T09:00:00.000Z"
            },
            {
              "amount": 19999,
              "createdAt": "2026-01-20T14:00:00.000Z"
            },
            {
              "amount": 5000,
              "createdAt": "2026-01-25T11:00:00.000Z"
            },
            {
              "amount": 2000,
              "createdAt": "2026-01-31T23:59:59.999Z"
            },
            {
              "amount": 30,
              "createdAt": "2026-02-01T00:00:00.000Z"
            },
            {
              "amount": 1234,
              "createdAt": "2026-02-01T04:30:00.000Z"
            },
            {
              "amount": 4999,
              "createdAt": "2026-02-03T11:00:00.000Z"
            },
            {
              "amount": 3333,
              "createdAt": "2026-02-10T10:00:00.000Z"
            },
            {
              "amount": 3333,
              "createdAt": "2026-02-11T10:00:00.000Z"
            },
            {
              "amount": 3333,
              "createdAt": "2026-02-12T10:00:00.000Z"
            },
            {
              "amount": 15000,
              "createdAt": "2026-02-14T10:00:00.000Z"
            },
            {
              "amount": 7525,
              "createdAt": "2026-02-15T10:00:00.000Z"
            },
            {
              "amount": 110000,
              "createdAt": "2026-02-20T12:00:00.000Z"
            },
            {
              "amount": 10000,
              "createdAt": "2026-02-28T22:00:00.000Z"
            },
            {
              "amount": 30000,
              "createdAt": "2026-03-05T10:00:00.000Z"
            },
            {
              "amount": 8000,
              "createdAt": "2026-03-06T10:00:00.000Z"
            },
            {
              "amount": 6450,
              "createdAt": "2026-03-07T10:00:00.000Z"
            },
            {
              "amount": 2500,
              "createdAt": "2026-03-08T10:00:00.000Z"
            },
            {
              "amount": 2500,
              "createdAt": "2026-03-09T10:00:00.000Z"
            },
            {
              "amount": 100000,
              "createdAt": "2026-03-10T10:00:00.000Z"
            },
            {
              "amount": 250010,
              "createdAt": "2026-03-12T09:00:00.000Z"
            },
            {
              "amount": 50000,
              "createdAt": "2026-03-20T12:00:00.000Z"
            },
            {
              "amount": 20000,
              "createdAt": "2026-04-01T12:00:00.000Z"
            },
            {
              "amount": 997,
              "createdAt": "2026-12-01T08:00:00.000Z"
            },
            {
              "amount": 10000,
              "createdAt": "2026-12-15T10:26:59.645Z"
            },
            {
              "amount": 1000,
              "createdAt": "2026-12-15T10:27:08.023Z"
            },
            {
              "amount": 1000,
              "createdAt": "2026-12-15T10:27:08.023Z"
            },
            {
              "amount": 1000,
              "createdAt": "2026-12-15T10:27:08.028Z"
            },
            {
              "amount": 1000,
              "createdAt": "2026-12-15T10:27:08.031Z"
            },
            {
              "amount": 1000,
              "createdAt": "2026-12-15T10:27:08.033Z"
            },
            {
              "amount": 1000,
              "createdAt": "2026-12-15T10:27:08.036Z"
            },
            {
              "amount": 1000,
              "createdAt": "2026-12-15T10:27:08.038Z"
            },
            {
              "amount": 1000,
              "createdAt": "2026-12-15T10:27:08.041Z"
            },
            {
              "amount": 1000,
              "createdAt": "2026-12-15T10:27:08.043Z"
            },
            {
              "amount": 1000,
              "createdAt": "2026-12-15T10:27:08.045Z"
            }
          ]
        },
        {
          "currency": "USD",
          "balance": 50123,
          "available": 30123,
          "id": "102",
          "transactions": [
            {
              "amount": 100000,
              "createdAt": "2026-01-10T12:00:00.000Z"
            },
            {
              "amount": 123,
              "createdAt": "2026-02-01T00:00:01.000Z"
            },
            {
              "amount": 50000,
              "createdAt": "2026-03-20T12:00:00.000Z"
            },
            {
              "amount": 20000,
              "createdAt": "2026-04-01T12:00:00.000Z"
            }
          ]
        },
        {
          "currency": "EUR",
          "balance": 97262,
          "available": 97262,
          "id": "103",
          "transactions": [
            {
              "amount": 101200,
              "createdAt": "2026-02-20T12:00:00.000Z"
            },
            {
              "amount": 1999,
              "createdAt": "2026-02-22T10:00:00.000Z"
            },
            {
              "amount": 1999,
              "createdAt": "2026-02-23T10:00:00.000Z"
            },
            {
              "amount": 1999,
              "createdAt": "2026-02-24T10:00:00.000Z"
            },
            {
              "amount": 1999,
              "createdAt": "2026-03-03T10:00:00.000Z"
            },
            {
              "amount": 70,
              "createdAt": "2026-03-25T10:00:00.000Z"
            },
            {
              "amount": 10,
              "createdAt": "2026-03-26T10:00:00.000Z"
            },
            {
              "amount": 50000,
              "createdAt": "2026-04-02T10:00:00.000Z"
            }
          ]
        },
        {
          "currency": "GBP",
          "balance": 0,
          "available": 0,
          "id": "104",
          "transactions": []
        }
      ],
      "monthlyStats": [
        {
          "month": "2025-12",
          "income": 250010,
          "expense": 0,
          "count": 1,
          "currency": "USD"
        },
        {
          "month": "2026-01",
          "income": 255040,
          "expense": 26566,
          "count": 7,
          "currency": "USD"
        },
        {
          "month": "2026-02",
          "income": 101200,
          "expense": 5997,
          "count": 4,
          "currency": "EUR"
        },
        {
          "month": "2026-02",
          "income": 22677,
          "expense": 121233,
          "count": 10,
          "currency": "USD"
        },
        {
          "month": "2026-03",
          "income": 2069,
          "expense": 10,
          "count": 3,
          "currency": "EUR"
        },
        {
          "month": "2026-03",
          "income": 250010,
          "expense": 6450,
          "count": 2,
          "currency": "USD"
        },
        {
          "month": "2026-12",
          "income": 20000,
          "expense": 997,
          "count": 12,
          "currency": "USD"
        }
      ]
    }
  }
}
```

For user `Bob`:
```json
{
  "data": {
    "user": {
      "name": "Bob",
      "accounts": [
        {
          "currency": "USD",
          "balance": 62057,
          "available": 56057,
          "id": "201",
          "transactions": [
            {
              "amount": 180000,
              "createdAt": "2026-01-15T09:00:00.000Z"
            },
            {
              "amount": 25000,
              "createdAt": "2026-01-20T10:00:00.000Z"
            },
            {
              "amount": 12500,
              "createdAt": "2026-02-02T10:00:00.000Z"
            },
            {
              "amount": 15000,
              "createdAt": "2026-02-14T10:00:00.000Z"
            },
            {
              "amount": 7525,
              "createdAt": "2026-02-15T10:00:00.000Z"
            },
            {
              "amount": 50000,
              "createdAt": "2026-02-18T12:00:00.000Z"
            },
            {
              "amount": 8888,
              "createdAt": "2026-03-01T07:59:59.999Z"
            },
            {
              "amount": 40000,
              "createdAt": "2026-03-10T10:00:00.000Z"
            },
            {
              "amount": 10,
              "createdAt": "2026-03-15T10:00:00.000Z"
            },
            {
              "amount": 10,
              "createdAt": "2026-03-16T10:00:00.000Z"
            },
            {
              "amount": 10,
              "createdAt": "2026-03-17T10:00:00.000Z"
            },
            {
              "amount": 6000,
              "createdAt": "2026-03-18T10:00:00.000Z"
            },
            {
              "amount": 1000,
              "createdAt": "2026-03-19T10:00:00.000Z"
            },
            {
              "amount": 40000,
              "createdAt": "2026-04-05T10:00:00.000Z"
            },
            {
              "amount": 40000,
              "createdAt": "2026-04-20T10:00:00.000Z"
            }
          ]
        },
        {
          "currency": "EUR",
          "balance": 30940,
          "available": 30940,
          "id": "202",
          "transactions": [
            {
              "amount": 46000,
              "createdAt": "2026-02-18T12:00:00.000Z"
            },
            {
              "amount": 20000,
              "createdAt": "2026-02-19T10:00:00.000Z"
            },
            {
              "amount": 5000,
              "createdAt": "2026-03-01T10:00:00.000Z"
            },
            {
              "amount": 70,
              "createdAt": "2026-03-25T10:00:00.000Z"
            },
            {
              "amount": 10,
              "createdAt": "2026-03-26T10:00:00.000Z"
            }
          ]
        },
        {
          "currency": "EUR",
          "balance": 15000,
          "available": 11667,
          "id": "203",
          "transactions": [
            {
              "amount": 20000,
              "createdAt": "2026-02-19T10:00:00.000Z"
            },
            {
              "amount": 5000,
              "createdAt": "2026-03-01T10:00:00.000Z"
            },
            {
              "amount": 3333,
              "createdAt": "2026-03-02T10:00:00.000Z"
            },
            {
              "amount": 10000,
              "createdAt": "2026-03-04T10:00:00.000Z"
            }
          ]
        }
      ],
      "monthlyStats": [
        {
          "month": "2026-01",
          "income": 180000,
          "expense": 25000,
          "count": 2,
          "currency": "USD"
        },
        {
          "month": "2026-02",
          "income": 46000,
          "expense": 0,
          "count": 1,
          "currency": "EUR"
        },
        {
          "month": "2026-02",
          "income": 12500,
          "expense": 57525,
          "count": 3,
          "currency": "USD"
        },
        {
          "month": "2026-03",
          "income": 10,
          "expense": 70,
          "count": 2,
          "currency": "EUR"
        },
        {
          "month": "2026-03",
          "income": 1000,
          "expense": 48918,
          "count": 6,
          "currency": "USD"
        },
        {
          "month": "2026-04",
          "income": 40000,
          "expense": 40000,
          "count": 2,
          "currency": "USD"
        }
      ]
    }
  }
}
```

For user `Charlie`:
```json
{
  "data": {
    "user": {
      "name": "Charlie",
      "accounts": [
        {
          "currency": "USD",
          "balance": 104723,
          "available": 92723,
          "id": "301",
          "transactions": [
            {
              "amount": 100000,
              "createdAt": "2026-01-01T01:00:00.000Z"
            },
            {
              "amount": 25000,
              "createdAt": "2026-01-20T10:00:00.000Z"
            },
            {
              "amount": 7777,
              "createdAt": "2026-01-22T10:00:00.000Z"
            },
            {
              "amount": 12500,
              "createdAt": "2026-02-02T10:00:00.000Z"
            },
            {
              "amount": 12000,
              "createdAt": "2026-02-05T10:00:00.000Z"
            },
            {
              "amount": 12000,
              "createdAt": "2026-02-06T10:00:00.000Z"
            },
            {
              "amount": 12000,
              "createdAt": "2026-03-02T10:00:00.000Z"
            },
            {
              "amount": 500000,
              "createdAt": "2026-03-03T10:00:00.000Z"
            }
          ]
        },
        {
          "currency": "GBP",
          "balance": 0,
          "available": 0,
          "id": "302",
          "transactions": [
            {
              "amount": 30000,
              "createdAt": "2026-03-04T10:00:00.000Z"
            },
            {
              "amount": 30000,
              "createdAt": "2026-03-05T10:00:00.000Z"
            }
          ]
        }
      ],
      "monthlyStats": [
        {
          "month": "2026-01",
          "income": 125000,
          "expense": 7777,
          "count": 3,
          "currency": "USD"
        },
        {
          "month": "2026-02",
          "income": 0,
          "expense": 24500,
          "count": 2,
          "currency": "USD"
        },
        {
          "month": "2026-03",
          "income": 12000,
          "expense": 0,
          "count": 1,
          "currency": "USD"
        }
      ]
    }
  }
}
```
