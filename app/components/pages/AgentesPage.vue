<template>
  <div>
    <!-- Header - BRUTAL -->
    <div class="brutal-hero bg-brutal-pink pa-6 pa-md-8 mb-8">
      <v-row align="center">
        <v-col cols="12" md="8">
          <div class="brutal-sticker bg-brutal-black" style="color: var(--brutal-yellow);">AUTÓNOMOS</div>
          <h1 class="font-display text-h2 text-md-h1 mb-4 mt-4">
            AGENTES<br>DE IA
          </h1>
          <p class="text-h6 font-weight-medium" style="max-width: 600px;">
            Sistemas autónomos que pueden <strong>planificar, decidir y ejecutar</strong> acciones 
            para lograr objetivos. El siguiente nivel de asistentes inteligentes.
          </p>
        </v-col>
        <v-col cols="12" md="4" class="text-center">
          <div class="brutal-img brutal-radius brutal-tilt-left" style="display: inline-block;">
            <v-img 
              src="https://cataas.com/cat?width=300&height=300&t=agent-hero"
              width="240"
              height="240"
              cover
            />
          </div>
        </v-col>
      </v-row>
    </div>

    <!-- Formula -->
    <div class="brutal-card bg-brutal-yellow pa-6 mb-8 text-center">
      <h2 class="font-display text-h3 mb-4">LA FÓRMULA DEL AGENTE</h2>
      <div class="d-flex flex-wrap justify-center align-center gap-4">
        <div class="brutal-card bg-brutal-white pa-4">
          <v-icon size="32">mdi-brain</v-icon>
          <div class="font-display mt-2">LLM</div>
        </div>
        <span class="font-display text-h4">+</span>
        <div class="brutal-card bg-brutal-white pa-4">
          <v-icon size="32">mdi-tools</v-icon>
          <div class="font-display mt-2">TOOLS</div>
        </div>
        <span class="font-display text-h4">+</span>
        <div class="brutal-card bg-brutal-white pa-4">
          <v-icon size="32">mdi-memory</v-icon>
          <div class="font-display mt-2">MEMORY</div>
        </div>
        <span class="font-display text-h4">=</span>
        <div class="brutal-card bg-brutal-lime pa-4">
          <v-icon size="32">mdi-robot</v-icon>
          <div class="font-display mt-2">AGENTE</div>
        </div>
      </div>
    </div>

    <!-- Componentes -->
    <v-row class="mb-8">
      <v-col v-for="(component, index) in agentComponents" :key="component.title" cols="12" sm="6" md="3">
        <div 
          class="brutal-card pa-5 h-100 text-center"
          :class="[componentColors[index], index % 2 === 0 ? 'brutal-tilt-left' : 'brutal-tilt-right']"
        >
          <div class="brutal-chip bg-brutal-black pa-3 mb-4" style="display: inline-block;">
            <v-icon :icon="component.icon" color="white" size="32" />
          </div>
          <h3 class="font-display text-h6 mb-2">{{ component.title }}</h3>
          <p class="text-body-2">{{ component.description }}</p>
        </div>
      </v-col>
    </v-row>

    <!-- Ciclo de vida -->
    <div class="brutal-card bg-brutal-black pa-6 mb-8">
      <h2 class="font-display text-h4 mb-6" style="color: var(--brutal-yellow);">CICLO DE VIDA</h2>
      <v-row>
        <v-col v-for="(step, index) in agentCycle" :key="step.title" cols="12" sm="6" md class="mb-4">
          <div class="brutal-card pa-4 text-center h-100" :class="cycleColors[index]">
            <v-icon :icon="step.icon" size="40" class="mb-2" />
            <div class="font-display text-h6">{{ step.title }}</div>
            <div class="text-caption font-weight-bold">{{ step.description }}</div>
          </div>
        </v-col>
      </v-row>
    </div>

    <!-- Tipos de Agentes -->
    <v-row class="mb-8">
      <v-col cols="12" md="8">
        <div class="brutal-card bg-brutal-white pa-6 h-100">
          <h2 class="font-display text-h4 mb-6">
            <span class="brutal-section-header">TIPOS DE AGENTES</span>
          </h2>
          <div class="brutal-panels">
            <v-expansion-panels variant="accordion">
              <v-expansion-panel v-for="type in agentTypes" :key="type.title">
                <v-expansion-panel-title class="font-display">
                  <v-icon :color="type.color" class="mr-3">{{ type.icon }}</v-icon>
                  {{ type.title }}
                </v-expansion-panel-title>
                <v-expansion-panel-text>
                  <p class="mb-3">{{ type.description }}</p>
                  <div class="d-flex flex-wrap gap-2">
                    <span 
                      v-for="example in type.examples" 
                      :key="example" 
                      class="brutal-chip bg-brutal-yellow pa-2"
                    >
                      {{ example }}
                    </span>
                  </div>
                </v-expansion-panel-text>
              </v-expansion-panel>
            </v-expansion-panels>
          </div>
        </div>
      </v-col>
      <v-col cols="12" md="4">
        <div class="brutal-card bg-brutal-cyan pa-4 text-center h-100 d-flex flex-column justify-center">
          <div class="brutal-img brutal-radius mx-auto mb-4">
            <v-img 
              src="https://cataas.com/cat?width=300&height=300&t=agent-plan"
              width="200"
              height="200"
              cover
            />
          </div>
          <p class="font-display text-body-1">
            "Un agente es un gatito con un plan y las herramientas para ejecutarlo"
          </p>
        </div>
      </v-col>
    </v-row>

    <!-- Frameworks -->
    <div class="brutal-card bg-brutal-lime pa-6 mb-8">
      <h2 class="font-display text-h4 mb-6">FRAMEWORKS POPULARES</h2>
      <v-row>
        <v-col v-for="(framework, index) in frameworks" :key="framework.name" cols="6" md="3">
          <div 
            class="brutal-card bg-brutal-white pa-4 text-center h-100"
            :class="index % 2 === 0 ? 'brutal-tilt-left' : 'brutal-tilt-right'"
          >
            <v-icon :icon="framework.icon" size="40" :color="framework.color" class="mb-2" />
            <div class="font-display text-h6">{{ framework.name }}</div>
            <div class="text-caption">{{ framework.description }}</div>
          </div>
        </v-col>
      </v-row>
    </div>

    <!-- Navigation -->
    <div class="d-flex justify-space-between">
      <v-btn to="/llm" class="brutal-btn bg-brutal-cyan" size="large">
        <v-icon start>mdi-arrow-left</v-icon>
        LLMs
      </v-btn>
      <v-btn to="/contexto" class="brutal-btn bg-brutal-orange" size="large">
        CONTEXTO
        <v-icon end>mdi-arrow-right</v-icon>
      </v-btn>
    </div>
  </div>
