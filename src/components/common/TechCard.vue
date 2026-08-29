<template>
  <div
    class="tech-card"
    :class="{ glow, clickable: clickable || hasClick }"
    :style="{
      padding: padding,
      backgroundColor: bgColor || 'var(--card-bg)',
      borderRadius: typeof borderRadius === 'number' ? `${borderRadius}px` : borderRadius,
      borderColor: borderColor || (glow ? 'var(--primary)' : 'var(--card-border)'),
      borderWidth: glow ? '1.5px' : '1px',
    }"
    @click="handleClick"
  >
    <slot />
  </div>
</template>

<script setup>
import { computed, useAttrs } from 'vue';

const props = defineProps({
  padding: {
    type: String,
    default: '16px',
  },
  borderColor: {
    type: String,
    default: '',
  },
  bgColor: {
    type: String,
    default: '',
  },
  borderRadius: {
    type: [Number, String],
    default: 12,
  },
  glow: {
    type: Boolean,
    default: false,
  },
  clickable: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['click']);
const attrs = useAttrs();
const hasClick = computed(() => !!attrs.onClick);

function handleClick(e) {
  emit('click', e);
}
</script>

<style scoped>
.tech-card {
  border-style: solid;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
}

.tech-card.clickable {
  cursor: pointer;
}

.tech-card.clickable:hover {
  border-color: var(--primary) !important;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 242, 254, 0.18);
}

.tech-card.glow {
  box-shadow: 0 0 16px rgba(0, 242, 254, 0.25);
}
</style>
