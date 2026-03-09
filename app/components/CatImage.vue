<template>
  <v-img
    :src="imageUrl"
    :width="width"
    :height="height"
    :alt="alt"
    cover
    class="rounded-lg"
  >
    <template v-slot:placeholder>
      <div class="d-flex align-center justify-center fill-height">
        <v-progress-circular indeterminate color="primary" />
      </div>
    </template>
    <template v-slot:error>
      <div class="d-flex align-center justify-center fill-height bg-grey-lighten-3">
        <v-icon size="48" color="grey">mdi-cat</v-icon>
      </div>
    </template>
  </v-img>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  width: {
    type: [Number, String],
    default: 300
  },
  height: {
    type: [Number, String],
    default: 200
  },
  seed: {
    type: [Number, String],
    default: 1
  },
  alt: {
    type: String,
    default: 'Imagen de gatito'
  }
})

const imageUrl = computed(() => {
  // Usando CATAAS (Cat as a Service) - más confiable que Placekitten
  return `https://cataas.com/cat?width=${props.width}&height=${props.height}&t=${props.seed}`
})
</script>
