<template>
  <v-app>
    <!-- Navigation Drawer (Sidebar) - BRUTAL STYLE -->
    <v-navigation-drawer 
      v-model="drawer" 
      :rail="rail" 
      permanent 
      @click="rail = false"
      class="brutal-drawer"
    >
      <!-- Logo Section -->
      <div class="pa-4">
        <div 
          class="brutal-card d-flex align-center pa-3"
          :class="{ 'justify-center': rail }"
        >
          <div class="brutal-img brutal-radius" style="width: 48px; height: 48px; flex-shrink: 0;">
            <v-img 
              src="https://cataas.com/cat?width=96&height=96&t=logo"
              width="48"
              height="48"
              cover
            />
          </div>
          <div v-if="!rail" class="ml-3">
            <div class="font-display text-body-1" style="line-height: 1.2;">AI DASH</div>
            <div class="text-caption font-weight-bold" style="opacity: 0.7;">+ GATITOS</div>
          </div>
        </div>
      </div>

      <!-- Toggle Button -->
      <div class="px-4 mb-2">
        <v-btn
          :icon="rail ? 'mdi-chevron-right' : 'mdi-chevron-left'"
          variant="flat"
          size="small"
          class="brutal-btn bg-brutal-pink"
          block
          @click.stop="rail = !rail"
        />
      </div>

      <v-divider class="brutal-border mx-4 my-3" />

      <!-- Navigation Items -->
      <v-list class="px-2" nav>
        <v-list-item
          v-for="(item, index) in menuItems"
          :key="item.title"
          :to="item.to"
          :class="[
            'mb-2',
            !rail ? getColorClass(index) : ''
          ]"
          rounded="lg"
        >
          <template v-slot:prepend>
            <v-icon :icon="item.icon" />
          </template>
          <v-list-item-title class="font-weight-bold">
            {{ item.title }}
          </v-list-item-title>
        </v-list-item>
      </v-list>

      <!-- Footer Sticker -->
      <template v-slot:append>
        <div v-if="!rail" class="pa-4">
          <div class="brutal-sticker bg-brutal-lime">
            HECHO CON ♥
          </div>
        </div>
      </template>
    </v-navigation-drawer>

    <!-- App Bar para móvil -->
    <v-app-bar class="brutal-appbar d-md-none" flat>
      <v-app-bar-nav-icon @click="drawer = !drawer" />
      <v-app-bar-title class="font-display">AI DASHBOARD</v-app-bar-title>
      <template v-slot:append>
        <div class="brutal-img mr-2" style="width: 36px; height: 36px; border-radius: 50%;">
          <v-img 
            src="https://cataas.com/cat?width=72&height=72&t=nav"
            width="36"
            height="36"
            cover
          />
        </div>
      </template>
    </v-app-bar>

    <v-main>
      <v-container fluid class="pa-4 pa-md-8">
        <slot />
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref } from 'vue'

const drawer = ref(true)
const rail = ref(false)

const menuItems = [
  { title: 'Inicio', icon: 'mdi-home', to: '/' },
  { title: 'LLMs', icon: 'mdi-brain', to: '/llm' },
  { title: 'Agentes', icon: 'mdi-robot', to: '/agentes' },
  { title: 'Contexto', icon: 'mdi-text-box-outline', to: '/contexto' },
  { title: 'Skills', icon: 'mdi-puzzle', to: '/skills' },
  { title: 'MCPs', icon: 'mdi-connection', to: '/mcps' },
]

const colorClasses = [
  '',
  'bg-brutal-pink',
  'bg-brutal-cyan', 
  'bg-brutal-orange',
  'bg-brutal-lime',
  'bg-brutal-purple'
]

const getColorClass = (index) => {
  return index === 0 ? '' : colorClasses[index] || ''
}
</script>

<style scoped>
.brutal-drawer :deep(.v-navigation-drawer__content) {
  display: flex;
  flex-direction: column;
}

.brutal-drawer .v-list-item {
  border: 2px solid transparent;
  transition: all 0.15s ease;
}

.brutal-drawer .v-list-item:hover {
  border-color: var(--brutal-black);
  transform: translate(-2px, -2px);
  box-shadow: 4px 4px 0px var(--brutal-black);
}

.brutal-drawer .v-list-item--active {
  border-color: var(--brutal-black) !important;
  box-shadow: 4px 4px 0px var(--brutal-black) !important;
  background: var(--brutal-white) !important;
}
</style>
