import { Field, ID, ObjectType } from '@nestjs/graphql';
import { AccountModel } from '../../../generated/prisma/models.js';
import { Transaction } from './transaction.model.js';

@ObjectType({ description: 'account' })
export class Account {
  @Field(() => ID)
  id: string;

  @Field()
  currency: string;

  @Field()
  balance: number;

  @Field()
  available: number;

  @Field(() => [Transaction])
  transactions: Transaction[];
}

export function accountDtoFromDb(
  account: AccountModel,
  transactions: Transaction[],
  balance: number,
  available: number,
): Account {
  return {
    id: String(account.id),
    currency: account.currency,
    balance,
    available,
    transactions,
  };
}
