import {Module} from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Booking } from './booking.entity.js';



@Module({
    imports: [TypeOrmModule.forFeature([Booking])],
})



export class BookingsModule {}
