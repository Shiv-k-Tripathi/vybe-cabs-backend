import { Module } from '@nestjs/common';

import { PrismaModule } from '../prisma/prisma.module';
import { RedisModule } from '../redis/redis.module';

import { DriversController } from './drivers.controller';
import { DriversService } from './drivers.service';
import { DriversRepository } from './drivers.repository';

@Module({
  imports: [
    PrismaModule,
    RedisModule,
  ],
  controllers: [
    DriversController,
  ],
  providers: [
    DriversService,
    DriversRepository,
  ],
  exports: [
    DriversService,
    DriversRepository,
  ],
})
export class DriversModule {}