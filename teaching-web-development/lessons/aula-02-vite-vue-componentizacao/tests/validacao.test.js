import test from 'node:test'
import assert from 'node:assert/strict'
import { validarSugestao } from '../src/validacao.js'

test('campos vazios ou espaços', () => {
  for (const texto of ['', '   ']) {
    const r = validarSugestao(texto, texto)
    assert.equal(r.valido, false)
    assert.ok(r.erros.titulo && r.erros.descricao)
  }
})
test('fronteiras de título', () => {
  for (const [n, esperado] of [[4,false],[5,true],[60,true],[61,false]]) {
    assert.equal(validarSugestao('a'.repeat(n), 'b'.repeat(15)).valido, esperado)
  }
})
test('fronteiras de descrição', () => {
  for (const [n, esperado] of [[14,false],[15,true],[300,true],[301,false]]) {
    assert.equal(validarSugestao('a'.repeat(5), 'b'.repeat(n)).valido, esperado)
  }
})
test('trim preserva espaços internos e quebras de linha', () => {
  const r = validarSugestao('  Minha  ideia  ', '  Uma descrição\ncom detalhes  ')
  assert.equal(r.valido, true)
  assert.deepEqual(r.dados, { titulo: 'Minha  ideia', descricao: 'Uma descrição\ncom detalhes' })
})
test('erros independentes', () => {
  assert.equal(validarSugestao('a', 'b'.repeat(15)).erros.descricao, '')
  assert.equal(validarSugestao('a'.repeat(5), 'b').erros.titulo, '')
})
