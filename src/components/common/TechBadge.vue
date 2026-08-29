<template>
  <span
    class="tech-badge"
    :style="{
      backgroundColor: bgComputed,
      borderColor: borderComputed,
      color: color,
    }"
  >
    <component :is="icon" v-if="icon" class="badge-icon" />
    <span class="badge-label">{{ label }}</span>
  </span>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  label: {
    type: String,
    required: true,
  },
  color: {
    type: String,
    default: 'var(--primary)',
  },
  icon: {
    type: [Object, Function],
    default: null,
  },
});

const bgComputed = computed(() => {
  if (props.color.startsWith('var(')) {
    return `color-mix(in srgb, ${props.color} 15%, transparent)`;
  }
  return props.color.includes('#') ? `${props.color}22` : props.color;
});

const borderComputed = computed(() => {
  if (props.color.startsWith('var(')) {
    return `color-mix(in srgb, ${props.color} 45%, transparent)`;
  }
  return props.color.includes('#') ? `${props.color}66` : props.color;
});
</script>

<style scoped>
.tech-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 9px;
  border-radius: 6px;
  border-width: 1px;
  border-style: solid;
  font-size: 11px;
  font-weight: 600;
  line-height: 1.2;
  white-space: nowrap;
  letter-spacing: 0.3px;
  transition: all 0.2s ease;
}

.badge-icon {
  width: 12px;
  height: 12px;
  flex-shrink: 0;
}
</style>
