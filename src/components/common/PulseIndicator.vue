<template>
  <span
    class="pulse-wrapper"
    :style="{
      width: `${size * 2.5}px`,
      height: `${size * 2.5}px`,
    }"
  >
    <span
      class="pulse-ring"
      :style="{
        borderColor: color,
        backgroundColor: `${color}33`,
      }"
    />
    <span
      class="pulse-dot"
      :style="{
        width: `${size}px`,
        height: `${size}px`,
        backgroundColor: color,
        boxShadow: `0 0 ${size}px ${color}`,
      }"
    />
  </span>
</template>

<script setup>
defineProps({
  color: {
    type: String,
    default: 'var(--accent-green)',
  },
  size: {
    type: Number,
    default: 8,
  },
});
</script>

<style scoped>
.pulse-wrapper {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.pulse-dot {
  position: relative;
  border-radius: 50%;
  z-index: 2;
}

.pulse-ring {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  border-radius: 50%;
  animation: pulseAnim 1.8s infinite cubic-bezier(0.2, 0, 0.2, 1);
  z-index: 1;
}

@keyframes pulseAnim {
  0% {
    transform: scale(0.3);
    opacity: 0.8;
  }
  70% {
    transform: scale(1.1);
    opacity: 0;
  }
  100% {
    transform: scale(1.1);
    opacity: 0;
  }
}
</style>
