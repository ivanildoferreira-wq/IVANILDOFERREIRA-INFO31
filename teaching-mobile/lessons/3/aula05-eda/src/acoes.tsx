import { createContext, useContext, useRef, useState, type ReactNode } from 'react';
export type Acao = { id: string; titulo: string; descricao: string };
const iniciais: Acao[] = [
  { id: 'a1', titulo: 'Monitoria de estudos', descricao: 'Proposta fictícia de apoio a estudantes.' },
  { id: 'a2', titulo: 'Organização de horários', descricao: 'Planejamento fictício dos horários de estudo.' }
];
const Contexto = createContext<{acoes: Acao[]; adicionar: (titulo: string, descricao: string) => Acao} | null>(null);
export function AcoesProvider({children}: {children: ReactNode}) {
  const [acoes, setAcoes] = useState(iniciais);
  const proximo = useRef(3);
  function adicionar(titulo: string, descricao: string) {
    const acao = { id: 'a' + proximo.current++, titulo, descricao };
    setAcoes(atuais => [...atuais, acao]);
    return acao;
  }
  return <Contexto.Provider value={{acoes, adicionar}}>{children}</Contexto.Provider>;
}
export function useAcoes() {
  const ctx = useContext(Contexto);
  if (!ctx) throw new Error('AcoesProvider ausente');
  return ctx;
}
export function validarAcao(titulo: string, descricao: string) {
  const dados = {titulo: titulo.trim(), descricao: descricao.trim()};
  return {dados, erroTitulo: dados.titulo.length < 3 ? 'Informe pelo menos 3 caracteres no título.' : '',
    erroDescricao: dados.descricao.length < 10 ? 'Informe pelo menos 10 caracteres na descrição.' : ''};
}
