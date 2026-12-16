import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { TransactionStatus } from '../../generated/prisma/enums.js';
import { PrismaService } from '../../prisma/prisma.service.js';
import {
  transactionDtoFromDb,
  type Transaction,
} from '../users/models/transaction.model.js';
import { AccountLockService } from './account-lock.service.js';

@Injectable()
export class WalletService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly accountLocks: AccountLockService,
  ) {}

  async addFunds(
    accountId: number,
    currency: string,
    amount: number,
  ): Promise<Transaction> {
    if (!Number.isSafeInteger(accountId) || accountId <= 0) {
      throw new BadRequestException('accountId must be a positive integer');
    }

    return this.accountLocks.runExclusive(accountId, async () => {
      const account = await this.prisma.account.findUnique({
        where: { id: accountId },
      });
      if (!account) {
        throw new NotFoundException(`account ${accountId} does not exist`);
      }
      if (account.currency !== currency) {
        throw new BadRequestException(
          `account ${accountId} currency is ${account.currency}, not ${currency}`,
        );
      }
      if (amount <= 0) {
        throw new BadRequestException('amount must be positive');
      }

      const transaction = await this.prisma.transaction.create({
        data: {
          accountToId: accountId,
          amount: BigInt(amount),
          status: TransactionStatus.COMPLETED,
          createdAt: new Date(),
        },
      });

      return transactionDtoFromDb(transaction);
    });
  }

  async withdrawFunds(
    accountId: number,
    currency: string,
    amount: number,
  ): Promise<Transaction> {
    if (!Number.isSafeInteger(accountId) || accountId <= 0) {
      throw new BadRequestException('accountId must be a positive integer');
    }

    return this.accountLocks.runExclusive(accountId, async () => {
      const account = await this.prisma.account.findUnique({
        where: { id: accountId },
      });
      if (!account) {
        throw new NotFoundException(`account ${accountId} does not exist`);
      }
      if (account.currency !== currency) {
        throw new BadRequestException(
          `account ${accountId} currency is ${account.currency}, not ${currency}`,
        );
      }
      if (amount <= 0) {
        throw new BadRequestException('amount must be positive');
      }

      const balance = await this.getBalance(accountId);
      if (amount > balance) {
        throw new BadRequestException(
          `account ${accountId} balance ${balance} is less than ${amount}`,
        );
      }

      const transaction = await this.prisma.transaction.create({
        data: {
          accountFromId: accountId,
          amount: BigInt(amount),
          status: TransactionStatus.COMPLETED,
          createdAt: new Date(),
        },
      });

      return transactionDtoFromDb(transaction);
    });
  }

  async transferFunds(
    accountFromId: number,
    accountToId: number,
    amount: number,
  ): Promise<Transaction> {
    if (!Number.isSafeInteger(accountFromId) || accountFromId <= 0) {
      throw new BadRequestException('accountFromId must be a positive integer');
    }
    if (!Number.isSafeInteger(accountToId) || accountToId <= 0) {
      throw new BadRequestException('accountToId must be a positive integer');
    }
    if (accountFromId === accountToId) {
      throw new BadRequestException('cannot transfer to the same account');
    }
    if (amount <= 0) {
      throw new BadRequestException('amount must be positive');
    }

    // To prevent deadlocks(801->101, 101->801, one waits for another)
    const [firstId, secondId] =
      accountFromId < accountToId
        ? [accountFromId, accountToId]
        : [accountToId, accountFromId];

    return this.accountLocks.runExclusive(firstId, () =>
      this.accountLocks.runExclusive(secondId, async () => {
        const [from, to] = await Promise.all([
          this.prisma.account.findUnique({ where: { id: accountFromId } }),
          this.prisma.account.findUnique({ where: { id: accountToId } }),
        ]);
        if (!from) {
          throw new NotFoundException(
            `account ${accountFromId} does not exist`,
          );
        }
        if (!to) {
          throw new NotFoundException(`account ${accountToId} does not exist`);
        }
        if (from.currency !== to.currency) {
          throw new BadRequestException(
            `cannot transfer between accounts with different currencies (${from.currency} and ${to.currency})`,
          );
        }

        const balance = await this.getBalance(accountFromId);
        if (amount > balance) {
          throw new BadRequestException(
            `account ${accountFromId} balance ${balance} is less than ${amount}`,
          );
        }

        const transaction = await this.prisma.transaction.create({
          data: {
            accountFromId,
            accountToId,
            amount: BigInt(amount),
            status: TransactionStatus.COMPLETED,
            createdAt: new Date(),
          },
        });

        return transactionDtoFromDb(transaction);
      }),
    );
  }

  private async getBalance(accountId: number): Promise<number> {
    const [incoming, outgoing] = await Promise.all([
      this.prisma.transaction.aggregate({
        where: { accountToId: accountId, status: TransactionStatus.COMPLETED },
        _sum: { amount: true },
      }),
      this.prisma.transaction.aggregate({
        where: {
          accountFromId: accountId,
          status: TransactionStatus.COMPLETED,
        },
        _sum: { amount: true },
      }),
    ]);
    return Number((incoming._sum.amount ?? 0n) - (outgoing._sum.amount ?? 0n));
  }
}
