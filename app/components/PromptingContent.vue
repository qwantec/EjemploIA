<script setup lang="ts">
const { getCatImage } = useCatImages()

const techniques = [
  {
    name: 'Zero-shot',
    description: 'Pedir directamente sin ejemplos. El modelo usa solo sus conocimientos previos.',
    example: '"Traduce al francés: Hello world"',
    difficulty: 'Básico',
    color: 'green',
  },
  {
    name: 'Few-shot',
    description: 'Proporcionar ejemplos del formato deseado antes de la tarea.',
    example: '"Ej: perro → dog, gato → cat. Ahora: casa → ?"',
    difficulty: 'Intermedio',
    color: 'blue',
  },
  {
    name: 'Chain of Thought',
    description: 'Pedir al modelo que razone paso a paso antes de dar la respuesta final.',
    example: '"Resuelve esto paso a paso: ..."',
    difficulty: 'Avanzado',
    color: 'purple',
  },
  {
    name: 'Role Prompting',
    description: 'Asignar un rol específico al modelo para contextualizar las respuestas.',
    example: '"Eres un experto en seguridad. Revisa este código..."',
    difficulty: 'Intermedio',
    color: 'teal',
  },
]

const tips = [
  { icon: 'mdi-format-clear', tip: 'Sé específico y claro en lo que pides' },
  { icon: 'mdi-format-list-bulleted', tip: 'Estructura tu prompt con secciones claras' },
  { icon: 'mdi-information', tip: 'Proporciona contexto relevante' },
  { icon: 'mdi-format-quote-open', tip: 'Usa delimitadores para separar datos' },
  { icon: 'mdi-target', tip: 'Especifica el formato de salida deseado' },
  { icon: 'mdi-repeat', tip: 'Itera y refina basándote en resultados' },
]

const antipatterns = [
  'Prompts vagos o ambiguos',
  'No especificar formato de salida',
  'Sobrecargar con demasiada información',
  'No revisar ni iterar',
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
        
        <v-card color="blue" variant="flat" rounded="xl" class="pa-6">
          <v-row align="center">
            <v-col cols="12" md="8">
              <div class="d-flex align-center ga-3 mb-4">
                <v-avatar color="white" size="56">
                  <v-icon icon="mdi-chat-processing" size="32" color="blue" />
                </v-avatar>
                <div>
                  <h1 class="text-h4 font-weight-bold text-white">Prompting</h1>
                  <p class="text-body-1 text-white opacity-80">
                    El arte de comunicarse con LLMs
                  </p>
                </div>
              </div>
              
              <p class="text-body-1 text-white mb-4">
                Prompting es la habilidad de formular instrucciones efectivas para 
                obtener los mejores resultados de un modelo de lenguaje. Un buen prompt 
                puede ser la diferencia entre una respuesta mediocre y una excelente.
              </p>
            </v-col>
            <v-col cols="12" md="4" class="d-none d-md-flex justify-center">
              <v-img
                :src="getCatImage(200, 200)"
                width="200"
                height="200"
                cover
                class="rounded-circle elevation-8"
              />
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>

    <!-- Técnicas -->
    <v-row class="mb-6">
      <v-col cols="12">
        <h2 class="text-h5 font-weight-bold mb-4">
          <v-icon icon="mdi-flask" class="mr-2" />
          Técnicas Principales
        </h2>
      </v-col>
      
      <v-col
        v-for="tech in techniques"
        :key="tech.name"
        cols="12"
        md="6"
      >
        <v-card height="100%" rounded="lg" elevation="2">
          <v-img
            :src="getCatImage(400, 120)"
            height="120"
            cover
            :gradient="`to right, ${tech.color} 30%, transparent 100%`"
          >
            <div class="d-flex align-center h-100 pa-4">
              <div>
                <v-chip :color="tech.color" variant="elevated" class="mb-2">
                  {{ tech.difficulty }}
                </v-chip>
                <h3 class="text-h5 text-white font-weight-bold">{{ tech.name }}</h3>
              </div>
            </div>
          </v-img>
          <v-card-text>
            <p class="text-body-1 mb-3">{{ tech.description }}</p>
            <v-alert
              density="compact"
              variant="tonal"
              color="grey"
              rounded="lg"
            >
              <code class="text-body-2">{{ tech.example }}</code>
            </v-alert>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Tips y Antipatterns -->
    <v-row>
      <v-col cols="12" md="7">
        <h2 class="text-h5 font-weight-bold mb-4">
          <v-icon icon="mdi-thumb-up" class="mr-2" color="success" />
          Mejores Prácticas
        </h2>
        
        <v-card rounded="lg">
          <v-list>
            <v-list-item
              v-for="(item, i) in tips"
              :key="i"
            >
              <template #prepend>
                <v-avatar color="success-lighten-4" size="40">
                  <v-icon :icon="item.icon" color="success" />
                </v-avatar>
              </template>
              <v-list-item-title>{{ item.tip }}</v-list-item-title>
            </v-list-item>
          </v-list>
        </v-card>
      </v-col>
      
      <v-col cols="12" md="5">
        <h2 class="text-h5 font-weight-bold mb-4">
          <v-icon icon="mdi-thumb-down" class="mr-2" color="error" />
          Antipatrones
        </h2>
        
        <v-card rounded="lg">
          <v-list>
            <v-list-item
              v-for="(item, i) in antipatterns"
              :key="i"
            >
              <template #prepend>
                <v-avatar color="error-lighten-4" size="40">
                  <v-icon icon="mdi-close" color="error" />
                </v-avatar>
              </template>
              <v-list-item-title>{{ item }}</v-list-item-title>
            </v-list-item>
          </v-list>
        </v-card>
        
        <v-img
          :src="getCatImage(300, 150)"
          class="rounded-lg mt-4"
        />
      </v-col>
    </v-row>
  </div>
</template>
