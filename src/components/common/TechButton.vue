<template>
  <button
    class="tech-btn"
    :class="[variant, { small, disabled }]"
    :disabled="disabled"
    @click="handleClick"
  >
    <component :is="icon" v-if="icon" class="btn-icon" />
    <span class="btn-label">{{ label }}</span>
    <slot />
  </button>
</template>

<script setup>
defineProps({
  label: {
    type: String,
    default: '',
  },
  icon: {
    type: [Object, Function],
    default: null,
  },
  variant: {
    type: String,
    default: 'primary', // primary | secondary | outline | danger
  },
  small: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['click']);

function handleClick(e) {
  emit('click', e);
}
</script>

<style scoped>
.tech-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 8px 18px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid transparent;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  outline: none;
  user-select: none;
  font-family: inherit;
  white-space: nowrap;
}

.tech-btn.small {
  padding: 5px 12px;
  font-size: 12px;
  border-radius: 6px;
  gap: 5px;
}

.btn-icon {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}

.tech-btn.small .btn-icon {
  width: 13px;
  height: 13px;
}

/* Primary */
.tech-btn.primary {
  background: var(--primary-gradient);
  color: var(--bg);
  box-shadow: 0 4px 14px rgba(0, 242, 254, 0.3);
}

.tech-btn.primary:hover:not(.disabled) {
  transform: translateY(-1px);
  box-shadow: 0 6px 18px rgba(0, 242, 254, 0.45);
  filter: brightness(1.05);
}

/* Secondary */
.tech-btn.secondary {
  background: var(--purple-gradient);
  color: #fff;
  box-shadow: 0 4px 14px rgba(124, 77, 255, 0.3);
}

.tech-btn.secondary:hover:not(.disabled) {
  transform: translateY(-1px);
  box-shadow: 0 6px 18px rgba(124, 77, 255, 0.45);
}

/* Outline */
.tech-btn.outline {
  background: rgba(19, 27, 46, 0.7);
  border-color: var(--card-border);
  color: var(--text-primary);
}

.tech-btn.outline:hover:not(.disabled) {
  border-color: var(--primary);
  color: var(--primary);
  background: rgba(0, 242, 254, 0.08);
}

/* Danger */
.tech-btn.danger {
  background: rgba(255, 82, 82, 0.15);
  border-color: var(--accent-red);
  color: var(--accent-red);
}

.tech-btn.danger:hover:not(.disabled) {
  background: var(--accent-red);
  color: #fff;
}

.tech-btn.disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none !important;
  box-shadow: none !important;
}
</style>
