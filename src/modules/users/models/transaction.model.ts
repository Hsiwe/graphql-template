import { Field, ID, ObjectType } from '@nestjs/graphql';
import { TransactionModel } from '../../../generated/prisma/models.js';

@ObjectType({ description: 'transaction' })
export class Transaction {
  @Field(() => ID)
  id: string;

  @Field()
  amount: number;

  @Field()
  createdAt: Date;

  @Field()
  status: string;

  @Field(() => Number, { nullable: true })
  accountFromId: number | null;

  @Field(() => Number, { nullable: true })
  accountToId: number | null;
}

export function transactionDtoFromDb(
  dbTransaction: TransactionModel,
): Transaction {
  return {
    id: String(dbTransaction.id),
    amount: Number(dbTransaction.amount),
    createdAt: dbTransaction.createdAt,
    status: dbTransaction.status,
    accountFromId: dbTransaction.accountFromId,
    accountToId: dbTransaction.accountToId,
  };
}
