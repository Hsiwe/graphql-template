import { Field, ID, ObjectType } from '@nestjs/graphql';
import { UserModel } from '../../../generated/prisma/models.js';
import { Account } from './account.model.js';
import { MonthlyStat } from './monthly-stat.model.js';

@ObjectType({ description: 'user' })
export class User {
  @Field(() => ID)
  id: string;

  @Field()
  name: string;

  @Field(() => [Account])
  accounts: Account[];

  @Field(() => [MonthlyStat])
  monthlyStats: MonthlyStat[];
}

export function userDtoFromDb(
  user: UserModel,
  accounts: Account[],
  monthlyStats: MonthlyStat[],
): User {
  return {
    id: String(user.id),
    name: user.name,
    accounts,
    monthlyStats,
  };
}
