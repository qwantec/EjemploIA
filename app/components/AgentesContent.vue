<script setup lang="ts">
const { getCatImage } = useCatImages()

const components = [
  {
    title: 'Planificación',
    icon: 'mdi-map-marker-path',
    description: 'El agente descompone tareas complejas en pasos manejables.',
    color: 'teal',
  },
  {
    title: 'Memoria',
    icon: 'mdi-memory',
    description: 'Almacena contexto y aprendizajes de interacciones previas.',
    color: 'purple',
  },
  {
    title: 'Herramientas',
    icon: 'mdi-toolbox',
    description: 'Capacidad de usar APIs, buscar información, ejecutar código.',
    color: 'orange',
  },
  {
    title: 'Razonamiento',
    icon: 'mdi-head-lightbulb',
    description: 'Usa el LLM como motor de razonamiento para tomar decisiones.',
    color: 'blue',
  },
]

const examples = [
  {
    name: 'Asistente de Código',
    description: 'Agentes que pueden leer, escribir y modificar código de forma autónoma.',
    tools: ['Editor', 'Terminal', 'Búsqueda'],
    icon: 'mdi-code-braces',
  },
  {
    name: 'Investigador Web',
    description: 'Busca información en internet, sintetiza datos y genera reportes.',
    tools: ['Navegador', 'Scraping', 'Escritura'],
    icon: 'mdi-web',
  },
  {
    name: 'Automatización',
    description: 'Ejecuta workflows complejos integrando múltiples servicios.',
    tools: ['APIs', 'Bases de datos', 'Email'],
    icon: 'mdi-robot-industrial',
  },
]

const architectures = [
  { name: 'ReAct', description: 'Razonamiento + Acción en ciclos iterativos' },
  { name: 'Plan & Execute', description: 'Planifica primero, luego ejecuta' },
  { name: 'Multi-Agent', description: 'Múltiples agentes colaborando' },
  { name: 'Tool-Use', description: 'LLM decidiendo qué herramientas usar' },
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
        
        <v-card color="teal" variant="flat" rounded="xl" class="pa-6">
          <v-row align="center">
            <v-col cols="12" md="8">
              <div class="d-flex align-center ga-3 mb-4">
                <v-avatar color="white" size="56">
                  <v-icon icon="mdi-robot" size="32" color="teal" />
                </v-avatar>
                <div>
                  <h1 class="text-h4 font-weight-bold text-white">Agentes de IA</h1>
                  <p class="text-body-1 text-white opacity-80">
                    Sistemas autónomos impulsados por LLMs
                  </p>
                </div>
              </div>
              
              <p class="text-body-1 text-white mb-4">
                Los agentes de IA combinan LLMs con herramientas externas para realizar 
                tareas complejas de forma autónoma. Pueden planificar, ejecutar acciones, 
                observar resultados y ajustar su estrategia.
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

    <!-- Componentes de un Agente -->
    <v-row class="mb-6">
      <v-col cols="12">
        <h2 class="text-h5 font-weight-bold mb-4">
          <v-icon icon="mdi-puzzle" class="mr-2" />
          Componentes de un Agente
        </h2>
      </v-col>
      
      <v-col
        v-for="comp in components"
        :key="comp.title"
        cols="12"
        sm="6"
        md="3"
      >
        <v-card height="100%" rounded="lg" elevation="2">
          <v-card-text class="pa-4">
            <v-avatar :color="comp.color" size="48" class="mb-3">
              <v-icon :icon="comp.icon" color="white" />
            </v-avatar>
            <h3 class="text-h6 mb-2">{{ comp.title }}</h3>
            <p class="text-body-2 text-medium-emphasis">{{ comp.description }}</p>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Arquitecturas -->
    <v-row class="mb-6">
      <v-col cols="12">
        <h2 class="text-h5 font-weight-bold mb-4">
          <v-icon icon="mdi-sitemap" class="mr-2" />
          Arquitecturas Populares
        </h2>
        
        <v-card rounded="lg">
          <v-list lines="two">
            <v-list-item
              v-for="arch in architectures"
              :key="arch.name"
            >
              <template #prepend>
                <v-avatar color="teal-lighten-4">
                  <v-icon icon="mdi-shape" color="teal" />
                </v-avatar>
              </template>
              <v-list-item-title class="font-weight-bold">{{ arch.name }}</v-list-item-title>
              <v-list-item-subtitle>{{ arch.description }}</v-list-item-subtitle>
            </v-list-item>
          </v-list>
        </v-card>
      </v-col>
    </v-row>

    <!-- Ejemplos -->
    <v-row>
      <v-col cols="12">
        <h2 class="text-h5 font-weight-bold mb-4">
          <v-icon icon="mdi-lightning-bolt" class="mr-2" />
          Ejemplos de Agentes
        </h2>
      </v-col>
      
      <v-col
        v-for="example in examples"
        :key="example.name"
        cols="12"
        md="4"
      >
        <v-card rounded="lg" elevation="2">
          <v-img
            :src="getCatImage(400, 180)"
            height="180"
            cover
          />
          <v-card-text>
            <div class="d-flex align-center ga-2 mb-2">
              <v-icon :icon="example.icon" color="teal" />
              <h3 class="text-h6">{{ example.name }}</h3>
            </div>
            <p class="text-body-2 mb-3">{{ example.description }}</p>
            <div class="d-flex flex-wrap ga-1">
              <v-chip
                v-for="tool in example.tools"
                :key="tool"
                size="x-small"
                color="teal"
                variant="outlined"
              >
                {{ tool }}
              </v-chip>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>
