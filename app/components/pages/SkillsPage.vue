<template>
  <div>
    <!-- Header - BRUTAL -->
    <div class="brutal-hero bg-brutal-lime pa-6 pa-md-8 mb-8">
      <v-row align="center">
        <v-col cols="12" md="8">
          <div class="brutal-sticker bg-brutal-black" style="color: var(--brutal-lime);">EXTENSIONES</div>
          <h1 class="font-display text-h2 text-md-h1 mb-4 mt-4">
            SKILLS
          </h1>
          <p class="text-h6 font-weight-medium" style="max-width: 600px;">
            Extensiones que amplían las capacidades de los agentes de IA.
            Desde <strong>búsquedas web</strong> hasta <strong>ejecución de código</strong>.
          </p>
        </v-col>
        <v-col cols="12" md="4" class="text-center">
          <div class="brutal-img brutal-radius brutal-tilt-left" style="display: inline-block;">
            <v-img 
              src="https://cataas.com/cat?width=300&height=300&t=skills-hero"
              width="240"
              height="240"
              cover
            />
          </div>
        </v-col>
      </v-row>
    </div>

    <!-- Qué son + Anatomía -->
    <v-row class="mb-8">
      <v-col cols="12" md="6">
        <div class="brutal-card bg-brutal-yellow pa-6 h-100">
          <div class="d-flex align-center mb-4">
            <div class="brutal-chip bg-brutal-black pa-2 mr-3">
              <v-icon icon="mdi-help-circle" color="white" />
            </div>
            <h2 class="font-display text-h5">¿QUÉ SON SKILLS?</h2>
          </div>
          <p class="text-body-1 mb-4">
            Un <strong>skill</strong> es una unidad de funcionalidad que un agente puede
            invocar para realizar tareas más allá de generar texto.
          </p>
          <div class="brutal-card bg-brutal-white pa-4 text-center">
            <span class="font-display">SKILLS = SUPERPODERES PARA TU IA</span>
          </div>
        </div>
      </v-col>
      <v-col cols="12" md="6">
        <div class="brutal-card bg-brutal-pink pa-6 h-100">
          <div class="d-flex align-center mb-4">
            <div class="brutal-chip bg-brutal-black pa-2 mr-3">
              <v-icon icon="mdi-puzzle" color="white" />
            </div>
            <h2 class="font-display text-h5">ANATOMÍA</h2>
          </div>
          <div class="d-flex flex-column gap-2">
            <div v-for="part in skillAnatomy" :key="part.name" class="brutal-card bg-brutal-white pa-3 d-flex align-center">
              <v-icon :icon="part.icon" class="mr-3" />
              <div>
                <div class="font-weight-bold">{{ part.name }}</div>
                <div class="text-caption">{{ part.description }}</div>
              </div>
            </div>
          </div>
        </div>
      </v-col>
    </v-row>

    <!-- Categorías -->
    <div class="brutal-card bg-brutal-black pa-6 mb-8">
      <h2 class="font-display text-h4 mb-6" style="color: var(--brutal-yellow);">CATEGORÍAS DE SKILLS</h2>
      <v-row>
        <v-col v-for="(category, index) in skillCategories" :key="category.name" cols="12" sm="6" md="4">
          <div 
            class="brutal-card pa-4 h-100"
            :class="[categoryColors[index], index % 2 === 0 ? 'brutal-tilt-left' : 'brutal-tilt-right']"
          >
            <div class="d-flex align-center mb-3">
              <div class="brutal-chip bg-brutal-black pa-2 mr-3">
                <v-icon :icon="category.icon" color="white" />
              </div>
              <h3 class="font-display text-h6">{{ category.name }}</h3>
            </div>
            <p class="text-body-2 mb-3">{{ category.description }}</p>
            <div class="d-flex flex-wrap gap-1">
              <span 
                v-for="example in category.examples" 
                :key="example" 
                class="brutal-chip bg-brutal-white pa-1 px-2 text-caption"
              >
                {{ example }}
              </span>
            </div>
          </div>
        </v-col>
      </v-row>
    </div>

    <!-- Cómo funcionan -->
    <v-row class="mb-8">
      <v-col cols="12" md="8">
        <div class="brutal-card bg-brutal-cyan pa-6 h-100">
          <h2 class="font-display text-h4 mb-6">FLUJO DE EJECUCIÓN</h2>
          <div class="d-flex flex-column gap-3">
            <div 
              v-for="(step, index) in skillFlow" 
              :key="step.title" 
              class="brutal-card bg-brutal-white pa-4 d-flex align-center"
            >
              <div 
                class="brutal-chip mr-4 d-flex align-center justify-center"
                :class="flowColors[index]"
                style="width: 48px; height: 48px; flex-shrink: 0;"
              >
                <span class="font-display">{{ index + 1 }}</span>
              </div>
              <div>
                <div class="font-display text-h6">{{ step.title }}</div>
                <div class="text-body-2">{{ step.description }}</div>
              </div>
            </div>
          </div>
        </div>
      </v-col>
      <v-col cols="12" md="4">
        <div class="brutal-card bg-brutal-orange pa-4 text-center h-100 d-flex flex-column justify-center">
          <div class="brutal-img brutal-radius mx-auto mb-4">
            <v-img 
              src="https://cataas.com/cat?width=300&height=300&t=skills-tools"
              width="200"
              height="200"
              cover
            />
          </div>
          <p class="font-display text-body-1">
            "Un skill es como una herramienta especial que tu gatito puede usar"
          </p>
        </div>
      </v-col>
    </v-row>

    <!-- Best Practices -->
    <div class="brutal-card bg-brutal-purple pa-6 mb-8">
      <h2 class="font-display text-h4 mb-6" style="color: var(--brutal-white);">MEJORES PRÁCTICAS</h2>
      <v-row>
        <v-col v-for="(practice, index) in bestPractices" :key="practice.title" cols="12" sm="6" md="3">
          <div 
            class="brutal-card bg-brutal-white pa-4 text-center h-100"
            :class="index % 2 === 0 ? 'brutal-tilt-left' : 'brutal-tilt-right'"
          >
            <v-icon :icon="practice.icon" :color="practice.color" size="40" class="mb-2" />
            <div class="font-display text-h6 mb-2">{{ practice.title }}</div>
            <div class="text-body-2">{{ practice.description }}</div>
          </div>
        </v-col>
      </v-row>
    </div>

    <!-- Navigation -->
    <div class="d-flex justify-space-between">
      <v-btn to="/contexto" class="brutal-btn bg-brutal-orange" size="large">
        <v-icon start>mdi-arrow-left</v-icon>
        CONTEXTO
      </v-btn>
      <v-btn to="/mcps" class="brutal-btn bg-brutal-purple" size="large">
        MCPs
        <v-icon end>mdi-arrow-right</v-icon>
      </v-btn>
    </div>
  </div>
