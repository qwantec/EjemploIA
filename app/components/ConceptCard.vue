<script setup lang="ts">
interface Props {
  title: string
  description: string
  icon?: string
  to?: string
  imageUrl?: string
  chips?: string[]
  color?: string
}

const props = withDefaults(defineProps<Props>(), {
  icon: 'mdi-lightbulb',
  color: 'coral',
})

const { baseUrl } = useCatImages()

const catImage = computed(() => props.imageUrl || `${baseUrl}?width=400&height=200&id=${encodeURIComponent(props.title)}`)

const colorMap: Record<string, string> = {
  purple: 'var(--lavender)',
  teal: 'var(--turquoise)',
  orange: 'var(--mustard)',
  blue: 'var(--turquoise)',
  green: 'var(--mint)',
  coral: 'var(--coral)',
  primary: 'var(--coral)',
}

const bgColorMap: Record<string, string> = {
  purple: 'var(--lavender-light)',
  teal: 'var(--turquoise-light)',
  orange: 'var(--mustard-light)',
  blue: 'var(--turquoise-light)',
  green: 'var(--mint-light)',
  coral: 'var(--coral-light)',
  primary: 'var(--coral-light)',
}

const accentColor = computed(() => colorMap[props.color] || 'var(--coral)')
const bgColor = computed(() => bgColorMap[props.color] || 'var(--coral-light)')
</script>

<template>
  <NuxtLink :to="to" class="concept-card-link">
    <article class="concept-card" :style="{ '--card-accent': accentColor, '--card-bg': bgColor }">
      <!-- Image Section -->
      <div class="card-image-wrapper">
        <img :src="catImage" :alt="title" class="card-image" loading="lazy" />
        <div class="image-overlay" />
        <div class="card-number">{{ title.charAt(0) }}</div>
      </div>
      
      <!-- Content Section -->
      <div class="card-content">
        <div class="card-header">
          <div class="card-icon">
            <v-icon :icon="icon" size="20" />
          </div>
          <h3 class="card-title display-font">{{ title }}</h3>
        </div>
        
        <p class="card-description">{{ description }}</p>
        
        <div v-if="chips?.length" class="card-chips">
          <span v-for="chip in chips" :key="chip" class="chip">
            {{ chip }}
          </span>
        </div>
      </div>
      
      <!-- Footer -->
      <div class="card-footer">
        <span class="explore-text">Explorar</span>
        <div class="arrow-icon">
          <v-icon icon="mdi-arrow-right" size="18" />
        </div>
      </div>
    </article>
  </NuxtLink>
</template>

<style scoped>
.concept-card-link {
  display: block;
  text-decoration: none;
  color: inherit;
}

.concept-card {
  background: white;
  border: var(--border-thick);
  border-radius: 20px;
  overflow: hidden;
  position: relative;
  transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
  cursor: pointer;
}

.concept-card:hover {
  transform: translateY(-6px) rotate(-1deg);
  box-shadow: var(--shadow-brutal-lg);
}

.concept-card:hover .card-image {
  transform: scale(1.08);
}

.concept-card:hover .arrow-icon {
  transform: translateX(4px);
  background: var(--card-accent);
  color: white;
}

/* Image Section */
.card-image-wrapper {
  position: relative;
  height: 160px;
  overflow: hidden;
  background: var(--card-bg);
}

.card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.image-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.1) 100%);
  pointer-events: none;
}

.card-number {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 36px;
  height: 36px;
  background: white;
  border: var(--border-thick);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: 16px;
  box-shadow: var(--shadow-brutal);
}

/* Content */
.card-content {
  padding: 20px;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.card-icon {
  width: 40px;
  height: 40px;
  background: var(--card-accent);
  border: var(--border-thick);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  box-shadow: 3px 3px 0 var(--ink);
  flex-shrink: 0;
}

.card-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--ink);
  margin: 0;
}

.card-description {
  font-size: 14px;
  line-height: 1.6;
  color: var(--ink);
  opacity: 0.7;
  margin: 0 0 16px 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.chip {
  padding: 4px 10px;
  background: var(--card-bg);
  border: 1.5px solid var(--card-accent);
  border-radius: 100px;
  font-size: 11px;
  font-weight: 600;
  color: var(--ink);
}

/* Footer */
.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 20px;
  border-top: var(--border-thin);
  background: var(--cream);
}

.explore-text {
  font-size: 13px;
  font-weight: 600;
  color: var(--ink);
}

.arrow-icon {
  width: 32px;
  height: 32px;
  border: var(--border-thick);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: white;
  transition: all 0.2s ease;
}
</style>