</template>

<script setup>
const agentComponents = [
  { title: 'LLM (Cerebro)', icon: 'mdi-brain', description: 'Procesa información y toma decisiones' },
  { title: 'Herramientas', icon: 'mdi-tools', description: 'APIs y funciones que puede usar' },
  { title: 'Memoria', icon: 'mdi-memory', description: 'Contexto y conocimiento persistente' },
  { title: 'Planificador', icon: 'mdi-calendar-check', description: 'Descompone y ordena tareas' }
]

const componentColors = ['bg-brutal-cyan', 'bg-brutal-pink', 'bg-brutal-yellow', 'bg-brutal-lime']

const agentCycle = [
  { title: 'PERCIBIR', icon: 'mdi-eye', description: 'Recibir input' },
  { title: 'RAZONAR', icon: 'mdi-head-cog', description: 'Analizar' },
  { title: 'PLANIFICAR', icon: 'mdi-map-marker-path', description: 'Definir pasos' },
  { title: 'ACTUAR', icon: 'mdi-play', description: 'Ejecutar' },
  { title: 'OBSERVAR', icon: 'mdi-magnify', description: 'Evaluar' }
]

const cycleColors = ['bg-brutal-cyan', 'bg-brutal-purple', 'bg-brutal-orange', 'bg-brutal-lime', 'bg-brutal-pink']

const agentTypes = [
  { title: 'Agentes Reactivos', icon: 'mdi-lightning-bolt', color: 'yellow', description: 'Responden directamente sin planificación compleja.', examples: ['Chatbots', 'Q&A'] },
  { title: 'Con Planificación', icon: 'mdi-sitemap', color: 'blue', description: 'Descomponen tareas complejas en subtareas.', examples: ['ReAct', 'CoT', 'ToT'] },
  { title: 'Multi-herramienta', icon: 'mdi-tools', color: 'green', description: 'Seleccionan y usan múltiples herramientas.', examples: ['Copilot', 'Code interpreters'] },
  { title: 'Multi-agente', icon: 'mdi-account-group', color: 'purple', description: 'Múltiples agentes colaborando.', examples: ['AutoGen', 'CrewAI'] }
]

const frameworks = [
  { name: 'LangChain', icon: 'mdi-link-variant', color: 'green', description: 'Framework completo para LLMs' },
  { name: 'AutoGen', icon: 'mdi-account-multiple', color: 'blue', description: 'Multi-agente de Microsoft' },
  { name: 'CrewAI', icon: 'mdi-account-group', color: 'purple', description: 'Equipos de agentes' },
  { name: 'Semantic Kernel', icon: 'mdi-microsoft', color: 'cyan', description: 'SDK de Microsoft' }
]
</script>

<style scoped>
.h-100 { height: 100%; }
.gap-2 { gap: 8px; }
.gap-4 { gap: 16px; }
</style>
