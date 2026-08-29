<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="modelValue" class="tech-dialog-mask" @click.self="handleMaskClick">
        <div class="tech-dialog-card glow-card">
          <!-- Header -->
          <div class="dialog-header">
            <div class="dialog-title-group">
              <component :is="icon" v-if="icon" class="dialog-icon" />
              <h3 class="dialog-title">{{ title }}</h3>
            </div>
            <button class="close-btn" @click="close">
              ✕
            </button>
          </div>

          <!-- Body Content -->
          <div class="dialog-body">
            <slot />
          </div>

          <!-- Actions Footer -->
          <div v-if="$slots.actions" class="dialog-actions">
            <slot name="actions" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    default: '',
  },
  icon: {
    type: [Object, Function],
    default: null,
  },
  closeOnMask: {
    type: Boolean,
    default: true,
  },
});

const emit = defineEmits(['update:modelValue', 'close']);

function close() {
  emit('update:modelValue', false);
  emit('close');
}

function handleMaskClick() {
  if (props.closeOnMask) {
    close();
  }
}
</script>

<style scoped>
.tech-dialog-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(11, 16, 33, 0.78);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 20px;
}

.tech-dialog-card {
  width: 100%;
  max-width: 520px;
  background: rgba(19, 27, 46, 0.95);
  border: 1px solid var(--primary);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5), 0 0 25px rgba(0, 242, 254, 0.2);
  animation: popIn 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes popIn {
  from {
    opacity: 0;
    transform: scale(0.92) translateY(10px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.dialog-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 22px;
  border-bottom: 1px solid var(--card-border);
  background: rgba(21, 29, 54, 0.6);
}

.dialog-title-group {
  display: flex;
  align-items: center;
  gap: 10px;
}

.dialog-icon {
  width: 20px;
  height: 20px;
  color: var(--primary);
}

.dialog-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: 0.5px;
}

.close-btn {
  background: transparent;
  border: none;
  color: var(--text-muted);
  font-size: 16px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 6px;
  transition: all 0.2s;
}

.close-btn:hover {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.1);
}

.dialog-body {
  padding: 22px;
  max-height: 70vh;
  overflow-y: auto;
}

.dialog-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  padding: 14px 22px;
  border-top: 1px solid var(--card-border);
  background: rgba(21, 29, 54, 0.5);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
