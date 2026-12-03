import { ROOM_TYPE } from '../../enums/room-type.enum.js';


export class RoomSaveDto {
  number: string;
  numberOfRooms: number;
  type: ROOM_TYPE;
  pricePerNight: number;
}