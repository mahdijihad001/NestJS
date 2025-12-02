import { Body, Controller, Delete, Get, HttpException, HttpStatus, Inject, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { PlayerService } from './player.service';
import { CreatePlayerDTO } from './dto/create-player-dto';
import type {Connection} from "../common/constants/connection"

@Controller('player')
export class PlayerController {

    constructor(private PlayerServices: PlayerService, @Inject("CONNECTION") private connection : Connection) { 
        console.log(`THIS IS CONNECTION STRING : ${this.connection.CONNECTION_STRING}`);
     }

    @Get(`all`)
    getAllUser() {
        const result = this.PlayerServices.getAllUser();
        return { data: result };
    };

    @Get(`find/:id`)
    findOne(
        @Param(`id`, new ParseIntPipe({ errorHttpStatusCode: HttpStatus.NOT_ACCEPTABLE }))
        id: number
    ) {
        return {
            message: `Mohammad Jihad Your Data Retrived Successfully..... Your Data Retrived Successfully!! Your Id Type : ${typeof id} and your Id : ${id}`
        }
    }

    @Post(`create`)
    create(@Body() NewDTO: CreatePlayerDTO){
        const result = this.PlayerServices.create(NewDTO);
        return { data: result }
    };

    @Patch(`update/:id`)
    updateUser(
        @Param("id")
        id: number
    ) {
        try {
            console.log(id);
            throw new Error("Data Not Update")
            return "All User Retrived successfully";
        } catch (error) {
            throw new HttpException(`${error.message}`, HttpStatus.INTERNAL_SERVER_ERROR, {
                cause: error
            })
        }
    };


    @Delete(`delete/:id`)
    userDelete() {
        return "User deleted successfully";
    }


}
