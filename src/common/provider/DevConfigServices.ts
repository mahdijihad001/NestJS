import { Injectable } from "@nestjs/common";


@Injectable()
export class DevConfigServices {
    DEVHOST = "localhost";
    getDevHost() {
        return this.DEVHOST
    }
}