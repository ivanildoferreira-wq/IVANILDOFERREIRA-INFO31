<script setup>
import { ref, reactive } from 'vue'
import { validarSugestao } from '../validacao.js'

const emit = defineEmits(['sugestao'])
const titulo = ref('')
const descricao = ref('')
const erros = reactive({ titulo: '', descricao: '' })
const sucesso = ref('')

function editar(campo) {
  erros[campo] = ''
  sucesso.value = ''
}

function limpar() {
  titulo.value = ''
  descricao.value = ''
  erros.titulo = ''
  erros.descricao = ''
  sucesso.value = ''
}

function registrar() {
  sucesso.value = ''
  const resultado = validarSugestao(titulo.value, descricao.value)
  Object.assign(erros, resultado.erros)
  if (!resultado.valido) return
  emit('sugestao', resultado.dados)
  limpar()
  sucesso.value = 'Sugestão registrada nesta sessão.'
}
</script>

<template>
  <form class="suggestion-form" data-testid="suggestion-form" novalidate @submit.prevent="registrar">
    <h2>Proponha uma melhoria</h2>
    <p>Contribua com ideias para o projeto integrador.</p>
    <label for="suggestion-title">Título da sugestão</label>
    <input id="suggestion-title" data-testid="title-input" v-model="titulo"
      required aria-describedby="title-hint title-error" :aria-invalid="!!erros.titulo"
      @input="editar('titulo')" />
    <small id="title-hint">Obrigatório: 5 a 60 caracteres.</small>
    <p id="title-error" data-testid="title-error" class="error" role="alert">{{ erros.titulo }}</p>
    <label for="suggestion-description">Descrição da sugestão</label>
    <textarea id="suggestion-description" data-testid="description-input" v-model="descricao"
      required rows="5" aria-describedby="description-hint description-error" :aria-invalid="!!erros.descricao"
      @input="editar('descricao')"></textarea>
    <small id="description-hint">Obrigatória: 15 a 300 caracteres.</small>
    <p id="description-error" data-testid="description-error" class="error" role="alert">{{ erros.descricao }}</p>
    <div class="actions">
      <button type="submit" data-testid="submit-suggestion">Registrar sugestão</button>
      <button type="button" class="secondary" data-testid="clear-suggestion" @click="limpar">Limpar</button>
    </div>
    <p data-testid="suggestion-success" class="success" role="status">{{ sucesso }}</p>
  </form>
</template>

<style scoped>
.suggestion-form { box-sizing: border-box; max-width: 668px; margin: 2rem auto; padding: 1.5rem; border: 1px solid #d1d5db; border-radius: 8px; background: #fff; }
h2 { margin-top: 0; }
label { display: block; font-weight: 600; margin: 1rem 0 .4rem; }
input, textarea { box-sizing: border-box; width: 100%; padding: .75rem; border: 1px solid #64748b; border-radius: 4px; font: inherit; }
small { display: block; margin-top: .3rem; color: #475569; }
.error { color: #b91c1c; margin: .3rem 0; }
.error:empty, .success:empty { margin: 0; }
[aria-invalid="true"] { border-color: #b91c1c; }
.actions { display: flex; flex-wrap: wrap; gap: .75rem; margin-top: 1rem; }
button { border: 1px solid #047857; background: #047857; color: #fff; font: inherit; padding: .75rem 1rem; border-radius: 4px; cursor: pointer; }
.secondary { background: #fff; color: #047857; }
button:focus-visible, input:focus-visible, textarea:focus-visible { outline: 3px solid #2563eb; outline-offset: 3px; }
.success { color: #166534; }
</style>
