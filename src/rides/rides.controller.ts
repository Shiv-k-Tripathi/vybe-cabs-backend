import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';

import { RidesService } from './rides.service';
import { CreateRideDto } from './dto/create-ride.dto';

@Controller('rides')
export class RidesController {
  constructor(
    private readonly ridesService: RidesService,
  ) {}

  @Post()
  create(@Body() dto: CreateRideDto) {
    return this.ridesService.create(dto);
  }

  @Get()
  findAll() {
    return this.ridesService.findAll();
  }

  @Get('requested')
  findRequested() {
    return this.ridesService.findRequested();
  }

  @Get('assigned')
  findAssigned() {
    return this.ridesService.findAssigned();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ridesService.findOne(id);
  }

  // NEW API
  @Get(':id/nearby-drivers')
  getNearbyDrivers(
    @Param('id') id: string,
  ) {
    return this.ridesService.getNearbyDrivers(id);
  }

  // NEW API
  @Patch(':rideId/assign/:driverId')
  assignDriver(
    @Param('rideId') rideId: string,
    @Param('driverId') driverId: string,
  ) {
    return this.ridesService.assignDriver(
      rideId,
      driverId,
    );
  }

  @Patch(':id/complete')
  completeRide(
    @Param('id') id: string,
  ) {
    return this.ridesService.completeRide(id);
  }
}