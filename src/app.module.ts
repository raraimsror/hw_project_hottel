import { Module } from '@nestjs/common';

import{UsersModule} from './modules/users/users.module.js';
import{RoomsModule} from './modules/rooms/rooms.module.js';
import{DBModule} from './utils/db.js';

@Module({
  imports: [DBModule, UsersModule, RoomsModule],
})
export class AppModule {}