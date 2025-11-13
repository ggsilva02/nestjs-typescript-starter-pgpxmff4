"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
for (const r of this.registros)
    countByTipo.set(r.tipoResiduo, (countByTipo.get(r.tipoResiduo) || 0) + 1);
let topTipo = null;
let topTipoCount = 0;
for (const [t, c] of countByTipo) {
    if (c > topTipoCount) {
        topTipoCount = c;
        topTipo = t;
    }
}
const from = new Date(now);
from.setDate(now.getDate() - (days - 1));
const countsPerDay = new Map();
for (const r of this.registros) {
    const d = new Date(r.data);
    if (isNaN(d.getTime()))
        continue;
    if (d >= from && d <= now) {
        const key = d.toISOString().slice(0, 10);
        countsPerDay.set(key, (countsPerDay.get(key) || 0) + 1);
    }
}
let total30 = 0;
for (const c of countsPerDay.values())
    total30 += c;
const mediaPorDia = total30 / days;
const totalUsers = this.totalUsers();
const totalPontos = this.countPontos();
const fromPrev = new Date(from);
fromPrev.setDate(fromPrev.getDate() - days);
const toPrev = new Date(from);
toPrev.setDate(toPrev.getDate() - 1);
let totalPrev = 0;
let totalCurr = 0;
for (const r of this.registros) {
    const d = new Date(r.data);
    if (d >= from && d <= now)
        totalCurr++;
    if (d >= fromPrev && d <= toPrev)
        totalPrev++;
}
let percentual = null;
if (totalPrev === 0 && totalCurr === 0)
    percentual = 0;
else if (totalPrev === 0 && totalCurr > 0)
    percentual = 100;
else
    percentual = ((totalCurr - totalPrev) / totalPrev) * 100;
return {
    pontoMaisRegistrado: pontoMaisAtivo || null,
    tipoResiduoMaisFrequente: topTipo || null,
    mediaDescartesPorDiaUltimos30Dias: Number(mediaPorDia.toFixed(2)),
    numeroTotalUsuarios: totalUsers,
    totalPontosCadastrados: totalPontos,
    percentualVariacaoUltimos30DiasVs30DiasAnteriores: Number(percentual.toFixed(2)),
};
//# sourceMappingURL=descarte.service.js.map