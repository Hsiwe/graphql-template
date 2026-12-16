import { Injectable } from '@nestjs/common';

@Injectable()
export class AccountLockService {
  private readonly queues = new Map<number, Promise<unknown>>();

  runExclusive<T>(accountId: number, task: () => Promise<T>): Promise<T> {
    const previous = this.queues.get(accountId) ?? Promise.resolve();

    const current = previous.then(task, task).finally(() => {
      if (this.queues.get(accountId) === current) {
        this.queues.delete(accountId);
      }
    });
    this.queues.set(accountId, current);

    return current;
  }
}
