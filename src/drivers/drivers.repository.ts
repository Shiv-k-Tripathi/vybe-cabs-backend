import { Injectable } from '@nestjs/common';
import { DriverStatus } from '@prisma/client';

import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DriversRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: any) {
    return this.prisma.driver.create({
      data,
    });
  }

  async findAll() {
    return this.prisma.driver.findMany();
  }

  async findById(id: string) {
    return this.prisma.driver.findUnique({
      where: { id },
    });
  }

  async updateLocation(
    id: string,
    latitude: number,
    longitude: number,
  ) {
    return this.prisma.driver.update({
      where: { id },
      data: {
        latitude,
        longitude,
      },
    });
  }
//   async findById(id: string) {
//   return this.prisma.driver.findUnique({
//     where: {
//       id,
//     },
//   });
// }

  async findAvailableDrivers(ids: string[]) {
    return this.prisma.driver.findMany({
      where: {
        id: {
          in: ids,
        },
        status: DriverStatus.AVAILABLE,
      },
    });
  }

  async updateStatus(
    id: string,
    status: DriverStatus,
  ) {
    return this.prisma.driver.update({
      where: { id },
      data: {
        status,
      },
    });
  }
async updateSocketId(
  driverId: string,
  socketId: string,
) {
  return this.prisma.driver.update({
    where: {
      id: driverId,
    },
    data: {
      socketId,
    },
  });
}
  
}