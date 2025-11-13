export type UUID = string;
export interface PontoDescarte {
    id: UUID;
    nome: string;
    bairro: string;
    tipoLocal: 'publico' | 'privado';
    categoriasAceitas: string[];
    lat: number;
    lng: number;
    criadoEm: string;
}
export interface RegistroDescarte {
    id: UUID;
    nomeUsuario: string;
    pontoId: UUID;
    tipoResiduo: string;
    data: string;
}
