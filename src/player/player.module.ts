import { Module } from '@nestjs/common';
import { PlayerController } from './player.controller';
import { PlayerService } from './player.service';
import { connection } from 'src/common/constants/connection';

const mokPlayerServices = {
    getAllUser() {
        return [{ id: 1, name: "Mohammad Jihad", email: "jihad@gmail.com" }]
    }
}

@Module({
    controllers: [PlayerController],
    providers: [
        PlayerService,
        {
            provide : "CONNECTION",
            useValue : connection
        }
    ]
})



export class PlayerModule { }
