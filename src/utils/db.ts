import { TypeOrmModule } from '@nestjs/typeorm';

export const DBModule = TypeOrmModule.forRoot({
  type: 'postgres',
  host: 'localhost',
  port: 5433,
  username: 'postgres',
  password: 'qwerty007',
  database: 'HW_hotel_booking',
  autoLoadEntities: true,
  synchronize: true,
});
