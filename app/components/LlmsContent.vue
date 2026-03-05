<script setup lang="ts">
const { getCatImage } = useCatImages()

const models = [
  {
    name: 'GPT-4',
    company: 'OpenAI',
    description: 'Modelo multimodal con capacidades avanzadas de razonamiento y comprensión de imágenes.',
    tokens: '128K',
    color: 'teal',
  },
  {
    name: 'Claude 3',
    company: 'Anthropic',
    description: 'Enfocado en seguridad y razonamiento largo. Excelente para análisis de documentos.',
    tokens: '200K',
    color: 'orange',
  },
  {
    name: 'Gemini',
    company: 'Google',
    description: 'Nativo multimodal, integrado con el ecosistema de Google.',
    tokens: '1M+',
    color: 'blue',
  },
  {
    name: 'Llama 3',
    company: 'Meta',
    description: 'Modelo open source con excelente rendimiento para su tamaño.',
    tokens: '8K-128K',
    color: 'purple',
  },
]

const concepts = [
  {
    title: 'Entrenamiento',
    icon: 'mdi-school',
    text: 'Los LLMs se entrenan con billones de tokens de texto, aprendiendo patrones estadísticos del lenguaje.',
  },
  {
    title: 'Tokenización',
    icon: 'mdi-puzzle',
    text: 'El texto se divide en tokens (subpalabras) para que el modelo pueda procesarlo eficientemente.',
  },
  {
    title: 'Inferencia',
    icon: 'mdi-lightning-bolt',
    text: 'El modelo genera texto prediciendo el siguiente token más probable, uno a la vez.',
  },
  {
    title: 'Fine-tuning',
    icon: 'mdi-tune',
    text: 'Proceso de especializar un modelo pre-entrenado para tareas específicas.',
  },
]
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
            <v-col cols="12" md="8" class="pa-6">
              <div class="d-flex align-center ga-3 mb-4">
                <v-avatar color="purple" size="56">
                  <v-icon icon="mdi-brain" size="32" />
                </v-avatar>
                <div>
                  <h1 class="text-h4 font-weight-bold">Large Language Models</h1>
                  <p class="text-body-1 text-medium-emphasis">
                    Modelos de lenguaje a gran escala
                  </p>
                </div>
              </div>
              
              <p class="text-body-1 mb-4">
                Los LLMs son redes neuronales masivas entrenadas con enormes cantidades de texto. 
                Aprenden a predecir la siguiente palabra en una secuencia, lo que les permite 
                generar texto coherente, responder preguntas, traducir idiomas y mucho más.
              </p>
              
              <v-chip-group>
                <v-chip color="purple" variant="tonal">Transformers</v-chip>
                <v-chip color="purple" variant="tonal">Attention</v-chip>
                <v-chip color="purple" variant="tonal">Pre-training</v-chip>
                <v-chip color="purple" variant="tonal">RLHF</v-chip>
              </v-chip-group>
            </v-col>
            <v-col cols="12" md="4" class="d-none d-md-block">
              <v-img
                :src="getCatImage(400, 300)"
                height="100%"
                cover
              />
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>

    <!-- Conceptos Clave -->
    <v-row class="mb-6">
      <v-col cols="12">
        <h2 class="text-h5 font-weight-bold mb-4">
          <v-icon icon="mdi-key" class="mr-2" />
          Conceptos Clave
        </h2>
      </v-col>
      
      <v-col
        v-for="concept in concepts"
        :key="concept.title"
        cols="12"
        sm="6"
        md="3"
      >
        <v-card height="100%" rounded="lg" elevation="2">
          <v-card-text class="text-center pa-4">
            <v-avatar color="purple-lighten-4" size="64" class="mb-3">
              <v-icon :icon="concept.icon" size="32" color="purple" />
            </v-avatar>
            <h3 class="text-h6 mb-2">{{ concept.title }}</h3>
            <p class="text-body-2 text-medium-emphasis">{{ concept.text }}</p>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Modelos Populares -->
    <v-row>
      <v-col cols="12">
        <h2 class="text-h5 font-weight-bold mb-4">
          <v-icon icon="mdi-star" class="mr-2" />
          Modelos Populares
        </h2>
      </v-col>
      
      <v-col
        v-for="model in models"
        :key="model.name"
        cols="12"
        sm="6"
        lg="3"
      >
        <v-card rounded="lg" elevation="2">
          <v-img
            :src="getCatImage(300, 150)"
            height="150"
            cover
            :gradient="`to bottom, transparent 50%, ${model.color} 100%`"
          />
          <v-card-text>
            <div class="d-flex justify-space-between align-center mb-2">
              <h3 class="text-h6 font-weight-bold">{{ model.name }}</h3>
              <v-chip size="small" :color="model.color" variant="tonal">
                {{ model.tokens }}
              </v-chip>
            </div>
            <p class="text-caption text-medium-emphasis mb-2">{{ model.company }}</p>
            <p class="text-body-2">{{ model.description }}</p>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>
