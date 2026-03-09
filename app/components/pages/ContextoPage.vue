<template>
  <div>
    <!-- Header - BRUTAL -->
    <div class="brutal-hero bg-brutal-orange pa-6 pa-md-8 mb-8">
      <v-row align="center">
        <v-col cols="12" md="8">
          <div class="brutal-sticker bg-brutal-black" style="color: var(--brutal-white);">TOKENS</div>
          <h1 class="font-display text-h2 text-md-h1 mb-4 mt-4">
            VENTANA DE<br>CONTEXTO
          </h1>
          <p class="text-h6 font-weight-medium" style="max-width: 600px;">
            Define cuánta información puede procesar un LLM a la vez.
            Entenderla es <strong>crucial</strong> para diseñar prompts efectivos.
          </p>
        </v-col>
        <v-col cols="12" md="4" class="text-center">
          <div class="brutal-img brutal-radius brutal-tilt-right" style="display: inline-block;">
            <v-img 
              src="https://cataas.com/cat?width=300&height=300&t=context-hero"
              width="240"
              height="240"
              cover
            />
          </div>
        </v-col>
      </v-row>
    </div>

    <!-- Qué son los tokens -->
    <v-row class="mb-8">
      <v-col cols="12" md="6">
        <div class="brutal-card bg-brutal-yellow pa-6 h-100">
          <div class="d-flex align-center mb-4">
            <div class="brutal-chip bg-brutal-black pa-2 mr-3">
              <v-icon icon="mdi-puzzle-outline" color="white" />
            </div>
            <h2 class="font-display text-h5">¿QUÉ SON TOKENS?</h2>
          </div>
          <p class="text-body-1 mb-4">
            Los <strong>tokens</strong> son las unidades básicas que procesan los LLMs.
            No son exactamente palabras ni caracteres.
          </p>
          <div class="brutal-card bg-brutal-white pa-4 mb-4">
            <div class="font-display text-center">1 TOKEN ≈ 4 CHARS (EN) / 3 CHARS (ES)</div>
          </div>
          <div class="brutal-card bg-brutal-white pa-3">
            <table style="width: 100%;">
              <tr v-for="example in tokenExamples" :key="example.text" class="border-bottom">
                <td class="py-2 font-weight-medium">{{ example.text }}</td>
                <td class="py-2 text-right">
                  <span class="brutal-chip bg-brutal-orange pa-1 px-2">{{ example.tokens }} tokens</span>
                </td>
              </tr>
            </table>
          </div>
        </div>
      </v-col>
      <v-col cols="12" md="6">
        <div class="brutal-card bg-brutal-cyan pa-6 h-100">
          <div class="d-flex align-center mb-4">
            <div class="brutal-chip bg-brutal-black pa-2 mr-3">
              <v-icon icon="mdi-ruler" color="white" />
            </div>
            <h2 class="font-display text-h5">LÍMITES POR MODELO</h2>
          </div>
          <div class="d-flex flex-column gap-3">
            <div 
              v-for="(model, index) in contextLimits" 
              :key="model.name" 
              class="brutal-card bg-brutal-white pa-3 d-flex align-center justify-space-between"
              :class="index % 2 === 0 ? 'brutal-tilt-left' : 'brutal-tilt-right'"
            >
              <div class="d-flex align-center">
                <div class="brutal-chip pa-2 mr-3" :class="`bg-brutal-${model.color}`">
                  <span class="font-display">{{ model.short }}</span>
                </div>
                <span class="font-weight-bold">{{ model.name }}</span>
              </div>
              <span class="brutal-chip bg-brutal-black pa-2" style="color: var(--brutal-yellow);">
                {{ model.context }}
              </span>
            </div>
          </div>
        </div>
      </v-col>
    </v-row>

    <!-- Distribución del contexto -->
    <div class="brutal-card bg-brutal-black pa-6 mb-8">
      <h2 class="font-display text-h4 mb-6" style="color: var(--brutal-yellow);">DISTRIBUCIÓN DEL CONTEXTO</h2>
      <v-row>
        <v-col v-for="(part, index) in contextParts" :key="part.name" cols="6" md="3">
          <div class="brutal-card pa-4 text-center h-100" :class="partColors[index]">
            <v-icon :icon="part.icon" size="40" class="mb-2" />
            <div class="font-display text-h5">{{ part.percentage }}</div>
            <div class="font-display text-body-1">{{ part.name }}</div>
            <div class="text-caption mt-2">{{ part.description }}</div>
          </div>
        </v-col>
      </v-row>
    </div>

    <!-- Estrategias -->
    <v-row class="mb-8">
      <v-col cols="12" md="8">
        <div class="brutal-card bg-brutal-lime pa-6 h-100">
          <h2 class="font-display text-h4 mb-6">ESTRATEGIAS DE GESTIÓN</h2>
          <div class="brutal-panels">
            <v-expansion-panels variant="accordion">
              <v-expansion-panel v-for="strategy in strategies" :key="strategy.title">
                <v-expansion-panel-title class="font-display">
                  <v-icon :color="strategy.color" class="mr-3">{{ strategy.icon }}</v-icon>
                  {{ strategy.title }}
                </v-expansion-panel-title>
                <v-expansion-panel-text>
                  <p class="mb-3">{{ strategy.description }}</p>
                  <div v-if="strategy.tip" class="brutal-card bg-brutal-yellow pa-3">
                    <strong>TIP:</strong> {{ strategy.tip }}
                  </div>
                </v-expansion-panel-text>
              </v-expansion-panel>
            </v-expansion-panels>
          </div>
        </div>
      </v-col>
      <v-col cols="12" md="4">
        <div class="brutal-card bg-brutal-purple pa-4 text-center h-100 d-flex flex-column justify-center">
          <div class="brutal-img brutal-radius mx-auto mb-4">
            <v-img 
              src="https://cataas.com/cat?width=300&height=300&t=context-mem"
              width="200"
              height="200"
              cover
            />
          </div>
          <p class="font-display text-body-1" style="color: var(--brutal-white);">
            "La ventana de contexto es como la memoria de un gatito: limitada pero eficiente"
          </p>
        </div>
      </v-col>
    </v-row>

    <!-- RAG -->
    <div class="brutal-card bg-brutal-pink pa-6 mb-8">
      <h2 class="font-display text-h4 mb-6">RAG: RETRIEVAL-AUGMENTED GENERATION</h2>
      <v-row>
        <v-col cols="12" md="8">
          <p class="text-body-1 mb-6">
            <strong>RAG</strong> es la técnica más popular para superar limitaciones de contexto.
            En lugar de meter todo en el prompt, se recupera solo la información relevante.
          </p>
          <div class="d-flex flex-column gap-3">
            <div 
              v-for="(step, index) in ragSteps" 
              :key="step.title" 
              class="brutal-card bg-brutal-white pa-4 d-flex align-center"
            >
              <div 
                class="brutal-chip mr-4 d-flex align-center justify-center"
                :class="ragColors[index]"
                style="width: 40px; height: 40px; flex-shrink: 0;"
              >
                <span class="font-display">{{ index + 1 }}</span>
              </div>
              <div>
                <div class="font-display text-h6">{{ step.title }}</div>
                <div class="text-body-2">{{ step.description }}</div>
              </div>
            </div>
          </div>
        </v-col>
        <v-col cols="12" md="4">
          <div class="brutal-card bg-brutal-yellow pa-4 h-100">
            <h3 class="font-display text-h6 mb-3">BENEFICIOS</h3>
            <div class="d-flex flex-column gap-2">
              <div v-for="benefit in ragBenefits" :key="benefit" class="brutal-card bg-brutal-white pa-3 d-flex align-center">
                <v-icon icon="mdi-check-bold" color="success" class="mr-2" />
                <span class="font-weight-medium">{{ benefit }}</span>
              </div>
            </div>
          </div>
        </v-col>
      </v-row>
    </div>

    <!-- Navigation -->
    <div class="d-flex justify-space-between">
      <v-btn to="/agentes" class="brutal-btn bg-brutal-pink" size="large">
        <v-icon start>mdi-arrow-left</v-icon>
        AGENTES
      </v-btn>
      <v-btn to="/skills" class="brutal-btn bg-brutal-lime" size="large">
        SKILLS
        <v-icon end>mdi-arrow-right</v-icon>
      </v-btn>
    </div>
  </div>
