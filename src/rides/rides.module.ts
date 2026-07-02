import { Module } from '@nestjs/common';

import { PrismaModule } from '../prisma/prisma.module';
import { RedisModule } from '../redis/redis.module';
import { DriversModule } from '../drivers/drivers.module';

import { RidesController } from './rides.controller';
import { RidesService } from './rides.service';
import { RidesRepository } from './rides.repository';

@Module({
  imports: [
    PrismaModule,
    RedisModule,
    DriversModule,
  ],
  controllers: [RidesController],
  providers: [
    RidesService,
    RidesRepository,
  ],
})
export class RidesModule {}