<script setup lang="ts">
const { getCatImage } = useCatImages()

const steps = [
  {
    step: 1,
    title: 'Indexación',
    icon: 'mdi-file-document-multiple',
    description: 'Los documentos se dividen en chunks y se convierten en embeddings (vectores numéricos).',
  },
  {
    step: 2,
    title: 'Almacenamiento',
    icon: 'mdi-database',
    description: 'Los embeddings se guardan en una base de datos vectorial para búsqueda eficiente.',
  },
  {
    step: 3,
    title: 'Retrieval',
    icon: 'mdi-magnify',
    description: 'Cuando llega una pregunta, se buscan los chunks más relevantes por similitud.',
  },
  {
    step: 4,
    title: 'Generación',
    icon: 'mdi-creation',
    description: 'El LLM genera una respuesta usando los chunks recuperados como contexto.',
  },
]

const concepts = [
  {
    term: 'Embedding',
    definition: 'Representación numérica (vector) de texto que captura su significado semántico.',
    icon: 'mdi-vector-line',
  },
  {
    term: 'Chunking',
    definition: 'Proceso de dividir documentos grandes en fragmentos más pequeños y manejables.',
    icon: 'mdi-scissors-cutting',
  },
  {
    term: 'Vector Store',
    definition: 'Base de datos especializada en almacenar y buscar vectores eficientemente.',
    icon: 'mdi-database-search',
  },
  {
    term: 'Similitud',
    definition: 'Métricas como coseno para medir qué tan cercanos son dos vectores.',
    icon: 'mdi-compare',
  },
]

const useCases = [
  'Chatbots con conocimiento empresarial',
  'Búsqueda semántica de documentos',
  'Asistentes de soporte técnico',
  'Análisis de bases de conocimiento',
]

const tools = [
  { name: 'LangChain', color: 'green' },
  { name: 'LlamaIndex', color: 'purple' },
  { name: 'Pinecone', color: 'teal' },
  { name: 'Chroma', color: 'orange' },
  { name: 'Weaviate', color: 'blue' },
  { name: 'Milvus', color: 'red' },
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
                <v-avatar color="green" size="56">
                  <v-icon icon="mdi-database-search" size="32" />
                </v-avatar>
                <div>
                  <h1 class="text-h4 font-weight-bold">RAG</h1>
                  <p class="text-body-1 text-medium-emphasis">
                    Retrieval Augmented Generation
                  </p>
                </div>
              </div>
              
              <p class="text-body-1 mb-4">
                RAG combina la capacidad generativa de los LLMs con búsqueda de información 
                relevante. En lugar de depender solo del conocimiento entrenado, el modelo 
                puede consultar fuentes actualizadas y específicas para generar respuestas 
                más precisas y fundamentadas.
              </p>
              
              <v-chip-group>
                <v-chip
                  v-for="tool in tools"
                  :key="tool.name"
                  :color="tool.color"
                  variant="tonal"
                >
                  {{ tool.name }}
                </v-chip>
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

    <!-- Pipeline -->
    <v-row class="mb-6">
      <v-col cols="12">
        <h2 class="text-h5 font-weight-bold mb-4">
          <v-icon icon="mdi-pipe" class="mr-2" />
          Pipeline de RAG
        </h2>
      </v-col>
      
      <v-col cols="12">
        <v-card rounded="lg" class="pa-4">
          <v-timeline side="end" density="comfortable">
            <v-timeline-item
              v-for="s in steps"
              :key="s.step"
              :dot-color="'green'"
              size="large"
            >
              <template #icon>
                <span class="text-white font-weight-bold">{{ s.step }}</span>
              </template>
              <v-card variant="tonal" color="green" rounded="lg">
                <v-card-text class="d-flex align-center ga-3">
                  <v-icon :icon="s.icon" size="32" color="green" />
                  <div>
                    <h4 class="text-h6 font-weight-bold">{{ s.title }}</h4>
                    <p class="text-body-2 mb-0">{{ s.description }}</p>
                  </div>
                </v-card-text>
              </v-card>
            </v-timeline-item>
          </v-timeline>
        </v-card>
      </v-col>
    </v-row>

    <!-- Conceptos y Casos de Uso -->
    <v-row>
      <v-col cols="12" md="7">
        <h2 class="text-h5 font-weight-bold mb-4">
          <v-icon icon="mdi-book-open" class="mr-2" />
          Conceptos Clave
        </h2>
        
        <v-row>
          <v-col
            v-for="concept in concepts"
            :key="concept.term"
            cols="12"
            sm="6"
          >
            <v-card height="100%" rounded="lg" elevation="2">
              <v-card-text class="pa-4">
                <v-avatar color="green-lighten-4" size="40" class="mb-2">
                  <v-icon :icon="concept.icon" color="green" />
                </v-avatar>
                <h4 class="text-subtitle-1 font-weight-bold mb-1">{{ concept.term }}</h4>
                <p class="text-body-2 text-medium-emphasis mb-0">{{ concept.definition }}</p>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-col>
      
      <v-col cols="12" md="5">
        <h2 class="text-h5 font-weight-bold mb-4">
          <v-icon icon="mdi-briefcase" class="mr-2" />
          Casos de Uso
        </h2>
        
        <v-card rounded="lg" class="mb-4">
          <v-list>
            <v-list-item
              v-for="(useCase, i) in useCases"
              :key="i"
            >
              <template #prepend>
                <v-icon icon="mdi-check-circle" color="green" />
              </template>
              <v-list-item-title>{{ useCase }}</v-list-item-title>
            </v-list-item>
          </v-list>
        </v-card>
        
        <v-img
          :src="getCatImage(350, 180)"
          class="rounded-lg"
        />
        <p class="text-caption text-medium-emphasis text-center mt-2">
          Un gatito buscando embeddings...
        </p>
      </v-col>
    </v-row>
  </div>
</template>
