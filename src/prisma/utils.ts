import { TransactionStatus } from '../generated/prisma/enums.js';
import { TransactionRow } from './types.js';

export const sumByStatus = (
  transactions: readonly TransactionRow[],
  status: TransactionStatus,
): number =>
  Number(
    transactions
      .filter((transaction) => transaction.status === status)
      .reduce((total, transaction) => total + transaction.amount, 0n),
  );

export const monthOf = (createdAt: Date): string =>
  createdAt.toISOString().slice(0, 7);
