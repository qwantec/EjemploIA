<script setup lang="ts">
const { getCatImage } = useCatImages()

const concepts = [
  {
    title: 'LLMs',
    description: 'Large Language Models: modelos de lenguaje a gran escala que comprenden y generan texto con capacidades similares a las humanas.',
    icon: 'mdi-brain',
    to: '/llms',
    color: 'purple',
    chips: ['GPT-4', 'Claude', 'Llama', 'Gemini'],
    image: getCatImage(400, 200),
  },
  {
    title: 'Agentes de IA',
    description: 'Sistemas autónomos que utilizan LLMs para razonar, planificar y ejecutar tareas complejas con herramientas.',
    icon: 'mdi-robot-happy',
    to: '/agentes',
    color: 'teal',
    chips: ['Autonomía', 'Herramientas', 'Planificación'],
    image: getCatImage(400, 200),
  },
  {
    title: 'Ventana de Contexto',
    description: 'La cantidad de texto que un modelo puede procesar simultáneamente. Fundamental para entender las limitaciones.',
    icon: 'mdi-text-box-multiple',
    to: '/contexto',
    color: 'orange',
    chips: ['Tokens', '128K', '1M+'],
    image: getCatImage(400, 200),
  },
  {
    title: 'Prompting',
    description: 'El arte de comunicarse efectivamente con modelos de IA. Técnicas para obtener mejores respuestas.',
    icon: 'mdi-chat-processing',
    to: '/prompting',
    color: 'coral',
    chips: ['Zero-shot', 'Few-shot', 'Chain of Thought'],
    image: getCatImage(400, 200),
  },
  {
    title: 'RAG',
    description: 'Retrieval Augmented Generation: combina búsqueda de información con generación para respuestas precisas.',
    icon: 'mdi-database-search',
    to: '/rag',
    color: 'green',
    chips: ['Embeddings', 'Vectores', 'Chunks'],
    image: getCatImage(400, 200),
  },
]

const stats = [
  { value: '5', label: 'Conceptos Clave', icon: '💡', color: 'var(--coral)' },
  { value: '∞', label: 'Posibilidades', icon: '🚀', color: 'var(--turquoise)' },
  { value: '🐱', label: 'Muchos Gatitos', icon: '', color: 'var(--mustard)' },
]
</script>

<template>
  <div class="page-home">
    <!-- Hero Section -->
    <section class="hero animate-in">
      <div class="hero-content">
        <div class="hero-badge">
          <span class="badge-icon">✨</span>
          <span>Aprende con diversión</span>
        </div>
        
        <h1 class="hero-title display-font">
          Desarrollo con
          <span class="title-highlight">Inteligencia Artificial</span>
        </h1>
        
        <p class="hero-description">
          Explora los conceptos fundamentales que están transformando 
          la forma en que construimos software. Con gatitos.
        </p>
        
        <div class="hero-actions">
          <NuxtLink to="/llms" class="btn-primary">
            <span>Comenzar el viaje</span>
            <v-icon icon="mdi-arrow-right" size="20" />
          </NuxtLink>
          <NuxtLink to="/prompting" class="btn-secondary">
            <v-icon icon="mdi-book-open-variant" size="18" />
            <span>Ver guía</span>
          </NuxtLink>
        </div>
      </div>
      
      <div class="hero-visual">
        <div class="hero-image-container">
          <img :src="getCatImage(320, 320)" alt="Gatito AI" class="hero-cat" />
          <div class="floating-badge badge-1">🧠</div>
          <div class="floating-badge badge-2">⚡</div>
          <div class="floating-badge badge-3">🎯</div>
        </div>
      </div>
      
      <div class="hero-decoration">
        <div class="deco-circle circle-1" />
        <div class="deco-circle circle-2" />
        <div class="deco-dots" />
      </div>
    </section>

    <!-- Stats Section -->
    <section class="stats-section">
      <div 
        v-for="(stat, index) in stats" 
        :key="stat.label" 
        class="stat-card animate-in"
        :class="`animate-in-delay-${index + 1}`"
        :style="{ '--stat-color': stat.color }"
      >
        <div class="stat-icon">{{ stat.icon || stat.value }}</div>
        <div class="stat-content">
          <span v-if="stat.icon" class="stat-value display-font">{{ stat.value }}</span>
          <span class="stat-label">{{ stat.label }}</span>
        </div>
      </div>
    </section>

    <!-- Concepts Section -->
    <section class="concepts-section">
      <header class="section-header animate-in animate-in-delay-2">
        <div class="header-icon">🧭</div>
        <div class="header-text">
          <h2 class="section-title display-font">Explora los Conceptos</h2>
          <p class="section-subtitle">5 temas fundamentales para dominar la IA</p>
        </div>
      </header>
      
      <div class="concepts-grid">
        <div 
          v-for="(concept, index) in concepts" 
          :key="concept.title"
          class="animate-in"
          :class="`animate-in-delay-${(index % 3) + 2}`"
        >
          <ConceptCard
            :title="concept.title"
            :description="concept.description"
            :icon="concept.icon"
            :to="concept.to"
            :color="concept.color"
            :chips="concept.chips"
            :image-url="concept.image"
          />
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.page-home {
  max-width: 1200px;
  margin: 0 auto;
}

