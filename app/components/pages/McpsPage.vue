<template>
  <div>
    <!-- Header - BRUTAL -->
    <div class="brutal-hero bg-brutal-purple pa-6 pa-md-8 mb-8">
      <v-row align="center">
        <v-col cols="12" md="8">
          <div class="brutal-sticker bg-brutal-yellow">PROTOCOLO</div>
          <h1 class="font-display text-h2 text-md-h1 mb-4 mt-4" style="color: var(--brutal-white);">
            MODEL CONTEXT<br>PROTOCOL
          </h1>
          <p class="text-h6 font-weight-medium" style="max-width: 600px; color: var(--brutal-white);">
            El estándar abierto para conectar modelos de IA con <strong>herramientas, datos y servicios</strong> 
            externos de forma segura y consistente.
          </p>
        </v-col>
        <v-col cols="12" md="4" class="text-center">
          <div class="brutal-img brutal-radius brutal-tilt-right" style="display: inline-block;">
            <v-img 
              src="https://cataas.com/cat?width=300&height=300&t=mcp-hero"
              width="240"
              height="240"
              cover
            />
          </div>
        </v-col>
      </v-row>
    </div>

    <!-- Analogía USB -->
    <div class="brutal-card bg-brutal-yellow pa-6 mb-8 text-center">
      <h2 class="font-display text-h3 mb-4">MCP ES COMO USB PARA LA IA</h2>
      <p class="text-h6 mb-6">Un estándar universal de conexión. Implementa una vez, funciona con todo.</p>
      <div class="d-flex flex-wrap justify-center gap-4">
        <div v-for="item in usbAnalogy" :key="item.label" class="brutal-card bg-brutal-white pa-4 text-center">
          <v-icon :icon="item.icon" size="40" class="mb-2" />
          <div class="font-display">{{ item.label }}</div>
        </div>
      </div>
    </div>

    <!-- Qué es + Beneficios -->
    <v-row class="mb-8">
      <v-col cols="12" md="6">
        <div class="brutal-card bg-brutal-cyan pa-6 h-100">
          <div class="d-flex align-center mb-4">
            <div class="brutal-chip bg-brutal-black pa-2 mr-3">
              <v-icon icon="mdi-help-circle" color="white" />
            </div>
            <h2 class="font-display text-h5">¿QUÉ ES MCP?</h2>
          </div>
          <p class="text-body-1 mb-4">
            <strong>Model Context Protocol</strong> es un protocolo de Anthropic 
            para estandarizar cómo los modelos interactúan con herramientas externas.
          </p>
          <p class="text-body-1">
            Antes de MCP, cada integración requería código personalizado.
            Ahora, una herramienta funciona con cualquier cliente compatible.
          </p>
        </div>
      </v-col>
      <v-col cols="12" md="6">
        <div class="brutal-card bg-brutal-pink pa-6 h-100">
          <div class="d-flex align-center mb-4">
            <div class="brutal-chip bg-brutal-black pa-2 mr-3">
              <v-icon icon="mdi-check-decagram" color="white" />
            </div>
            <h2 class="font-display text-h5">BENEFICIOS</h2>
          </div>
          <div class="d-flex flex-column gap-2">
            <div v-for="benefit in benefits" :key="benefit.title" class="brutal-card bg-brutal-white pa-3 d-flex align-center">
              <v-icon :icon="benefit.icon" class="mr-3" />
              <div>
                <div class="font-weight-bold">{{ benefit.title }}</div>
                <div class="text-caption">{{ benefit.description }}</div>
              </div>
            </div>
          </div>
        </div>
      </v-col>
    </v-row>

    <!-- Arquitectura -->
    <div class="brutal-card bg-brutal-black pa-6 mb-8">
      <h2 class="font-display text-h4 mb-6" style="color: var(--brutal-yellow);">ARQUITECTURA MCP</h2>
      <v-row align="center" justify="center">
        <v-col v-for="(component, index) in architecture" :key="component.name" cols="12" sm="4">
          <div class="brutal-card pa-5 text-center h-100" :class="archColors[index]">
            <v-icon :icon="component.icon" size="48" class="mb-3" />
            <div class="font-display text-h5 mb-2">{{ component.name }}</div>
            <div class="text-body-2 mb-3">{{ component.description }}</div>
            <div class="d-flex flex-wrap justify-center gap-1">
              <span 
                v-for="example in component.examples" 
                :key="example" 
                class="brutal-chip bg-brutal-white pa-1 px-2 text-caption"
              >
                {{ example }}
              </span>
            </div>
          </div>
        </v-col>
      </v-row>
      <div class="text-center mt-4">
        <span class="brutal-chip bg-brutal-yellow pa-2">
          <v-icon icon="mdi-arrow-left-right" class="mr-2" />
          JSON-RPC BIDIRECCIONAL
        </span>
      </div>
    </div>

    <!-- Tipos de Recursos -->
    <v-row class="mb-8">
      <v-col cols="12" md="8">
        <div class="brutal-card bg-brutal-lime pa-6 h-100">
          <h2 class="font-display text-h4 mb-6">TIPOS DE RECURSOS</h2>
          <div class="brutal-panels">
            <v-expansion-panels variant="accordion">
              <v-expansion-panel v-for="resource in resourceTypes" :key="resource.type">
                <v-expansion-panel-title class="font-display">
                  <v-icon :color="resource.color" class="mr-3">{{ resource.icon }}</v-icon>
                  {{ resource.type }}
                </v-expansion-panel-title>
                <v-expansion-panel-text>
                  <p class="mb-3">{{ resource.description }}</p>
                  <pre class="brutal-card bg-brutal-black pa-3" style="color: var(--brutal-lime); overflow-x: auto; font-size: 11px;">{{ resource.example }}</pre>
                </v-expansion-panel-text>
              </v-expansion-panel>
            </v-expansion-panels>
          </div>
        </div>
      </v-col>
      <v-col cols="12" md="4">
        <div class="brutal-card bg-brutal-orange pa-4 text-center h-100 d-flex flex-column justify-center">
          <div class="brutal-img brutal-radius mx-auto mb-4">
            <v-img 
              src="https://cataas.com/cat?width=300&height=300&t=mcp-connect"
              width="200"
              height="200"
              cover
            />
          </div>
          <p class="font-display text-body-1">
            "MCP: porque hasta los gatitos necesitan estándares de conexión"
          </p>
        </div>
      </v-col>
    </v-row>

    <!-- Servidores populares -->
    <div class="brutal-card bg-brutal-white pa-6 mb-8">
      <h2 class="font-display text-h4 mb-6">
        <span class="brutal-section-header">SERVIDORES POPULARES</span>
      </h2>
      <v-row>
        <v-col v-for="(server, index) in popularServers" :key="server.name" cols="12" sm="6" md="4">
          <div 
            class="brutal-card pa-4 h-100"
            :class="[serverColors[index % serverColors.length], index % 2 === 0 ? 'brutal-tilt-left' : 'brutal-tilt-right']"
          >
            <div class="d-flex align-center mb-2">
              <div class="brutal-chip bg-brutal-black pa-2 mr-3">
                <v-icon :icon="server.icon" color="white" />
              </div>
              <div class="font-display text-h6">{{ server.name }}</div>
            </div>
            <p class="text-body-2 mb-2">{{ server.description }}</p>
            <span class="brutal-chip bg-brutal-white pa-1 px-2 text-caption">
              {{ server.category }}
            </span>
          </div>
        </v-col>
      </v-row>
    </div>

    <!-- Getting Started -->
    <div class="brutal-card bg-brutal-cyan pa-6 mb-8">
      <h2 class="font-display text-h4 mb-6">CÓMO EMPEZAR</h2>
      <v-row>
        <v-col v-for="(step, index) in gettingStarted" :key="step.title" cols="12" md="3">
          <div class="brutal-card bg-brutal-white pa-4 h-100">
            <div class="brutal-chip bg-brutal-black pa-2 mb-3" style="color: var(--brutal-yellow);">
              <span class="font-display">{{ index + 1 }}</span>
            </div>
            <div class="font-display text-h6 mb-2">{{ step.title }}</div>
            <div class="text-body-2">{{ step.description }}</div>
          </div>
        </v-col>
      </v-row>
    </div>

    <!-- Navigation -->
    <div class="d-flex justify-space-between">
      <v-btn to="/skills" class="brutal-btn bg-brutal-lime" size="large">
        <v-icon start>mdi-arrow-left</v-icon>
        SKILLS
      </v-btn>
      <v-btn to="/" class="brutal-btn bg-brutal-yellow" size="large">
        <v-icon start>mdi-home</v-icon>
        INICIO
      </v-btn>
    </div>
  </div>
