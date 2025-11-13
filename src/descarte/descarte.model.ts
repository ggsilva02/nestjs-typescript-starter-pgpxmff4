export type UUID = string;


export interface PontoDescarte {
id: UUID;
nome: string;
bairro: string;
tipoLocal: 'publico' | 'privado';
categoriasAceitas: string[]; // ex: ['plastico','papel']
lat: number;
lng: number;
criadoEm: string; // ISO date
}


export interface RegistroDescarte {
id: UUID;
nomeUsuario: string;
pontoId: UUID;
tipoResiduo: string; // plastico, papel, organico, eletronico, vidro
data: string; // ISO date
}