</template>

<script setup>
const tokenExamples = [
  { text: 'Hello', tokens: 1 },
  { text: 'Inteligencia Artificial', tokens: 4 },
  { text: '¡Hola, mundo!', tokens: 5 },
  { text: 'Una oración completa.', tokens: 5 }
]

const contextLimits = [
  { name: 'GPT-4 Turbo', context: '128K', color: 'lime', short: 'G4' },
  { name: 'Claude 3', context: '200K', color: 'orange', short: 'C3' },
  { name: 'Gemini 1.5', context: '2M', color: 'cyan', short: 'G1' },
  { name: 'Llama 3', context: '128K', color: 'purple', short: 'L3' }
]

const contextParts = [
  { name: 'System', percentage: '~10%', icon: 'mdi-cog', description: 'Instrucciones base' },
  { name: 'Historial', percentage: '~30%', icon: 'mdi-history', description: 'Conversación previa' },
  { name: 'Documentos', percentage: '~40%', icon: 'mdi-file-document', description: 'Contexto RAG' },
  { name: 'Respuesta', percentage: '~20%', icon: 'mdi-message-reply', description: 'Espacio output' }
]

const partColors = ['bg-brutal-cyan', 'bg-brutal-pink', 'bg-brutal-yellow', 'bg-brutal-lime']

