<script setup>
import { ref } from 'vue'

const props = defineProps({
  titulo: { type: String, required: true },
  descricao: { type: String, required: true }
})
const emit = defineEmits(['interesse'])
const interessado = ref(false)

function marcarInteresse() {
  if (interessado.value) return
  interessado.value = true
  emit('interesse', props.titulo)
}
</script>

<template>
  <article class="project-card">
    <p class="label">Desafio inicial</p>
    <h2>{{ props.titulo }}</h2>
    <p>{{ props.descricao }}</p>
    <button class="cta-button" type="button" :disabled="interessado" @click="marcarInteresse">
      {{ interessado ? 'Interesse registrado' : 'Marcar interesse' }}
    </button>
    <p v-if="interessado" role="status" class="feedback">Interesse registrado nesta sessão.</p>
  </article>
</template>

<style scoped>
.project-card {
  padding: 2rem;
  margin: 2rem auto;
  max-width: 600px;
  background: white;
  border-left: 4px solid #10b981;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-radius: 4px;
}

.label {
  margin: 0 0 0.5rem 0;
  font-size: 0.875rem;
  font-weight: 600;
  color: #059669;
  letter-spacing: 0.05em;
}

h2 {
  margin: 0 0 1rem 0;
  font-size: 1.5rem;
  font-weight: 700;
  color: #1f2937;
}

p {
  margin: 0 0 1.5rem 0;
  font-size: 1rem;
  line-height: 1.6;
  color: #4b5563;
}

.cta-button {
  background: #10b981;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  font-weight: 600;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.2s;
}

.cta-button:hover {
  background: #059669;
}

.cta-button:focus {
  outline: 2px solid #10b981;
  outline-offset: 2px;
}
.cta-button:disabled { cursor: default; background: #475569; }
.feedback { margin: 1rem 0 0; color: #166534; }
</style>
