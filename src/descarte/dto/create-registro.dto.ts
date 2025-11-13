import { IsDateString, IsNotEmpty, IsString, IsUUID } from 'class-validator';


export class CreateRegistroDto {
@IsNotEmpty()
@IsString()
nomeUsuario: string;


@IsNotEmpty()
@IsString()
pontoId: string; // UUID (we don't enforce UUID format to keep simples)


@IsNotEmpty()
@IsString()
tipoResiduo: string;


@IsNotEmpty()
@IsDateString()
data: string; // ISO date string
}