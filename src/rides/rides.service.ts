import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';


import { RidesRepository } from './rides.repository';
import { DriversRepository } from '../drivers/drivers.repository';
import { RedisService } from '../redis/redis.service';
import { CreateRideDto } from './dto/create-ride.dto';
import { DriverStatus, RideStatus } from '@prisma/client';


@Injectable()
export class RidesService {
  constructor(
    private readonly ridesRepository: RidesRepository,
    private readonly driversRepository: DriversRepository,
    private readonly redisService: RedisService,
  ) { }
  async assignRide(id: string) {
    const ride = await this.ridesRepository.findById(id);

    if (!ride) {
      throw new NotFoundException('Ride not found');
    }

    if (ride.assignedDriverId) {
      throw new BadRequestException('Ride already assigned');
    }

    const nearbyDriverIds =
      await this.redisService.getNearbyDrivers(
        ride.pickupLat,
        ride.pickupLng,
        5,
      );

    if (!nearbyDriverIds.length) {
      throw new BadRequestException(
        'No nearby drivers found',
      );
    }

    const availableDrivers =
      await this.driversRepository.findAvailableDrivers(
        nearbyDriverIds as string[],
      );

    if (!availableDrivers.length) {
      throw new BadRequestException(
        'No available drivers',
      );
    }

    const driver = availableDrivers[0];

    await this.driversRepository.updateStatus(
      driver.id,
      DriverStatus.BUSY,
    );

    return this.ridesRepository.assignDriver(
      ride.id,
      driver.id,
    );
  }

  async create(dto: CreateRideDto) {
    return this.ridesRepository.create(dto);
    // const ride = await this.ridesRepository.create(dto);

    // const nearbyDriverIds =
    //   await this.redisService.getNearbyDrivers(
    //     dto.pickupLat,
    //     dto.pickupLng,
    //     5,
    //   );

    // if (!nearbyDriverIds.length) {
    //   throw new BadRequestException(
    //     'No nearby drivers found',
    //   );
    // }

    // const availableDrivers =
    //   await this.driversRepository.findAvailableDrivers(
    //     nearbyDriverIds as string[],
    //   );

    // if (!availableDrivers.length) {
    //   throw new BadRequestException(
    //     'No available drivers',
    //   );
    // }

    // const selectedDriver = availableDrivers[0];

    // await this.driversRepository.updateStatus(
    //   selectedDriver.id,
    //   DriverStatus.BUSY,
    // );

    // return this.ridesRepository.assignDriver(
    //   ride.id,
    //   selectedDriver.id,
    // );
  }

  findAll() {
    return this.ridesRepository.findAll();
  }
  findAssigned() {
    return this.ridesRepository.findAssigned();
  }
  async findOne(id: string) {
    const ride =
      await this.ridesRepository.findById(id);

    if (!ride) {
      throw new NotFoundException('Ride not found');
    }

    return ride;
  }

  async completeRide(id: string) {
    const ride = await this.ridesRepository.findById(id);

    if (!ride) {
      throw new NotFoundException('Ride not found');
    }

    if (!ride.assignedDriverId) {
      throw new BadRequestException('No driver assigned');
    }

    // Update ride status
    await this.ridesRepository.updateStatus(
      id,
      RideStatus.COMPLETED,
    );

    // Make driver available again
    await this.driversRepository.updateStatus(
      ride.assignedDriverId,
      DriverStatus.AVAILABLE,
    );

    return {
      message: 'Ride completed successfully',
    };
  }
  findRequested() {
  return this.ridesRepository.findRequested();
}
async getNearbyDrivers(rideId: string) {
  const ride = await this.ridesRepository.findById(rideId);

  if (!ride) {
    throw new NotFoundException('Ride not found');
  }

  const nearbyDriverIds =
    await this.redisService.getNearbyDrivers(
      ride.pickupLat,
      ride.pickupLng,
      5,
    );

  if (!nearbyDriverIds.length) {
    return [];
  }

  return this.driversRepository.findAvailableDrivers(
    nearbyDriverIds as string[],
  );
}
async assignDriver(
  rideId: string,
  driverId: string,
) {
  const ride = await this.ridesRepository.findById(
    rideId,
  );

  if (!ride) {
    throw new NotFoundException('Ride not found');
  }

  const driver =
    await this.driversRepository.findById(driverId);

  if (!driver) {
    throw new NotFoundException('Driver not found');
  }

  await this.driversRepository.updateStatus(
    driver.id,
    DriverStatus.BUSY,
  );

  return this.ridesRepository.assignDriver(
    ride.id,
    driver.id,
  );
}
  // async assignRide(id: string) {
  //   const ride = await this.ridesRepository.findById(id);

  //   if (!ride) {
  //     throw new NotFoundException('Ride not found');
  //   }

  //   if (ride.assignedDriverId) {
  //     throw new BadRequestException('Ride already assigned');
  //   }

  //   const nearbyDriverIds =
  //     await this.redisService.getNearbyDrivers(
  //       ride.pickupLat,
  //       ride.pickupLng,
  //       5,
  //     );

  //   if (!nearbyDriverIds.length) {
  //     throw new BadRequestException(
  //       'No nearby drivers found',
  //     );
  //   }

  //   const availableDrivers =
  //     await this.driversRepository.findAvailableDrivers(
  //       nearbyDriverIds as string[],
  //     );

  //   if (!availableDrivers.length) {
  //     throw new BadRequestException(
  //       'No available drivers',
  //     );
  //   }

  //   const driver = availableDrivers[0];

  //   await this.driversRepository.updateStatus(
  //     driver.id,
  //     DriverStatus.BUSY,
  //   );

  //   return this.ridesRepository.assignDriver(
  //     ride.id,
  //     driver.id,
  //   );
  // }

}