const strategies = [
  { title: 'Truncamiento Inteligente', icon: 'mdi-content-cut', color: 'red', description: 'Eliminar mensajes antiguos manteniendo system prompt y recientes.', tip: 'Usa un resumen del historial en lugar de eliminarlo.' },
  { title: 'Sliding Window', icon: 'mdi-arrow-left-right', color: 'blue', description: 'Mantener una ventana deslizante de los últimos N mensajes.', tip: 'Combina con "memory summary" para no perder contexto.' },
  { title: 'Compresión', icon: 'mdi-zip-box', color: 'purple', description: 'Usar otro LLM para resumir el contexto antes de enviarlo.', tip: 'Modelos pequeños funcionan bien para esto.' },
  { title: 'RAG', icon: 'mdi-database-search', color: 'green', description: 'Solo incluir documentos relevantes usando búsqueda semántica.', tip: 'Chunking adecuado y buenos embeddings son clave.' }
]

const ragSteps = [
  { title: 'Indexación', description: 'Documentos → chunks → embeddings' },
  { title: 'Query', description: 'Pregunta del usuario → embedding' },
  { title: 'Retrieval', description: 'Búsqueda por similitud coseno' },
  { title: 'Augmentation', description: 'Chunks relevantes → prompt' },
  { title: 'Generation', description: 'LLM genera respuesta contextual' }
]

const ragColors = ['bg-brutal-cyan', 'bg-brutal-purple', 'bg-brutal-orange', 'bg-brutal-lime', 'bg-brutal-pink']

const ragBenefits = [
  'Información actualizada',
  'Menos alucinaciones',
  'Escalabilidad ilimitada',
  'Control de fuentes'
]
</script>

<style scoped>
.h-100 { height: 100%; }
.gap-2 { gap: 8px; }
.gap-3 { gap: 12px; }
.border-bottom { border-bottom: 2px solid var(--brutal-black); }
</style>
