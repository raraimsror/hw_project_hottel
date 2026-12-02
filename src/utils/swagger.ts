import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';


const swaggerConfig = new DocumentBuilder()
  .setTitle('Hotel Booking API')
  .setDescription('Backend API for the lesson 09 modules practice')
  .setVersion('1.0')
  .build();

  
export const createSwaggerDocument = (app: INestApplication) =>
  SwaggerModule.createDocument(app, swaggerConfig);