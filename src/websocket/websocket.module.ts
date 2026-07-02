import { Module } from '@nestjs/common';

import { DriversModule } from '../drivers/drivers.module';

import { WebsocketGateway } from './websocket.gateway';

@Module({
  imports: [DriversModule],
  providers: [WebsocketGateway],
  exports: [WebsocketGateway],
})
export class WebsocketModule {}