</template>

<script setup>
const skillAnatomy = [
  { name: 'Nombre', icon: 'mdi-tag', description: 'Identificador único' },
  { name: 'Descripción', icon: 'mdi-text', description: 'Qué hace (el LLM lo usa para decidir)' },
  { name: 'Parámetros', icon: 'mdi-form-textbox', description: 'Inputs con tipos y validaciones' },
  { name: 'Implementación', icon: 'mdi-code-braces', description: 'La función que ejecuta' }
]

const skillCategories = [
  { name: 'Búsqueda', icon: 'mdi-magnify', description: 'Obtener info externa', examples: ['Web', 'Wikipedia', 'News'] },
  { name: 'Código', icon: 'mdi-code-tags', description: 'Ejecutar y analizar', examples: ['Python', 'JS', 'Shell'] },
  { name: 'Archivos', icon: 'mdi-folder', description: 'Manipular filesystem', examples: ['Read', 'Write', 'Create'] },
  { name: 'APIs', icon: 'mdi-api', description: 'Integrar servicios', examples: ['REST', 'GraphQL'] },
  { name: 'Datos', icon: 'mdi-database', description: 'Bases de datos', examples: ['SQL', 'Vector DB'] },
  { name: 'Media', icon: 'mdi-image', description: 'Audio, imagen, video', examples: ['OCR', 'TTS'] }
]

const categoryColors = ['bg-brutal-cyan', 'bg-brutal-lime', 'bg-brutal-orange', 'bg-brutal-purple', 'bg-brutal-pink', 'bg-brutal-yellow']

const skillFlow = [
  { title: 'Usuario pide algo', description: '"Busca las últimas noticias sobre IA"' },
  { title: 'LLM analiza', description: 'Determina que necesita usar skill de búsqueda' },
  { title: 'Genera parámetros', description: 'query="últimas noticias IA", limit=5' },
  { title: 'Sistema ejecuta', description: 'Llama a la API de búsqueda' },
  { title: 'LLM responde', description: 'Formatea y presenta los resultados' }
]

const flowColors = ['bg-brutal-yellow', 'bg-brutal-pink', 'bg-brutal-orange', 'bg-brutal-lime', 'bg-brutal-cyan']

const bestPractices = [
  { title: 'Descripciones', icon: 'mdi-text-box-check', color: 'blue', description: 'Claras y específicas para el LLM' },
  { title: 'Tipado', icon: 'mdi-format-list-checks', color: 'green', description: 'Tipos claros y validaciones' },
  { title: 'Errores', icon: 'mdi-alert-circle', color: 'orange', description: 'Mensajes útiles para el LLM' },
  { title: 'Idempotencia', icon: 'mdi-refresh', color: 'purple', description: 'Operaciones seguras de reintentar' }
]
</script>

<style scoped>
.h-100 { height: 100%; }
.gap-1 { gap: 4px; }
.gap-2 { gap: 8px; }
.gap-3 { gap: 12px; }
</style>
