"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
hello();
{
    return { ok: true, msg: 'API Descarte - OK' };
}
createPonto(, dto, CreatePontoDto);
{
    return this.service.createPonto(dto);
}
listPontos();
{
    return this.service.listPontos();
}
getPonto(, id, string);
{
    return this.service.getPontoById(id);
}
createRegistro(, dto, CreateRegistroDto);
{
    return this.service.createRegistro(dto);
}
listRegistros(, pontoId ?  : string, , tipoResiduo ?  : string, , nomeUsuario ?  : string, , data ?  : string);
{
    return this.service.listRegistros({ pontoId, tipoResiduo, nomeUsuario, data });
}
relatorio();
{
    return this.service.relatorioResumo();
}
//# sourceMappingURL=descarte.controller.js.map