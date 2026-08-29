<template>
  <aside class="tech-sidebar">
    <!-- Brand Header -->
    <div class="sidebar-brand">
      <div class="brand-logo-glow">
        <GraduationCap class="brand-icon" />
      </div>
      <div class="brand-texts">
        <h1 class="brand-title">智慧教育</h1>
        <span class="brand-subtitle">远程互动教学系统</span>
      </div>
    </div>

    <!-- Navigation Menu -->
    <nav class="sidebar-nav">
      <div
        v-for="(item, index) in navItems"
        :key="index"
        class="nav-item"
        :class="{ active: currentNavIndex === index }"
        @click="selectNav(index)"
      >
        <component :is="item.icon" class="nav-icon" />
        <span class="nav-label">{{ item.title }}</span>
        <ChevronRight v-if="currentNavIndex === index" class="nav-arrow" />
      </div>
    </nav>

    <!-- Bottom Status Card -->
    <div class="sidebar-footer">
      <TechCard padding="12px" bg-color="var(--card-bg)" border-color="var(--card-border)">
        <div class="status-header">
          <PulseIndicator color="var(--accent-green)" :size="8" />
          <span class="status-title">节点传输正常</span>
          <TechBadge label="V1.0" color="var(--primary)" />
        </div>
        <div class="status-metrics">
          <span>延时: 12ms</span>
          <span>帧率: 60FPS</span>
        </div>
      </TechCard>
    </div>
  </aside>
</template>

<script setup>
import { computed } from 'vue';
import { useAppStateStore } from '../../stores/appState';
import TechCard from '../common/TechCard.vue';
import TechBadge from '../common/TechBadge.vue';
import PulseIndicator from '../common/PulseIndicator.vue';
import {
  GraduationCap,
  LayoutDashboard,
  Video,
  Cast,
  FileSpreadsheet,
  Award,
  Languages,
  FolderGit2,
  ShieldCheck,
  ChevronRight,
} from 'lucide-vue-next';

const appState = useAppStateStore();
const currentNavIndex = computed(() => appState.currentNavIndex);

const navItems = [
  { title: '首页驾驶舱', icon: LayoutDashboard },
  { title: '三个课堂', icon: Video },
  { title: '远程互动课堂', icon: Cast },
  { title: '课堂评价报告', icon: FileSpreadsheet },
  { title: 'GPA 综合评估', icon: Award },
  { title: '托福雅思考练', icon: Languages },
  { title: '教学资源中心', icon: FolderGit2 },
  { title: '巡课与教学管理', icon: ShieldCheck },
];

function selectNav(index) {
  appState.setNavIndex(index);
}
</script>

<style scoped>
.tech-sidebar {
  width: 240px;
  min-width: 240px;
  height: 100%;
  background-color: var(--surface);
  border-right: 1px solid var(--card-border);
  display: flex;
  flex-direction: column;
  user-select: none;
  z-index: 10;
}

/* Brand */
.sidebar-brand {
  padding: 18px 16px;
  border-bottom: 1px solid var(--card-border);
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-logo-glow {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: var(--primary-gradient);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 16px rgba(0, 242, 254, 0.45);
  flex-shrink: 0;
}

.brand-icon {
  width: 22px;
  height: 22px;
  color: var(--bg);
}

.brand-texts {
  display: flex;
  flex-direction: column;
}

.brand-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: 1px;
  font-family: var(--font-brand);
}

.brand-subtitle {
  font-size: 11px;
  font-weight: 600;
  color: var(--primary);
  letter-spacing: 0.5px;
}

/* Nav Menu */
.sidebar-nav {
  flex: 1;
  padding: 14px 10px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  border-radius: 10px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  font-size: 13.5px;
  font-weight: 500;
  position: relative;
}

.nav-item:hover:not(.active) {
  background: rgba(255, 255, 255, 0.04);
  color: var(--text-primary);
}

.nav-item.active {
  background: var(--primary-gradient);
  color: var(--bg);
  font-weight: 700;
  box-shadow: 0 4px 14px rgba(0, 242, 254, 0.35);
}

.nav-icon {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
}

.nav-label {
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.nav-arrow {
  width: 16px;
  height: 16px;
  color: var(--bg);
}

/* Footer */
.sidebar-footer {
  padding: 14px;
  border-top: 1px solid var(--card-border);
}

.status-header {
  display: flex;
  align-items: center;
  gap: 8px;
}

.status-title {
  font-size: 11.5px;
  color: var(--text-secondary);
}

.status-metrics {
  margin-top: 6px;
  display: flex;
  justify-content: space-between;
  font-size: 10.5px;
  color: var(--text-muted);
}
</style>
