import { Module } from '@nestjs/common';
import { AccountLockService } from './account-lock.service.js';
import { WalletResolver } from './wallet.resolver.js';
import { WalletService } from './wallet.service.js';

@Module({
  providers: [WalletResolver, WalletService, AccountLockService],
})
export class WalletModule {}
