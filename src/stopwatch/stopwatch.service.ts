export const test = 1;
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { StopwatchEvent } from './entities/stopwatch-event.entity';
import { CreateStopwatchEventDto } from './dto/create-stopwatch-event.dto';

@Injectable()
export class StopwatchService {
  constructor(
    @InjectRepository(StopwatchEvent)
    private readonly stopwatchRepository: Repository<StopwatchEvent>,
  ) {}

  async stopAndSave(dto: CreateStopwatchEventDto): Promise<StopwatchEvent> {
    const { durationInSeconds, stopwatchName, userId } = dto;

    // Генерация абсурдного вердикта
    let verdict = '';
    let eventType = 'NORMAL';

    if (durationInSeconds < 0.001) {
      verdict = 'Вы остановили время. Вы — Кронос.';
      eventType = 'COSMIC';
    } else if (durationInSeconds < 0.5) {
      verdict = 'Быстрее, чем свет. Но вы всё еще платите налоги.';
      eventType = 'ABSURD';
    } else if (durationInSeconds >= 0.5 && durationInSeconds < 5) {
      verdict = 'Среднестатистический чих. Поздравляем.';
      eventType = 'NORMAL';
    } else if (durationInSeconds >= 5 && durationInSeconds < 60) {
      verdict = 'Время, за которое чайник почти закипел. Вы почти продуктивны.';
      eventType = 'NORMAL';
    } else if (durationInSeconds >= 60 && durationInSeconds < 3600) {
      verdict = 'Вы засекли время, за которое сварится яйцо. Или ваша карьера.';
      eventType = 'ABSURD';
    } else if (durationInSeconds >= 3600) {
      verdict = 'Вы засекли время, за которое человечество осознает свои ошибки. Не дождетесь.';
      eventType = 'COSMIC';
    }

    // Дополнительный бред: случайное "проклятие"
    const curses = [
      'Вас постигнет неудача в виде забытого пароля.',
      'Следующий ваш заказ в доставке опоздает на 5 минут.',
      'Вы встретите черную кошку (виртуально).',
      'Ваш API ответит 418 I\'m a teapot в следующий раз.',
    ];
    const randomCurse = curses[Math.floor(Math.random() * curses.length)];

    const event = this.stopwatchRepository.create({
      durationInSeconds,
      verdict: `${verdict} | ${randomCurse}`,
      userId,
      eventType,
    });

    return this.stopwatchRepository.save(event);
  }

  async findAll(): Promise<StopwatchEvent[]> {
    return this.stopwatchRepository.find({ order: { createdAt: 'DESC' } });
  }
}