</template>

<script setup>
const usbAnalogy = [
  { icon: 'mdi-monitor', label: 'HOST' },
  { icon: 'mdi-connection', label: 'MCP' },
  { icon: 'mdi-server', label: 'SERVER' }
]

const benefits = [
  { title: 'Interoperabilidad', icon: 'mdi-swap-horizontal', description: 'Un servidor funciona con cualquier cliente' },
  { title: 'Seguridad', icon: 'mdi-shield-check', description: 'Permisos granulares y aislamiento' },
  { title: 'Simplicidad', icon: 'mdi-puzzle-check', description: 'Protocolo JSON-RPC sencillo' },
  { title: 'Escalabilidad', icon: 'mdi-arrow-expand-all', description: 'Múltiples servidores simultáneos' }
]

const architecture = [
  { name: 'HOST', icon: 'mdi-monitor', description: 'App que ejecuta el LLM', examples: ['Claude Desktop', 'VS Code'] },
  { name: 'PROTOCOLO', icon: 'mdi-connection', description: 'JSON-RPC stdio/HTTP', examples: ['Tools', 'Resources', 'Prompts'] },
  { name: 'SERVER', icon: 'mdi-server', description: 'Expone herramientas', examples: ['Filesystem', 'GitHub', 'DB'] }
]

