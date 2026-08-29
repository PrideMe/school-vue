<template>
  <div class="tech-radar-container" :style="{ width: `${size}px`, height: `${size}px` }">
    <svg :width="size" :height="size" :viewBox="`0 0 ${size} ${size}`" class="radar-svg">
      <defs>
        <radialGradient :id="gradientId" cx="50%" cy="50%" r="50%">
          <stop offset="0%" :stop-color="color" stop-opacity="0.5" />
          <stop offset="100%" :stop-color="color" stop-opacity="0.15" />
        </radialGradient>
        <filter :id="glowFilterId" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      <!-- Concentric Grid Webs (Levels 0.25, 0.5, 0.75, 1.0) -->
      <polygon
        v-for="level in [0.25, 0.5, 0.75, 1.0]"
        :key="level"
        :points="getWebPoints(level)"
        fill="none"
        stroke="var(--card-border)"
        stroke-width="1"
        stroke-dasharray="3,3"
      />

      <!-- Axis Spokes -->
      <line
        v-for="(spoke, index) in spokeLines"
        :key="index"
        :x1="center"
        :y1="center"
        :x2="spoke.x"
        :y2="spoke.y"
        stroke="var(--card-border)"
        stroke-width="1"
      />

      <!-- Value Filled Polygon -->
      <polygon
        :points="dataPointsString"
        :fill="`url(#${gradientId})`"
        :stroke="color"
        stroke-width="2.5"
        :filter="`url(#${glowFilterId})`"
      />

      <!-- Point Dots -->
      <g v-for="(pt, idx) in pointCoordinates" :key="`pt-${idx}`">
        <circle :cx="pt.x" :cy="pt.y" r="4.5" :fill="color" />
        <circle :cx="pt.x" :cy="pt.y" r="2" fill="#ffffff" />
      </g>

      <!-- Category Text Labels -->
      <text
        v-for="(label, idx) in labelPositions"
        :key="`lbl-${idx}`"
        :x="label.x"
        :y="label.y"
        :text-anchor="label.anchor"
        fill="var(--text-secondary)"
        font-size="11"
        font-weight="500"
        alignment-baseline="middle"
      >
        {{ label.text }}
      </text>
    </svg>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  categories: {
    type: Array,
    default: () => ['互动频率', '专注度', '抬头率', '回答积极性', '知识掌握'],
  },
  values: {
    type: Array,
    default: () => [0.85, 0.92, 0.88, 0.78, 0.95],
  },
  size: {
    type: Number,
    default: 260,
  },
  color: {
    type: String,
    default: 'var(--primary)',
  },
});

const instanceId = Math.random().toString(36).substring(2, 8);
const gradientId = `radar-grad-${instanceId}`;
const glowFilterId = `radar-glow-${instanceId}`;

const center = computed(() => props.size / 2);
const radius = computed(() => (props.size / 2) - 36);

function getAngle(index, total) {
  return (index * 2 * Math.PI / total) - (Math.PI / 2);
}

function getWebPoints(level) {
  const count = props.categories.length;
  const r = radius.value * level;
  return Array.from({ length: count }, (_, i) => {
    const angle = getAngle(i, count);
    const x = center.value + r * Math.cos(angle);
    const y = center.value + r * Math.sin(angle);
    return `${x},${y}`;
  }).join(' ');
}

const spokeLines = computed(() => {
  const count = props.categories.length;
  return props.categories.map((_, i) => {
    const angle = getAngle(i, count);
    return {
      x: center.value + radius.value * Math.cos(angle),
      y: center.value + radius.value * Math.sin(angle),
    };
  });
});

const pointCoordinates = computed(() => {
  const count = props.categories.length;
  return props.categories.map((_, i) => {
    const val = Math.min(1.0, Math.max(0.0, props.values[i] ?? 0.5));
    const r = radius.value * val;
    const angle = getAngle(i, count);
    return {
      x: center.value + r * Math.cos(angle),
      y: center.value + r * Math.sin(angle),
    };
  });
});

const dataPointsString = computed(() => {
  return pointCoordinates.value.map(pt => `${pt.x},${pt.y}`).join(' ');
});

const labelPositions = computed(() => {
  const count = props.categories.length;
  const labelRadius = radius.value + 18;
  return props.categories.map((text, i) => {
    const angle = getAngle(i, count);
    const x = center.value + labelRadius * Math.cos(angle);
    const y = center.value + labelRadius * Math.sin(angle);
    let anchor = 'middle';
    if (Math.cos(angle) > 0.3) anchor = 'start';
    else if (Math.cos(angle) < -0.3) anchor = 'end';
    return { text, x, y, anchor };
  });
});
</script>

<style scoped>
.tech-radar-container {
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
}

.radar-svg {
  overflow: visible;
}
</style>
