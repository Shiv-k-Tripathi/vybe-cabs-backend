import { Injectable } from '@nestjs/common';
import { DriversService } from '../drivers/drivers.service';
import { WebsocketGateway } from '../websocket/websocket.gateway';
import { log } from 'node:console';

@Injectable()
export class RideAllocationService {
  constructor(
    private readonly driversService: DriversService,
    private readonly websocketGateway: WebsocketGateway,
  ) {}

  async assignRide(ride: any) {
    const { pickupLatitude, pickupLongitude } = ride;

    // ✅ find nearest available driver
    const driver = await this.driversService.getAvailableDriver(
      pickupLatitude,
      pickupLongitude,
      5,
    );
log(driver)
    if (!driver || !driver) {
      return {
        success: false,
        message: 'No available driver',
      };
    }

    // ✅ send real-time ride request
    this.websocketGateway.sendRideRequest('driver', ride);

    return {
      success: true,
      driverId: driver,
    };
  }
}