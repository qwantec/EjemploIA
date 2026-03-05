# Minuta - Desarrollo con IA

## Conceptos Básicos

### 1. LLM (Large Language Model)
Ejemplos: ChatGPT 5.2, Claude Opus 4.6, Gemini 3 Pro, etc.

### 2. Entornos de Uso de LLMs
- **Chat web:** Para hacer preguntas, pedir código. Limitación: todo queda en el chat, hay que copiar/pegar manualmente.
- **Autocompletado:** Asistencia en tiempo real mientras se escribe código.
- **Agentes:** Entorno con acceso directo al código y herramientas. Aquí se saca el mayor provecho.

### 3. Herramientas de Desarrollo con IA
Existen dos categorías principales:

| Categoría | Herramientas | Características |
|-----------|--------------|-----------------|
| **Integradas en IDE** | GitHub Copilot, Cursor, Kiro | Se integran como extensiones. Autocompletado, sugerencias inline, chat integrado. |
| **Agentes autónomos** | Claude Code, Codex CLI, Gemini CLI | Operan con mayor autonomía. Pueden ejecutar comandos, editar múltiples archivos, usar herramientas externas. |

### 4. Ventana de Contexto
Importancia de limpiar la ventana de contexto para mantener respuestas relevantes.

### 5. Adjuntar Contexto
Uso de archivos como `AGENTS.md` / `CLAUDE.md` para dar contexto al modelo.

### 6. Tokens
Unidad de medida del texto procesado por el modelo.

### 7. Modo Plan/Agente
Diferentes modos de interacción con el asistente de IA.

---

## Historial de Prompts

| # | Prompt | Notas |
|---|--------|-------|
| 1 | Genera un dashboard donde se muestre de forma clara los temas más relevantes del desarrollo con IA. Conceptos como LLM, Agentes, ventanas de contexto, skills, mcps, etc. Usa imágenes de gatitos y debe tener varias secciones para navegar | Creación inicial |
| 2 | Los titulos no se ven bien debajo de las fotos. el titulo debe ser de fondo blanco | Ajuste visual |
| 3 | Quiero que cada foto de gatito sea diferente | Variación de imágenes |
| 4 | Cada page debe contener unicamente un componente. Ese componente debe tener toda la lógica que actualmente está en pages. Desde ahí puede llamar a otros componentes hijos | Refactorización de arquitectura |
| 5 | Eres un diseñador experto en interfaces de usuario. Revisa el proyecto y mejora la UI | Mejora de UI |
| 6 | /frontend-design mejora la interfaz del sitio | Uso del skill `frontend-design` (`npx skills add https://github.com/anthropics/skills --skill frontend-design`) |
| N | actualiza copilot-instructions para que mantenga el contexto general del proyecto | Documentación |