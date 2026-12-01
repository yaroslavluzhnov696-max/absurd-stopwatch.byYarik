import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StopwatchController } from './stopwatch.controller';
import { StopwatchService } from './stopwatch.service';
import { StopwatchEvent } from './entities/stopwatch-event.entity';

@Module({
  imports: [TypeOrmModule.forFeature([StopwatchEvent])],
  controllers: [StopwatchController],
  providers: [StopwatchService],
})
export class StopwatchModule {}