export function classificarTela(status, base, visiveis) {
  if (status === 'carregando' || status === 'erro') return status;
  if (!base.length) return 'vazia';
  return visiveis.length ? 'conteudo' : 'semResultado';
}
export function filtrar(registros, busca, categoria = 'Todas', periodo = 'Todos') {
  const termo = busca.trim().toLowerCase();
  return registros.filter(item => item.titulo.trim().toLowerCase().includes(termo) &&
    (categoria === 'Todas' || item.categoria === categoria) &&
    (periodo === 'Todos' || item.periodo === periodo));
}
export function prepararLista(visiveis) {
  return visiveis.map(item => ({ key: String(item.id), item }));
}
export function resumir(visiveis, trilha) {
  if (trilha === 'eda') {
    const barras = visiveis.filter(item => item.unidade === '%' &&
      Number.isFinite(item.valor) && item.valor >= 0 && item.valor <= 100)
      .map(item => {
        const nome = item.titulo + ' · ' + (item.periodo || 'sem período');
        return { nome, valor: item.valor, unidade: '%', largura: item.valor, texto: nome + ': ' + item.valor + ' %' };
      });
    return { total: visiveis.length, segundo: visiveis.filter(item => item.categoria === 'atencao').length, barras };
  }
  const contagens = new Map();
  for (const item of visiveis) contagens.set(item.categoria, (contagens.get(item.categoria) || 0) + 1);
  const max = Math.max(1, ...contagens.values());
  const barras = Array.from(contagens, ([nome, valor]) => ({
    nome, valor, unidade: 'memórias', largura: valor / max * 100, texto: nome + ': ' + valor + ' memórias'
  }));
  return { total: visiveis.length, segundo: contagens.size, barras };
}
