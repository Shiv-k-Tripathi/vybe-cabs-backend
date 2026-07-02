import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RideStatus } from '@prisma/client';
import { log } from 'node:console';

@Injectable()
export class RidesRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: {
    riderName: string;
    pickupLat: number;
    pickupLng: number;
    dropLat: number;
    dropLng: number;
  }) {
    return this.prisma.ride.create({
      data,
    });
  }

  async findAll() {
    
    return this.prisma.ride.findMany({
      include: {
        assignedDriver: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findById(id: string) {
    return this.prisma.ride.findUnique({
      where: {
        id,
      },
      include: {
        assignedDriver: true,
      },
    });
  }

  async updateStatus(id: string, status: RideStatus) {
    return this.prisma.ride.update({
      where: {
        id,
      },
      data: {
        status,
      },
    });
  }
  async findRequested() {
  return this.prisma.ride.findMany({
    where: {
      status: 'REQUESTED',
    },
    orderBy: {
      createdAt: 'desc',
    },
  });
}
  async findAssigned() {
  return this.prisma.ride.findMany({
    where: {
      status: RideStatus.ASSIGNED || RideStatus.REQUESTED,
    },
    include: {
      assignedDriver: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });
}

 async assignDriver(
  rideId: string,
  driverId: string,
) {
  return this.prisma.ride.update({
    where: {
      id: rideId,
    },
    data: {
      assignedDriverId: driverId,
      status: 'ASSIGNED',
    },
    include: {
      assignedDriver: true,
    },
  });
}


}