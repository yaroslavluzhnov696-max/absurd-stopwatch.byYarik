import { IsNumber, IsString, Min, Max, IsNotEmpty } from 'class-validator';

export class CreateStopwatchEventDto {
  @IsNumber()
  @Min(0, { message: 'Время не может быть отрицательным. Вы что, из прошлого?' })
  @Max(13800000000, { message: 'Время не может превышать возраст Вселенной. Это подозрительно.' })
  durationInSeconds: number;

  @IsString()
  @IsNotEmpty()
  stopwatchName: string;

  @IsString()
  @IsNotEmpty()
  userId: string;
}