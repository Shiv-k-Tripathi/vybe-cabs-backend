import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';

import { Server, Socket } from 'socket.io';

import { DriversRepository } from '../drivers/drivers.repository';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class WebsocketGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer()
  server!: Server;

  constructor(
    private readonly driversRepository: DriversRepository,
  ) {}

  handleConnection(client: Socket) {
    console.log(`Socket Connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    console.log(`Socket Disconnected: ${client.id}`);
  }

  @SubscribeMessage('driver-online')
  async driverOnline(
    @ConnectedSocket() client: Socket,
    @MessageBody() payload: { driverId: string },
  ) {
    await this.driversRepository.updateSocketId(
      payload.driverId,
      client.id,
    );

    client.emit('registered', {
      success: true,
      socketId: client.id,
    });
  }

  sendRideRequest(socketId: string, ride: any) {
    this.server.to(socketId).emit('ride-request', ride);
  }
}