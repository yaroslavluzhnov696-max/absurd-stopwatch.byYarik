import { Controller, Post, Body, Get, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { StopwatchService } from './stopwatch.service';
import { CreateStopwatchEventDto } from './dto/create-stopwatch-event.dto';
import { StopwatchEvent } from './entities/stopwatch-event.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('Хронометр Абсурда (Секундомер)')
@Controller('stopwatch')
export class StopwatchController {
  constructor(private readonly stopwatchService: StopwatchService) {}

  @Post('stop')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({
    summary: 'Остановить секундомер и сохранить результат в базу',
    description: 'Внимание: этот эндпоинт может вызвать парадокс. Используйте с осторожностью.'
  })
  @ApiResponse({ status: 201, description: 'Время сохранено. Вселенная в порядке.', type: StopwatchEvent })
  @ApiResponse({ status: 400, description: 'Вы передали невозможное время. Вы что, взломали матрицу?' })
  async stop(@Body() createDto: CreateStopwatchEventDto, @Request() req: any): Promise<StopwatchEvent> {
    createDto.userId = req.user.userId;
    return this.stopwatchService.stopAndSave(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Получить историю всех замеров (даже тех, что были в будущем)' })
  async findAll(): Promise<StopwatchEvent[]> {
    return this.stopwatchService.findAll();
  }
}