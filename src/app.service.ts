import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHealth() {
    return {
      success: true,
      application: 'Vybe Driver Allocation Backend',
      version: '1.0.0',
      status: 'Running',
      timestamp: new Date().toISOString(),
    };
  }
}