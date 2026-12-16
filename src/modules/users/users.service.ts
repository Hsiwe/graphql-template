import { Injectable } from '@nestjs/common';
import { TransactionStatus } from '../../generated/prisma/enums.js';
import { PrismaService } from '../../prisma/prisma.service.js';
import { Account, accountDtoFromDb } from './models/account.model.js';
import { MonthlyStat } from './models/monthly-stat.model.js';
import { User, userDtoFromDb } from './models/user.model.js';
import { transactionDtoFromDb } from './models/transaction.model.js';
import {
  AccountWithTransactionsRow,
  TransactionRow,
} from '../../prisma/types.js';
import { monthOf, sumByStatus } from '../../prisma/utils.js';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async getUser(name: string): Promise<User | null> {
    const row = await this.prisma.user.findFirst({
      where: { name },
      include: { accounts: { include: { incoming: true, outgoing: true } } },
    });
    if (!row) {
      return null;
    }

    const ownAccountIds = new Set(row.accounts.map((account) => account.id));
    const accounts: Account[] = row.accounts.map((account) => {
      const balance =
        sumByStatus(account.incoming, TransactionStatus.COMPLETED) -
        sumByStatus(account.outgoing, TransactionStatus.COMPLETED);
      return accountDtoFromDb(
        account,
        [...account.incoming, ...account.outgoing].map(transactionDtoFromDb),
        balance,
        balance - sumByStatus(account.outgoing, TransactionStatus.HELD),
      );
    });

    return userDtoFromDb(
      row,
      accounts,
      this.buildMonthlyStats(row.accounts, ownAccountIds),
    );
  }

  private buildMonthlyStats(
    accounts: AccountWithTransactionsRow[],
    ownAccountIds: Set<number>,
  ): MonthlyStat[] {
    const entries = new Map<string, MonthlyStat>();

    const accumulate = (
      account: AccountWithTransactionsRow,
      transaction: TransactionRow,
      accType: 'income' | 'expense',
      counterpartyId: number | null,
    ): void => {
      if (transaction.status !== TransactionStatus.COMPLETED) {
        return;
      }
      if (counterpartyId !== null && ownAccountIds.has(counterpartyId)) {
        return;
      }
      const month = monthOf(transaction.createdAt);
      const key = `${month}|${account.currency}`;
      const entry = entries.get(key) ?? {
        month,
        currency: account.currency,
        income: 0,
        expense: 0,
        count: 0,
      };
      entry[accType] += Number(transaction.amount);
      entry.count += 1;
      entries.set(key, entry);
    };

    for (const account of accounts) {
      for (const transaction of account.incoming) {
        accumulate(account, transaction, 'income', transaction.accountFromId);
      }
      for (const transaction of account.outgoing) {
        accumulate(account, transaction, 'expense', transaction.accountToId);
      }
    }

    return [...entries.values()].sort(
      (a, b) =>
        a.month.localeCompare(b.month) || a.currency.localeCompare(b.currency),
    );
  }
}
