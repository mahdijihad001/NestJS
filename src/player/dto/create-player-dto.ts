import { IsArray, IsNotEmpty, IsNumber, IsString } from "class-validator";

export class CreatePlayerDTO {

    @IsNotEmpty()
    @IsString()
    readonly name: string;


    @IsNotEmpty()
    @IsNumber()
    readonly age: number;

    @IsNotEmpty()
    @IsString()
    readonly department: string;

    @IsNotEmpty()
    @IsArray()
    @IsString({ each: true })
    readonly skill: string[]

}