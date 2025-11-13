import { IsArray, IsIn, IsLatitude, IsLongitude, IsNotEmpty, IsString } from 'class-validator';


export class CreatePontoDto {
@IsNotEmpty()
@IsString()
nome: string;


@IsNotEmpty()
@IsString()
bairro: string;


@IsNotEmpty()
@IsString()
@IsIn(['publico', 'privado'])
tipoLocal: 'publico' | 'privado';


@IsArray()
@IsString({ each: true })
categoriasAceitas: string[];


@IsLatitude()
lat: number;


@IsLongitude()
lng: number;
}