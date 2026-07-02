import { Injectable } from '@nestjs/common';
import { RedisService } from '../redis/redis.service';
import { CreateDriverDto } from './dto/create-driver.dto';
import { UpdateLocationDto } from './dto/update-location.dto';
import { DriversRepository } from './drivers.repository';


@Injectable()
export class DriversService {
  constructor(
    private readonly driversRepository: DriversRepository,
    private readonly redisService: RedisService,
  ) {}

  async create(createDriverDto: CreateDriverDto) {
  const driver = await this.driversRepository.create(createDriverDto);

  await this.redisService.addDriverLocation(
    driver.id,
    driver.latitude,
    driver.longitude,
  );

  return driver;
}

async updateLocation(id: string, dto: UpdateLocationDto) {
  const driver = await this.driversRepository.updateLocation(
    id,
    dto.latitude,
    dto.longitude,
  );

  await this.redisService.addDriverLocation(
    id,
    dto.latitude,
    dto.longitude,
  );

  return driver;
}
 async getAvailableDriver(
    latitude: number,
    longitude: number,
    radius = 5,
  ) {
    const drivers = await this.redisService.getNearbyDrivers(
      latitude,
      longitude,
      radius,
    );

    if (!drivers || drivers.length === 0) return null;

    return drivers.find((d: any) => d.isAvailable === true) || null;
  }

async getNearbyDrivers(
  latitude: number,
  longitude: number,
  radius = 5,
) {
  return this.redisService.getNearbyDrivers(
    latitude,
    longitude,
    radius,
  );
}

  async findAll() {
    return this.driversRepository.findAll();
  }

  async findOne(id: string) {
    return this.driversRepository.findById(id);
  }
}