/* Hero */
.hero {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  align-items: center;
  padding: 32px 0 64px;
  position: relative;
  min-height: 480px;
}

.hero-content {
  position: relative;
  z-index: 2;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: var(--coral-light);
  border: var(--border-thick);
  border-radius: 100px;
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 24px;
  box-shadow: var(--shadow-brutal);
}

.badge-icon {
  font-size: 16px;
}

.hero-title {
  font-size: clamp(36px, 5vw, 56px);
  font-weight: 800;
  line-height: 1.1;
  margin-bottom: 20px;
  color: var(--ink);
}

.title-highlight {
  display: block;
  background: linear-gradient(135deg, var(--coral) 0%, var(--lavender) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-description {
  font-size: 18px;
  line-height: 1.7;
  color: var(--ink);
  opacity: 0.7;
  max-width: 480px;
  margin-bottom: 32px;
}

.hero-actions {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 16px 28px;
  background: var(--coral);
  color: white;
  border: var(--border-thick);
  border-radius: 14px;
  font-weight: 700;
  font-size: 15px;
  text-decoration: none;
  box-shadow: var(--shadow-brutal);
  transition: all 0.2s ease;
}

.btn-primary:hover {
  transform: translate(-2px, -2px);
  box-shadow: var(--shadow-brutal-lg);
}

.btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 16px 24px;
  background: white;
  color: var(--ink);
  border: var(--border-thick);
  border-radius: 14px;
  font-weight: 600;
  font-size: 15px;
  text-decoration: none;
  transition: all 0.2s ease;
}

.btn-secondary:hover {
  background: var(--cream);
  transform: translateY(-2px);
}

/* Hero Visual */
.hero-visual {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: center;
}

.hero-image-container {
  position: relative;
  width: 320px;
  height: 320px;
}

.hero-cat {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border: var(--border-thick);
  border-radius: 32px;
  box-shadow: var(--shadow-brutal-lg);
  background: var(--mustard-light);
}

.floating-badge {
  position: absolute;
  width: 48px;
  height: 48px;
  background: white;
  border: var(--border-thick);
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  box-shadow: var(--shadow-brutal);
  animation: float 3s ease-in-out infinite;
}

.badge-1 {
  top: -16px;
  left: -16px;
  animation-delay: 0s;
}

.badge-2 {
  top: 50%;
  right: -24px;
  animation-delay: 0.5s;
}

.badge-3 {
  bottom: -12px;
  left: 30%;
  animation-delay: 1s;
}

/* Hero Decoration */
.hero-decoration {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1;
}

.deco-circle {
  position: absolute;
  border-radius: 50%;
  border: var(--border-thin);
  opacity: 0.15;
}

.circle-1 {
  width: 400px;
  height: 400px;
  top: -100px;
  right: -100px;
}

.circle-2 {
  width: 200px;
  height: 200px;
  bottom: 0;
  left: -50px;
  background: var(--turquoise-light);
}

.deco-dots {
  position: absolute;
  bottom: 20px;
  left: 50%;
  width: 120px;
  height: 40px;
  background-image: radial-gradient(var(--ink) 2px, transparent 2px);
  background-size: 12px 12px;
  opacity: 0.1;
}

/* Stats */
.stats-section {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 64px;
}

.stat-card {
  background: white;
  border: var(--border-thick);
  border-radius: 18px;
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  transition: all 0.2s ease;
}

.stat-card:hover {
  transform: translateY(-4px) rotate(1deg);
  box-shadow: var(--shadow-brutal);
}

.stat-icon {
  width: 56px;
  height: 56px;
  background: var(--stat-color);
  border: var(--border-thick);
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  box-shadow: 3px 3px 0 var(--ink);
  flex-shrink: 0;
}

.stat-content {
  display: flex;
  flex-direction: column;
}

.stat-value {
  font-size: 32px;
  font-weight: 800;
  line-height: 1;
  color: var(--ink);
}

.stat-label {
  font-size: 14px;
  font-weight: 500;
  color: var(--ink);
  opacity: 0.6;
  margin-top: 4px;
}

/* Concepts Section */
.concepts-section {
  margin-bottom: 64px;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 32px;
}

.header-icon {
  width: 52px;
  height: 52px;
  background: var(--lavender-light);
  border: var(--border-thick);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  box-shadow: var(--shadow-brutal);
}

.section-title {
  font-size: 28px;
  font-weight: 700;
  color: var(--ink);
  margin: 0;
}

.section-subtitle {
  font-size: 14px;
  color: var(--ink);
  opacity: 0.6;
  margin: 4px 0 0 0;
}

.concepts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 24px;
}

/* Responsive */
@media (max-width: 900px) {
  .hero {
    grid-template-columns: 1fr;
    text-align: center;
    padding: 24px 0 48px;
  }
  
  .hero-content {
    order: 2;
  }
  
  .hero-visual {
    order: 1;
  }
  
  .hero-description {
    margin-left: auto;
    margin-right: auto;
  }
  
  .hero-actions {
    justify-content: center;
  }
  
  .hero-image-container {
    width: 260px;
    height: 260px;
  }
  
  .stats-section {
    grid-template-columns: 1fr;
  }
  
  .concepts-grid {
    grid-template-columns: 1fr;
  }
}
</style>
