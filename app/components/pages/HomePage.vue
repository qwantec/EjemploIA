<template>
  <div>
    <!-- Hero Section - BRUTAL -->
    <div class="brutal-hero pa-6 pa-md-10 mb-8">
      <v-row align="center">
        <v-col cols="12" md="7">
          <div class="brutal-sticker bg-brutal-yellow mb-4">APRENDE IA</div>
          <h1 class="brutal-section-header text-h2 text-md-h1 mb-4">
            DESARROLLO<br>CON IA
          </h1>
          <p class="text-h6 text-md-h5 font-weight-medium mb-6" style="max-width: 500px;">
            Explora los conceptos fundamentales del desarrollo con Inteligencia Artificial.
            <span class="font-weight-bold">Todo explicado con gatitos.</span>
          </p>
          <v-btn 
            to="/llm" 
            size="x-large" 
            class="brutal-btn bg-brutal-yellow"
          >
            EMPEZAR AHORA
            <v-icon end>mdi-arrow-right</v-icon>
          </v-btn>
        </v-col>
        <v-col cols="12" md="5" class="text-center">
          <div class="hero-cat-container">
            <div class="brutal-img brutal-radius hero-cat brutal-tilt-right">
              <v-img 
                src="https://cataas.com/cat?width=400&height=400&t=hero"
                width="280"
                height="280"
                cover
              />
            </div>
            <div class="hero-cat-badge brutal-card bg-brutal-pink pa-3">
              <v-icon size="24">mdi-cat</v-icon>
              <span class="font-display ml-2">MEOW!</span>
            </div>
          </div>
        </v-col>
      </v-row>
    </div>

    <!-- Marquee -->
    <div class="brutal-marquee mb-8">
      <div class="brutal-marquee__content font-display">
        <span v-for="n in 3" :key="n" class="mx-8">
          ★ LLMs ★ AGENTES ★ CONTEXTO ★ SKILLS ★ MCPs ★ GATITOS ★
        </span>
      </div>
    </div>

    <!-- Section Cards Grid -->
    <v-row class="mb-8">
      <v-col 
        v-for="(section, index) in sections" 
        :key="section.title" 
        cols="12" 
        sm="6" 
        lg="4"
      >
        <div 
          class="brutal-card h-100 d-flex flex-column"
          :class="[section.color, index % 2 === 0 ? 'brutal-tilt-left' : 'brutal-tilt-right']"
        >
          <!-- Card Image -->
          <div class="brutal-img ma-4 mb-0">
            <v-img 
              :src="`https://cataas.com/cat?width=400&height=200&t=${section.seed}`"
              height="160"
              cover
            />
          </div>
          
          <!-- Card Content -->
          <div class="pa-4 flex-grow-1 d-flex flex-column">
            <div class="d-flex align-center mb-3">
              <div class="brutal-chip bg-brutal-black pa-2 mr-3">
                <v-icon :icon="section.icon" color="white" />
              </div>
              <h3 class="font-display text-h5">{{ section.title }}</h3>
            </div>
            
            <p class="text-body-1 flex-grow-1 mb-4">
              {{ section.description }}
            </p>
            
            <v-btn 
              :to="section.to" 
              block 
              class="brutal-btn"
              :class="section.btnColor"
            >
              EXPLORAR
              <v-icon end>mdi-arrow-right</v-icon>
            </v-btn>
          </div>
        </div>
      </v-col>
    </v-row>

    <!-- Stats Section - BRUTAL -->
    <div class="brutal-card bg-brutal-black pa-6 pa-md-8 mb-8">
      <h2 class="font-display text-h4 text-center mb-6" style="color: var(--brutal-yellow);">
        ¿POR QUÉ APRENDER IA?
      </h2>
      <v-row>
        <v-col 
          v-for="(stat, index) in stats" 
          :key="stat.label" 
          cols="6" 
          md="3"
        >
          <div 
            class="brutal-stat brutal-radius"
            :class="statColors[index]"
          >
            <div class="brutal-stat__value">{{ stat.value }}</div>
            <div class="brutal-stat__label">{{ stat.label }}</div>
          </div>
        </v-col>
      </v-row>
    </div>

    <!-- CTA Section -->
    <div class="brutal-card bg-brutal-pink pa-6 pa-md-8 text-center">
      <v-row align="center" justify="center">
        <v-col cols="12" md="8">
          <h2 class="font-display text-h3 mb-4">¿LISTO PARA EMPEZAR?</h2>
          <p class="text-h6 mb-6">
            Domina los conceptos clave del desarrollo con IA y lleva tus proyectos al siguiente nivel.
          </p>
          <v-btn 
            to="/llm" 
            size="x-large" 
            class="brutal-btn bg-brutal-yellow mr-4 mb-2"
          >
            VER LLMs
          </v-btn>
          <v-btn 
            to="/agentes" 
            size="x-large" 
            class="brutal-btn bg-brutal-white mb-2"
          >
            VER AGENTES
          </v-btn>
        </v-col>
      </v-row>
    </div>
  </div>
</template>

<script setup>
const sections = [
  {
    title: 'LLMs',
    icon: 'mdi-brain',
    description: 'Large Language Models: Los cerebros detrás de la IA generativa. Aprende transformers y arquitecturas.',
    to: '/llm',
    seed: 'llm1',
    color: 'bg-brutal-white',
    btnColor: 'bg-brutal-cyan'
  },
  {
    title: 'Agentes',
    icon: 'mdi-robot',
    description: 'Sistemas autónomos que planifican y ejecutan. El siguiente paso en asistentes de IA.',
    to: '/agentes',
    seed: 'agent1',
    color: 'bg-brutal-lime',
    btnColor: 'bg-brutal-black'
  },
  {
    title: 'Contexto',
    icon: 'mdi-text-box-outline',
    description: 'Entiende tokens, límites y estrategias para maximizar el contexto disponible.',
    to: '/contexto',
    seed: 'ctx1',
    color: 'bg-brutal-white',
    btnColor: 'bg-brutal-orange'
  },
  {
    title: 'Skills',
    icon: 'mdi-puzzle',
    description: 'Extensiones que amplían capacidades: búsquedas, código, archivos y más.',
    to: '/skills',
    seed: 'skill1',
    color: 'bg-brutal-purple',
    btnColor: 'bg-brutal-yellow'
  },
  {
    title: 'MCPs',
    icon: 'mdi-connection',
    description: 'Model Context Protocol: El estándar para conectar IA con herramientas externas.',
    to: '/mcps',
    seed: 'mcp1',
    color: 'bg-brutal-white',
    btnColor: 'bg-brutal-pink'
  }
]

const stats = [
  { value: '100B+', label: 'Parámetros' },
  { value: '2M+', label: 'Tokens' },
  { value: '50+', label: 'Skills' },
  { value: '∞', label: 'Posibilidades' }
]

const statColors = [
  'bg-brutal-yellow',
  'bg-brutal-cyan',
  'bg-brutal-lime',
  'bg-brutal-pink'
]
</script>

<style scoped>
.hero-cat-container {
  position: relative;
  display: inline-block;
}

.hero-cat {
  width: 280px;
  height: 280px;
}

.hero-cat-badge {
  position: absolute;
  bottom: -10px;
  right: -20px;
  transform: rotate(12deg);
}

.brutal-section-header::after {
  background: var(--brutal-yellow);
}

.h-100 {
  height: 100%;
}
</style>
