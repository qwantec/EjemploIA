<script setup lang="ts">
const drawer = ref(true)
const rail = ref(false)

const navItems = [
  { title: 'Inicio', icon: 'mdi-home-variant', to: '/', accent: 'var(--coral)' },
  { title: 'LLMs', icon: 'mdi-brain', to: '/llms', accent: 'var(--lavender)' },
  { title: 'Agentes', icon: 'mdi-robot-happy', to: '/agentes', accent: 'var(--turquoise)' },
  { title: 'Contexto', icon: 'mdi-text-box-multiple', to: '/contexto', accent: 'var(--mustard)' },
  { title: 'Prompting', icon: 'mdi-chat-processing', to: '/prompting', accent: 'var(--coral)' },
  { title: 'RAG', icon: 'mdi-database-search', to: '/rag', accent: 'var(--mint)' },
]

const route = useRoute()
</script>

<template>
  <v-app class="app-wrapper">
    <!-- Header -->
    <header class="app-header">
      <client-only>
        <div class="header-content">
          <button class="menu-toggle" @click="rail = !rail">
            <v-icon :icon="rail ? 'mdi-menu' : 'mdi-menu-open'" size="24" />
          </button>
          
          <div class="logo-wrapper">
            <div class="logo-icon">
              <span class="cat-emoji">🐱</span>
            </div>
            <div class="logo-text">
              <span class="logo-title display-font">AI Gatitos</span>
              <span class="logo-subtitle">Aprende jugando</span>
            </div>
          </div>
          
          <div class="header-spacer" />
          
          <div class="header-badge">
            <span class="badge-dot" />
            <span class="badge-text">Dev Mode</span>
          </div>
        </div>
      </client-only>
    </header>

    <!-- Sidebar -->
    <aside class="app-sidebar" :class="{ 'is-collapsed': rail }">
      <nav class="sidebar-nav">
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="nav-link"
          :class="{ 'is-active': route.path === item.to }"
          :style="{ '--accent': item.accent }"
        >
          <div class="nav-icon">
            <v-icon :icon="item.icon" size="22" />
          </div>
          <span v-if="!rail" class="nav-label">{{ item.title }}</span>
          <div v-if="route.path === item.to && !rail" class="nav-indicator" />
        </NuxtLink>
      </nav>
      
      <div class="sidebar-footer" v-if="!rail">
        <a href="https://github.com" target="_blank" class="footer-link">
          <v-icon icon="mdi-github" size="18" />
          <span>GitHub</span>
        </a>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="app-main" :class="{ 'sidebar-collapsed': rail }">
      <div class="main-inner">
        <slot />
      </div>
    </main>
  </v-app>
</template>

<style scoped>
.app-wrapper {
  background: var(--cream) !important;
  min-height: 100vh;
}

/* Header */
.app-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 72px;
  background: var(--cream);
  border-bottom: var(--border-thick);
  z-index: 100;
  display: flex;
  align-items: center;
}

.header-content {
  display: flex;
  align-items: center;
  width: 100%;
  padding: 0 24px;
  gap: 16px;
}

.menu-toggle {
  width: 44px;
  height: 44px;
  border: var(--border-thick);
  border-radius: 12px;
  background: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.menu-toggle:hover {
  background: var(--coral);
  color: white;
  transform: rotate(-5deg);
  box-shadow: var(--shadow-brutal);
}

.logo-wrapper {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-icon {
  width: 48px;
  height: 48px;
  background: var(--mustard);
  border: var(--border-thick);
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-brutal);
  animation: wiggle 3s ease-in-out infinite;
}

.cat-emoji {
  font-size: 24px;
}

.logo-text {
  display: flex;
  flex-direction: column;
}

.logo-title {
  font-size: 20px;
  font-weight: 800;
  color: var(--ink);
  line-height: 1.2;
}

.logo-subtitle {
  font-size: 12px;
  color: var(--ink);
  opacity: 0.6;
}

.header-spacer {
  flex: 1;
}

.header-badge {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: var(--turquoise-light);
  border: var(--border-thin);
  border-radius: 100px;
}

.badge-dot {
  width: 8px;
  height: 8px;
  background: var(--turquoise);
  border-radius: 50%;
  animation: float 2s ease-in-out infinite;
}

.badge-text {
  font-size: 13px;
  font-weight: 600;
}

/* Sidebar */
.app-sidebar {
  position: fixed;
  top: 72px;
  left: 0;
  bottom: 0;
  width: 240px;
  background: white;
  border-right: var(--border-thick);
  display: flex;
  flex-direction: column;
  padding: 20px 12px;
  z-index: 90;
  transition: width 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.app-sidebar.is-collapsed {
  width: 72px;
  padding: 20px 8px;
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 12px;
  font-weight: 500;
  font-size: 14px;
  color: var(--ink);
  position: relative;
  transition: all 0.2s ease;
  text-decoration: none;
}

.nav-link:hover {
  background: var(--cream);
}

.nav-link.is-active {
  background: var(--accent);
  color: white;
  box-shadow: var(--shadow-brutal);
  border: var(--border-thick);
}

.is-collapsed .nav-link {
  justify-content: center;
  padding: 14px;
}

.nav-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.nav-label {
  white-space: nowrap;
}

.nav-indicator {
  position: absolute;
  right: -4px;
  width: 8px;
  height: 8px;
  background: white;
  border: 2px solid var(--ink);
  border-radius: 50%;
}

.sidebar-footer {
  padding-top: 16px;
  border-top: var(--border-thin);
  margin-top: auto;
}

.footer-link {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  font-size: 13px;
  font-weight: 500;
  color: var(--ink);
  opacity: 0.7;
  border-radius: 10px;
  transition: all 0.2s ease;
  text-decoration: none;
}

.footer-link:hover {
  opacity: 1;
  background: var(--cream);
}

/* Main Content */
.app-main {
  margin-left: 240px;
  margin-top: 72px;
  min-height: calc(100vh - 72px);
  transition: margin-left 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.app-main.sidebar-collapsed {
  margin-left: 72px;
}

.main-inner {
  padding: 32px;
  max-width: 1400px;
  margin: 0 auto;
}

/* Responsive */
@media (max-width: 768px) {
  .app-sidebar {
    transform: translateX(-100%);
  }
  
  .app-main {
    margin-left: 0;
  }
  
  .logo-text {
    display: none;
  }
}
</style>
