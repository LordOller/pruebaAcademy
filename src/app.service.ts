import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hola Dicsys estoy haciendo mi primer branch! ';
  }
}
