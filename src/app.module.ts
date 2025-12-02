import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { LoggerMiddleware } from './common/middleware/logger/logger.middleware';
import { PlayerModule } from './player/player.module';
import { DevConfigServices } from './common/provider/DevConfigServices';

@Module({
  imports: [PlayerModule],
  controllers: [AppController],
  providers: [AppService,
    {
      provide: DevConfigServices,
      useClass: DevConfigServices
    }
  ],
})
export class AppModule implements NestModule {

  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes({ path: "player/*", method: RequestMethod.GET });
  }

}
