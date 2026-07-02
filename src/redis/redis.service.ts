import { Injectable, OnModuleDestroy } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class RedisService implements OnModuleDestroy {
  private readonly redis: Redis;

  constructor() {
    this.redis = new Redis({
      host: process.env.REDIS_HOST || '127.0.0.1',
      port: Number(process.env.REDIS_PORT) || 6379,
    });

    this.redis.on('connect', () => {
      console.log('✅ Redis Connected');
    });

    this.redis.on('error', (err) => {
      console.error(err);
    });
  }

  getClient() {
    return this.redis;
  }

  async addDriverLocation(
    driverId: string,
    latitude: number,
    longitude: number,
  ) {
    await this.redis.geoadd(
      'driver_locations',
      longitude,
      latitude,
      driverId,
    );
  }

  async getNearbyDrivers(
    latitude: number,
    longitude: number,
    radius = 5,
  ) {
    return this.redis.geosearch(
      'driver_locations',
      'FROMLONLAT',
      longitude,
      latitude,
      'BYRADIUS',
      radius,
      'km',
    );
  }

  async onModuleDestroy() {
    await this.redis.quit();
  }
}