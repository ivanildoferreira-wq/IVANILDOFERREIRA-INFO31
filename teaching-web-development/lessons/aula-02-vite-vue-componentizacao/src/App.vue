<script setup>
import { ref } from 'vue'
import SuggestionForm from './components/SuggestionForm.vue'
import AppHeader from './components/AppHeader.vue'
import ProjectCard from './components/ProjectCard.vue'
import AppFooter from './components/AppFooter.vue'

const totalInteresses = ref(0)
const ultimoInteresse = ref('Nenhum ainda.')
const totalSugestoes = ref(0)
const ultimaSugestao = ref(null)

function registrarInteresse(titulo) {
  totalInteresses.value += 1
  ultimoInteresse.value = titulo
}

function registrarSugestao(sugestao) {
  totalSugestoes.value += 1
  ultimaSugestao.value = sugestao
}
</script>

<template>
  <div class="page-shell">
    <AppHeader />
    <main>
      <section class="summary" role="status" aria-label="Resumo de interesses">
        <p>Projetos marcados nesta sessão: <strong data-testid="interest-total">{{ totalInteresses }}</strong></p>
        <p>Último projeto marcado: {{ ultimoInteresse }}</p>
      </section>
      <ProjectCard titulo="Identificar oportunidades"
        descricao="Separar responsabilidades e identificar melhorias para o projeto integrador."
        @interesse="registrarInteresse" />
      <ProjectCard titulo="Informações do projeto"
        descricao="Organizar informações claras e acessíveis sobre as ações do projeto."
        @interesse="registrarInteresse" />
      <SuggestionForm @sugestao="registrarSugestao" />
      <section class="summary" role="status" aria-label="Resumo de sugestões">
        <h2>Sugestões desta sessão</h2>
        <p>Total: <strong data-testid="suggestion-total">{{ totalSugestoes }}</strong></p>
        <p v-if="!ultimaSugestao">Nenhuma sugestão registrada.</p>
        <template v-else>
          <p>Último título: <span data-testid="suggestion-last-title">{{ ultimaSugestao.titulo }}</span></p>
          <p>Última descrição: <span class="description" data-testid="suggestion-last-description">{{ ultimaSugestao.descricao }}</span></p>
        </template>
      </section>
    </main>
    <AppFooter />
  </div>
</template>

<style>
body {
  margin: 0;
  padding: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  background: #ffffff;
}

#app {
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.page-shell {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

main {
  flex: 1;
}
.summary { box-sizing: border-box; max-width: 668px; margin: 1rem auto; padding: 1rem 1.5rem; background: #ecfdf5; border-radius: 8px; overflow-wrap: anywhere; }
.summary h2 { margin-top: 0; font-size: 1.25rem; }
.description { white-space: pre-wrap; }
main { padding: 0 1rem 1rem; }
</style>
