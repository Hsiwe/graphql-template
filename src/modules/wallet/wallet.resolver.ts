import { Args, ID, Int, Mutation, Resolver } from '@nestjs/graphql';
import { WalletService } from './wallet.service.js';
import { Transaction } from '../users/models/transaction.model.js';

@Resolver(() => Transaction)
export class WalletResolver {
  constructor(private readonly walletService: WalletService) {}

  @Mutation(() => Transaction)
  addFunds(
    @Args('accountId', { type: () => ID }) accountId: string,
    @Args('currency') currency: string,
    @Args('amount', { type: () => Int }) amount: number,
  ): Promise<Transaction> {
    return this.walletService.addFunds(Number(accountId), currency, amount);
  }

  @Mutation(() => Transaction)
  withdrawFunds(
    @Args('accountId', { type: () => ID }) accountId: string,
    @Args('currency') currency: string,
    @Args('amount', { type: () => Int }) amount: number,
  ): Promise<Transaction> {
    return this.walletService.withdrawFunds(
      Number(accountId),
      currency,
      amount,
    );
  }

  @Mutation(() => Transaction)
  transferFunds(
    @Args('accountFrom', { type: () => ID }) accountFrom: string,
    @Args('accountTo', { type: () => ID }) accountTo: string,
    @Args('amount', { type: () => Int }) amount: number,
  ): Promise<Transaction> {
    return this.walletService.transferFunds(
      Number(accountFrom),
      Number(accountTo),
      amount,
    );
  }
}
