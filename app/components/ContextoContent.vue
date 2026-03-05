<script setup lang="ts">
const { getCatImage } = useCatImages()

const contextSizes = [
  { model: 'GPT-3.5', tokens: 4096, pages: '~3', color: 'grey' },
  { model: 'GPT-4', tokens: 128000, pages: '~100', color: 'teal' },
  { model: 'Claude 3', tokens: 200000, pages: '~150', color: 'orange' },
  { model: 'Gemini 1.5', tokens: 1000000, pages: '~700', color: 'blue' },
]

const concepts = [
  {
    title: '¿Qué es un Token?',
    icon: 'mdi-puzzle-outline',
    content: 'Un token es una unidad de texto que el modelo procesa. Puede ser una palabra, parte de una palabra, o un carácter. En promedio, 1 token ≈ 0.75 palabras en inglés.',
  },
  {
    title: 'Entrada vs Salida',
    icon: 'mdi-swap-horizontal',
    content: 'La ventana de contexto incluye tanto los tokens de entrada (tu prompt) como los de salida (la respuesta). Debes considerar ambos al planificar.',
  },
  {
    title: 'Lost in the Middle',
    icon: 'mdi-target',
    content: 'Los modelos tienden a prestar más atención al inicio y final del contexto. La información en el medio puede "perderse" en contextos muy largos.',
  },
  {
    title: 'Costos',
    icon: 'mdi-currency-usd',
    content: 'Más tokens = más costo y latencia. Es importante optimizar el uso del contexto, incluyendo solo información relevante.',
  },
]

const maxTokens = Math.max(...contextSizes.map(c => c.tokens))
</script>

<template>
  <div>
    <!-- Header -->
    <v-row class="mb-6">
      <v-col cols="12">
        <v-btn
          variant="text"
          prepend-icon="mdi-arrow-left"
          to="/"
          class="mb-4"
        >
          Volver al inicio
        </v-btn>
        
        <v-card rounded="xl" class="overflow-hidden">
          <v-row no-gutters>
            <v-col cols="12" md="4" class="d-none d-md-block">
              <v-img
                :src="getCatImage(400, 350)"
                height="100%"
                cover
              />
            </v-col>
            <v-col cols="12" md="8" class="pa-6">
              <div class="d-flex align-center ga-3 mb-4">
                <v-avatar color="orange" size="56">
                  <v-icon icon="mdi-text-box-outline" size="32" />
                </v-avatar>
                <div>
                  <h1 class="text-h4 font-weight-bold">Ventana de Contexto</h1>
                  <p class="text-body-1 text-medium-emphasis">
                    El límite de procesamiento de un LLM
                  </p>
                </div>
              </div>
              
              <p class="text-body-1 mb-4">
                La ventana de contexto determina cuánta información puede "recordar" 
                un modelo durante una conversación. Es como la memoria de trabajo: 
                todo lo que está fuera de esta ventana es invisible para el modelo.
              </p>
              
              <v-alert
                type="info"
                variant="tonal"
                rounded="lg"
              >
                <strong>Analogía:</strong> Imagina leer un libro con una linterna. 
                Solo puedes ver las páginas que iluminas. La ventana de contexto es el 
                tamaño del haz de luz.
              </v-alert>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>

    <!-- Comparación de Tamaños -->
    <v-row class="mb-6">
      <v-col cols="12">
        <h2 class="text-h5 font-weight-bold mb-4">
          <v-icon icon="mdi-chart-bar" class="mr-2" />
          Comparación de Tamaños
        </h2>
        
        <v-card rounded="lg" class="pa-4">
          <div
            v-for="ctx in contextSizes"
            :key="ctx.model"
            class="mb-4"
          >
            <div class="d-flex justify-space-between mb-1">
              <span class="font-weight-bold">{{ ctx.model }}</span>
              <span class="text-medium-emphasis">
                {{ ctx.tokens.toLocaleString() }} tokens (~{{ ctx.pages }} páginas)
              </span>
            </div>
            <v-progress-linear
              :model-value="(ctx.tokens / maxTokens) * 100"
              :color="ctx.color"
              height="24"
              rounded
            >
              <template #default>
                <span class="text-caption text-white">
                  {{ ctx.tokens.toLocaleString() }}
                </span>
              </template>
            </v-progress-linear>
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- Conceptos -->
    <v-row>
      <v-col cols="12">
        <h2 class="text-h5 font-weight-bold mb-4">
          <v-icon icon="mdi-school" class="mr-2" />
          Conceptos Importantes
        </h2>
      </v-col>
      
      <v-col
        v-for="concept in concepts"
        :key="concept.title"
        cols="12"
        md="6"
      >
        <v-card height="100%" rounded="lg" elevation="2">
          <v-card-text class="d-flex ga-4 pa-4">
            <v-avatar color="orange-lighten-4" size="56">
              <v-icon :icon="concept.icon" size="28" color="orange" />
            </v-avatar>
            <div>
              <h3 class="text-h6 mb-2">{{ concept.title }}</h3>
              <p class="text-body-2 text-medium-emphasis">{{ concept.content }}</p>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Gatito decorativo -->
    <v-row class="mt-6">
      <v-col cols="12" class="text-center">
        <v-img
          :src="getCatImage(300, 200)"
          width="300"
          class="mx-auto rounded-lg elevation-4"
        />
        <p class="text-caption text-medium-emphasis mt-2">
          Un gatito pensando en tokens...
        </p>
      </v-col>
    </v-row>
  </div>
</template>
