# Хронометр Абсурда (Absurd Stopwatch API)

Бэкенд для измерения абсурда в секундах. Проект выполнен на NestJS с использованием PostgreSQL, TypeORM, Swagger и JWT-аутентификации. Это не просто секундомер, а инструмент для фиксации хрональных аномалий в базе данных.

## 🛠 Стек технологий
- **NestJS** — прогрессивный Node.js фреймворк для построения масштабируемых серверных приложений.
- **PostgreSQL** — надежная реляционная база данных.
- **TypeORM** — ORM для работы с базой данных.
- **Swagger** — интерактивная документация API.
- **JWT + Passport** — аутентификация и защита маршрутов.
- **Bcrypt** — хеширование паролей.
- **class-validator** — валидация входящих данных (DTO).

## Установка и запуск

1. **Установите зависимости:**
   ```bash
   npm install
   @nestjs/common 
   @nestjs/core 
   @nestjs/platform-express 
   @nestjs/typeorm typeorm pg 
   @nestjs/config 
   @nestjs/jwt 
   @nestjs/passport passport passport-jwt bcrypt class-validator class-transformer @nestjs/swagger swagger-ui-express reflect-metadata rxjs