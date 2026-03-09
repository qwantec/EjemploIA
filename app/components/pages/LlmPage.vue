<template>
  <div>
    <!-- Header - BRUTAL -->
    <div class="brutal-hero bg-brutal-cyan pa-6 pa-md-8 mb-8">
      <v-row align="center">
        <v-col cols="12" md="8">
          <div class="brutal-sticker bg-brutal-yellow mb-4">FUNDAMENTOS</div>
          <h1 class="font-display text-h2 text-md-h1 mb-4">
            LARGE LANGUAGE<br>MODELS
          </h1>
          <p class="text-h6 font-weight-medium" style="max-width: 600px;">
            Los modelos de lenguaje de gran escala son el núcleo de la IA generativa moderna.
            Basados en la arquitectura <strong>Transformer</strong>.
          </p>
        </v-col>
        <v-col cols="12" md="4" class="text-center">
          <div class="brutal-img brutal-radius brutal-tilt-right" style="display: inline-block;">
            <v-img 
              src="https://cataas.com/cat?width=300&height=300&t=llm-hero"
              width="240"
              height="240"
              cover
            />
          </div>
        </v-col>
      </v-row>
    </div>

    <!-- Qué es un LLM -->
    <v-row class="mb-8">
      <v-col cols="12" md="6">
        <div class="brutal-card bg-brutal-yellow pa-6 h-100">
          <div class="d-flex align-center mb-4">
            <div class="brutal-chip bg-brutal-black pa-2 mr-3">
              <v-icon icon="mdi-help-circle" color="white" />
            </div>
            <h2 class="font-display text-h5">¿QUÉ ES UN LLM?</h2>
          </div>
          <p class="text-body-1 mb-4">
            Un <strong>Large Language Model</strong> es una red neuronal entrenada con enormes 
            cantidades de texto para predecir la siguiente palabra en una secuencia.
          </p>
          <div class="d-flex flex-column gap-2">
            <div 
              v-for="item in whatIsLLM" 
              :key="item" 
              class="brutal-list-item bg-brutal-white pa-3 d-flex align-center"
            >
              <v-icon icon="mdi-check-bold" color="success" class="mr-3" />
              <span class="font-weight-medium">{{ item }}</span>
            </div>
          </div>
        </div>
      </v-col>
      <v-col cols="12" md="6">
        <div class="brutal-card bg-brutal-pink pa-6 h-100">
          <div class="d-flex align-center mb-4">
            <div class="brutal-chip bg-brutal-black pa-2 mr-3">
              <v-icon icon="mdi-cog" color="white" />
            </div>
            <h2 class="font-display text-h5">TRANSFORMER</h2>
          </div>
          <p class="text-body-1 mb-4">
            La arquitectura <strong>Transformer</strong> revolucionó el NLP en 2017 
            con el paper "Attention is All You Need".
          </p>
          <div class="d-flex flex-column gap-2">
            <div 
              v-for="item in transformerFeatures" 
              :key="item" 
              class="brutal-list-item bg-brutal-white pa-3 d-flex align-center"
            >
              <v-icon icon="mdi-lightning-bolt" color="warning" class="mr-3" />
              <span class="font-weight-medium">{{ item }}</span>
            </div>
          </div>
        </div>
      </v-col>
    </v-row>

    <!-- Ejemplos de LLMs -->
    <div class="brutal-card bg-brutal-white pa-6 mb-8">
      <h2 class="font-display text-h4 mb-6">
        <span class="brutal-section-header">LLMS POPULARES</span>
      </h2>
      <v-row>
        <v-col v-for="(model, index) in llmExamples" :key="model.name" cols="12" sm="6" md="4">
          <div 
            class="brutal-card pa-4 h-100"
            :class="[modelColors[index % modelColors.length], index % 2 === 0 ? 'brutal-tilt-left' : 'brutal-tilt-right']"
          >
            <div class="d-flex align-center mb-3">
              <div class="brutal-chip bg-brutal-black pa-2 mr-3">
                <v-icon :icon="model.icon" color="white" />
              </div>
              <div>
                <div class="font-display text-h6">{{ model.name }}</div>
                <div class="text-caption font-weight-bold">{{ model.company }}</div>
              </div>
            </div>
            <p class="text-body-2">{{ model.description }}</p>
          </div>
        </v-col>
      </v-row>
    </div>

    <!-- Cómo aprenden -->
    <v-row class="mb-8">
      <v-col cols="12" md="8">
        <div class="brutal-card bg-brutal-lime pa-6 h-100">
          <h2 class="font-display text-h4 mb-6">¿CÓMO APRENDEN?</h2>
          <div class="brutal-timeline">
            <div 
              v-for="(step, index) in learningSteps" 
              :key="index" 
              class="d-flex mb-4"
            >
              <div 
                class="brutal-chip mr-4 d-flex align-center justify-center"
                :class="stepColors[index]"
                style="width: 48px; height: 48px; flex-shrink: 0;"
              >
                <span class="font-display">{{ index + 1 }}</span>
              </div>
              <div class="brutal-card bg-brutal-white pa-4 flex-grow-1">
                <div class="font-display text-h6 mb-1">{{ step.title }}</div>
                <p class="text-body-2 mb-0">{{ step.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </v-col>
      <v-col cols="12" md="4">
        <div class="brutal-card bg-brutal-purple pa-4 text-center h-100 d-flex flex-column justify-center">
          <div class="brutal-img brutal-radius mx-auto mb-4">
            <v-img 
              src="https://cataas.com/cat?width=300&height=300&t=llm-learn"
              width="200"
              height="200"
              cover
            />
          </div>
          <p class="font-display text-body-1" style="color: var(--brutal-white);">
            "Los LLMs son como gatitos muy curiosos que han leído toda la internet"
          </p>
        </div>
      </v-col>
    </v-row>

    <!-- Navigation -->
    <div class="d-flex justify-space-between">
      <v-btn to="/" class="brutal-btn bg-brutal-white" size="large">
        <v-icon start>mdi-arrow-left</v-icon>
        INICIO
      </v-btn>
      <v-btn to="/agentes" class="brutal-btn bg-brutal-pink" size="large">
        AGENTES
        <v-icon end>mdi-arrow-right</v-icon>
      </v-btn>
    </div>
  </div>
</template>

<script setup>
const whatIsLLM = [
  'Entrenados con billones de tokens de texto',
  'Generan texto coherente y contextual',
  'Múltiples tareas sin reentrenamiento',
  'Capacidades emergentes con escala'
]

const transformerFeatures = [
  'Mecanismo de Self-Attention',
  'Procesamiento paralelo',
  'Codificación posicional',
  'Múltiples cabezas de atención'
]

const llmExamples = [
  { name: 'GPT-4', company: 'OpenAI', icon: 'mdi-robot', description: 'Modelo multimodal con capacidades avanzadas de razonamiento.' },
  { name: 'Claude', company: 'Anthropic', icon: 'mdi-chat', description: 'Enfocado en seguridad y alineación con valores humanos.' },
  { name: 'Gemini', company: 'Google', icon: 'mdi-google', description: 'Modelo nativo multimodal con integración a servicios Google.' },
  { name: 'LLaMA', company: 'Meta', icon: 'mdi-facebook', description: 'Modelo open-source que democratizó el acceso a LLMs.' },
  { name: 'Mistral', company: 'Mistral AI', icon: 'mdi-wind-power', description: 'Eficientes con excelente relación rendimiento/tamaño.' },
  { name: 'Command', company: 'Cohere', icon: 'mdi-console', description: 'Optimizado para aplicaciones empresariales y RAG.' }
]

const modelColors = ['bg-brutal-white', 'bg-brutal-yellow', 'bg-brutal-cyan', 'bg-brutal-pink', 'bg-brutal-lime', 'bg-brutal-orange']

const learningSteps = [
  { title: 'Pre-entrenamiento', description: 'El modelo aprende patrones prediciendo la siguiente palabra en enormes corpus.' },
  { title: 'Fine-tuning', description: 'Ajuste en tareas específicas con datasets curados.' },
  { title: 'RLHF', description: 'Reinforcement Learning from Human Feedback para alinear preferencias.' },
  { title: 'Inference', description: 'Genera texto token por token usando los patrones aprendidos.' }
]

const stepColors = ['bg-brutal-cyan', 'bg-brutal-pink', 'bg-brutal-yellow', 'bg-brutal-orange']
</script>

<style scoped>
.h-100 { height: 100%; }
.gap-2 { gap: 8px; }
</style>
