import {Module} from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ROOM } from './room.entity.js'



@Module({
  imports: [TypeOrmModule.forFeature([ROOM])],
})




export class RoomsModule {}
