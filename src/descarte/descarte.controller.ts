import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
@Get('')
hello() {
return { ok: true, msg: 'API Descarte - OK' };
}


// PONTOS
@Post('pontos')
createPonto(@Body() dto: CreatePontoDto) {
return this.service.createPonto(dto as any);
}


@Get('pontos')
listPontos() {
return this.service.listPontos();
}


@Get('pontos/:id')
getPonto(@Param('id') id: string) {
return this.service.getPontoById(id);
}


// REGISTROS
@Post('registros')
createRegistro(@Body() dto: CreateRegistroDto) {
return this.service.createRegistro(dto as any);
}


@Get('registros')
listRegistros(
@Query('pontoId') pontoId?: string,
@Query('tipoResiduo') tipoResiduo?: string,
@Query('nomeUsuario') nomeUsuario?: string,
@Query('data') data?: string,
) {
return this.service.listRegistros({ pontoId, tipoResiduo, nomeUsuario, data });
}


// RELATÓRIO PÚBLICO
@Get('relatorio')
relatorio() {
return this.service.relatorioResumo();
}
}