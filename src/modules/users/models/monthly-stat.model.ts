import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType({ description: 'monthly stat' })
export class MonthlyStat {
  @Field()
  month: string;

  @Field()
  currency: string;

  @Field()
  income: number;

  @Field()
  expense: number;

  @Field(() => Int)
  count: number;
}
