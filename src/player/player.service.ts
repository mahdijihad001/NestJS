import { Injectable } from '@nestjs/common';

@Injectable()
export class PlayerService {

    public readonly player: any = []

    create(data) {
        this.player.push(data);
        return this.player
    };

    getAllUser() {
        return this.player
    }

}