const archColors = ['bg-brutal-cyan', 'bg-brutal-yellow', 'bg-brutal-lime']

const resourceTypes = [
  { type: 'Tools', icon: 'mdi-tools', color: 'green', description: 'Funciones que el modelo puede invocar.', example: `{ "name": "read_file", "inputSchema": { "path": "string" } }` },
  { type: 'Resources', icon: 'mdi-database', color: 'blue', description: 'Datos que el modelo puede leer.', example: `{ "uri": "file:///src/main.ts", "mimeType": "text/typescript" }` },
  { type: 'Prompts', icon: 'mdi-text-box', color: 'purple', description: 'Plantillas de prompts reutilizables.', example: `{ "name": "code_review", "arguments": [{ "name": "code" }] }` }
]

const popularServers = [
  { name: 'Filesystem', icon: 'mdi-folder', description: 'Acceso al sistema de archivos', category: 'Archivos' },
  { name: 'GitHub', icon: 'mdi-github', description: 'Repos, issues, PRs', category: 'DevOps' },
  { name: 'PostgreSQL', icon: 'mdi-database', description: 'Consultas SQL', category: 'Datos' },
  { name: 'Brave Search', icon: 'mdi-magnify', description: 'Búsqueda web privada', category: 'Búsqueda' },
  { name: 'Slack', icon: 'mdi-slack', description: 'Mensajes y canales', category: 'Comunicación' },
  { name: 'Memory', icon: 'mdi-brain', description: 'Conocimiento persistente', category: 'Memoria' }
]

const serverColors = ['bg-brutal-orange', 'bg-brutal-cyan', 'bg-brutal-pink', 'bg-brutal-yellow', 'bg-brutal-purple', 'bg-brutal-lime']

const gettingStarted = [
  { title: 'CLIENTE', description: 'Instala Claude Desktop, VS Code + Copilot, o Continue.dev' },
  { title: 'CONFIGURAR', description: 'Edita el archivo JSON de mcpServers' },
  { title: 'INSTALAR', description: 'Ejecuta npx o uvx para el servidor MCP' },
  { title: 'USAR', description: 'Las herramientas aparecen automáticamente' }
]
</script>

<style scoped>
.h-100 { height: 100%; }
.gap-1 { gap: 4px; }
.gap-2 { gap: 8px; }
.gap-4 { gap: 16px; }
pre { margin: 0; white-space: pre-wrap; word-wrap: break-word; }
</style>
