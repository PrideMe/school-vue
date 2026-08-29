<template>
  <div class="main-layout">
    <!-- Left Navigation Sidebar -->
    <TechSidebar />

    <!-- Right Main Column -->
    <div class="main-content-column">
      <!-- Top Global Monitor Header -->
      <TechHeader />

      <!-- Smooth Switching Page Content Area -->
      <main class="page-viewport">
        <Transition name="page-fade" mode="out-in">
          <component :is="currentPageComponent" :key="currentNavIndex" />
        </Transition>
      </main>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useAppStateStore } from '../../stores/appState';
import TechSidebar from './TechSidebar.vue';
import TechHeader from './TechHeader.vue';

// 8 Sub-Views
import DashboardView from '../../views/DashboardView.vue';
import ThreeClassroomsView from '../../views/ThreeClassroomsView.vue';
import RemoteClassroomView from '../../views/RemoteClassroomView.vue';
import ClassroomEvaluationView from '../../views/ClassroomEvaluationView.vue';
import GpaEvaluationView from '../../views/GpaEvaluationView.vue';
import ToeflIeltsView from '../../views/ToeflIeltsView.vue';
import TeachingResourcesView from '../../views/TeachingResourcesView.vue';
import TeachingManagementView from '../../views/TeachingManagementView.vue';

const appState = useAppStateStore();
const currentNavIndex = computed(() => appState.currentNavIndex);

const views = [
  DashboardView,
  ThreeClassroomsView,
  RemoteClassroomView,
  ClassroomEvaluationView,
  GpaEvaluationView,
  ToeflIeltsView,
  TeachingResourcesView,
  TeachingManagementView,
];

const currentPageComponent = computed(() => {
  const idx = Math.max(0, Math.min(views.length - 1, currentNavIndex.value));
  return views[idx];
});
</script>

<style scoped>
.main-layout {
  width: 100vw;
  height: 100vh;
  display: flex;
  background-color: var(--bg);
  overflow: hidden;
}

.main-content-column {
  flex: 1;
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  position: relative;
}

.page-viewport {
  flex: 1;
  overflow: hidden;
  position: relative;
  background-color: var(--bg);
}

/* Page Transition 1:1 mirroring Flutter AnimatedSwitcher Fade + Slide */
.page-fade-enter-active,
.page-fade-leave-active {
  transition: opacity 0.22s ease, transform 0.22s ease;
}

.page-fade-enter-from {
  opacity: 0;
  transform: translateX(12px);
}

.page-fade-leave-to {
  opacity: 0;
  transform: translateX(-12px);
}
</style>
