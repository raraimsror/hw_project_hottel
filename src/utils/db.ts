import { TypeOrmModule } from '@nestjs/typeorm';

export const DBModule = TypeOrmModule.forRoot({
  type: 'postgres',
  host: 'localhost',
  port: 5433,
  username: 'postgres',
  password: 'qwerty007',
  database: 'HW_lesson_09_booking',
  autoLoadEntities: true,
  synchronize: true,
});
