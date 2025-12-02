import { Injectable } from '@nestjs/common';
import { DevConfigServices } from './common/provider/DevConfigServices';

@Injectable()
export class AppService {
  constructor(private DevConfigServices : DevConfigServices){

  }
  getHello(): any {
    return {data : `Hello World! this is devConfigServices : ${this.DevConfigServices.getDevHost()}`};
  }
}
