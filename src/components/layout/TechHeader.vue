<template>
  <header class="tech-header">
    <!-- Left Tech Status Badges -->
    <div class="header-left">
      <div v-if="isRecording" class="rec-badge-wrapper">
        <TechBadge label="REC 录播中" color="var(--accent-red)" :icon="CircleDot" />
      </div>

      <TechBadge label="5G 高清音画" color="var(--accent-green)" :icon="Wifi" />
      <TechBadge label="极速 2ms 延迟" color="var(--primary)" :icon="Gauge" />
    </div>

    <!-- Right Controls & Info -->
    <div class="header-right">
      <!-- Real-time Clock -->
      <div class="time-display">
        <Clock class="time-icon" />
        <span class="time-text">{{ currentFormattedTime }}</span>
      </div>

      <div class="divider-v" />

      <!-- Role Switcher -->
      <div class="role-selector-wrapper">
        <span class="role-hint">角色视图:</span>
        <select :value="currentRole.key" class="role-select" @change="onRoleChange">
          <option
            v-for="role in Object.values(UserRoles)"
            :key="role.key"
            :value="role.key"
          >
            {{ role.title }} ({{ role.code }})
          </option>
        </select>
      </div>

      <div class="divider-v" />

      <!-- User Profile Badge -->
      <div class="user-profile">
        <div class="avatar-ring">
          <User class="avatar-icon" />
        </div>
        <div class="user-meta">
          <span class="user-name">admin_master</span>
          <span class="user-role-tag">{{ currentRole.code }}</span>
        </div>
      </div>

      <!-- Logout Button -->
      <button class="logout-btn" title="退出登录" @click="handleLogout">
        <LogOut class="logout-icon" />
      </button>
    </div>
  </header>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useAppStateStore } from '../../stores/appState';
import { UserRoles } from '../../models/userRole';
import TechBadge from '../common/TechBadge.vue';
import {
  Wifi,
  Gauge,
  CircleDot,
  Clock,
  User,
  LogOut,
} from 'lucide-vue-next';

const appState = useAppStateStore();
const currentRole = computed(() => appState.currentRole);
const isRecording = computed(() => appState.isRecording);

// Time Formatter
const currentFormattedTime = ref('');
let timer = null;

function updateTime() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const YYYY = now.getFullYear();
  const MM = pad(now.getMonth() + 1);
  const DD = pad(now.getDate());
  const hh = pad(now.getHours());
  const mm = pad(now.getMinutes());
  const ss = pad(now.getSeconds());
  currentFormattedTime.value = `${YYYY}-${MM}-${DD} ${hh}:${mm}:${ss}`;
}

onMounted(() => {
  updateTime();
  timer = setInterval(updateTime, 1000);
});

onUnmounted(() => {
  if (timer) clearInterval(timer);
});

function onRoleChange(e) {
  appState.switchRole(e.target.value);
}

function handleLogout() {
  appState.logout();
}
</script>

<style scoped>
.tech-header {
  height: 64px;
  min-height: 64px;
  background-color: var(--surface);
  border-bottom: 1px solid var(--card-border);
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  user-select: none;
  z-index: 5;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.rec-badge-wrapper {
  animation: recBlink 1.5s infinite;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.time-display {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--text-secondary);
}

.time-icon {
  width: 14px;
  height: 14px;
  color: var(--primary);
}

.time-text {
  font-family: monospace;
  font-size: 12.5px;
  font-weight: 500;
  letter-spacing: 0.5px;
}

.divider-v {
  width: 1px;
  height: 20px;
  background-color: var(--card-border);
}

/* Role Selector */
.role-selector-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
}

.role-hint {
  font-size: 12px;
  color: var(--text-muted);
}

.role-select {
  background: var(--card-bg);
  color: var(--primary);
  border: 1px solid var(--card-border);
  padding: 5px 10px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  outline: none;
  cursor: pointer;
  transition: all 0.2s;
}

.role-select:hover, .role-select:focus {
  border-color: var(--primary);
  box-shadow: 0 0 10px rgba(0, 242, 254, 0.2);
}

.role-select option {
  background: var(--surface);
  color: var(--text-primary);
}

/* User Profile */
.user-profile {
  display: flex;
  align-items: center;
  gap: 9px;
}

.avatar-ring {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1.5px solid var(--primary);
  background: rgba(0, 242, 254, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar-icon {
  width: 16px;
  height: 16px;
  color: var(--primary);
}

.user-meta {
  display: flex;
  flex-direction: column;
}

.user-name {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-primary);
  line-height: 1.2;
}

.user-role-tag {
  font-size: 10px;
  color: var(--accent-cyan);
  font-weight: 500;
}

/* Logout */
.logout-btn {
  background: rgba(255, 82, 82, 0.1);
  border: 1px solid rgba(255, 82, 82, 0.3);
  color: var(--accent-red);
  padding: 7px;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.logout-btn:hover {
  background: var(--accent-red);
  color: #fff;
  box-shadow: 0 0 12px rgba(255, 82, 82, 0.4);
}

.logout-icon {
  width: 16px;
  height: 16px;
}
</style>
