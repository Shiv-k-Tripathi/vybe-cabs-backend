import { Type } from 'class-transformer';
import { IsNumber, IsString } from 'class-validator';

export class CreateRideDto {
  @IsString()
  riderName!: string;

  @Type(() => Number)
  @IsNumber()
  pickupLat!: number;

  @Type(() => Number)
  @IsNumber()
  pickupLng!: number;

  @Type(() => Number)
  @IsNumber()
  dropLat!: number;

  @Type(() => Number)
  @IsNumber()
  dropLng!: number;
}