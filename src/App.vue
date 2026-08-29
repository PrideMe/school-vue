<template>
  <div class="app-root">
    <Transition name="fade" mode="out-in">
      <LoginView v-if="!isLoggedIn" key="login" />
      <MainLayout v-else key="main" />
    </Transition>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useAppStateStore } from './stores/appState';
import LoginView from './views/LoginView.vue';
import MainLayout from './components/layout/MainLayout.vue';

const appState = useAppStateStore();
const isLoggedIn = computed(() => appState.isLoggedIn);
</script>

<style>
@import './styles/theme.css';

.app-root {
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background-color: var(--bg);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
