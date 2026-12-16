import { AccountGetPayload } from '../generated/prisma/models.js';

export type AccountWithTransactionsRow = AccountGetPayload<{
  include: { incoming: true; outgoing: true };
}>;

export type TransactionRow = AccountWithTransactionsRow['incoming'][number];
