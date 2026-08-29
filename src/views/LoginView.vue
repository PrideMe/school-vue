<template>
  <div class="login-page">
    <!-- Glowing Background Orbs -->
    <div class="orb orb-cyan" />
    <div class="orb orb-purple" />

    <!-- Center Card -->
    <div class="login-card glow-card">
      <!-- Brand Header -->
      <div class="brand-center">
        <div class="logo-box">
          <GraduationCap class="logo-icon" />
        </div>
        <h2 class="brand-title">智慧教育</h2>
        <span class="brand-sub">远程互动教学系统</span>
      </div>

      <!-- Role Selection -->
      <div class="role-section">
        <label class="section-label">登录身份模式</label>
        <div class="role-grid">
          <div
            v-for="role in Object.values(UserRoles)"
            :key="role.key"
            class="role-card"
            :class="{ active: selectedRoleKey === role.key }"
            @click="selectedRoleKey = role.key"
          >
            <div class="role-header">
              <span class="role-name">{{ role.title }}</span>
              <span class="role-tag">{{ role.code }}</span>
            </div>
            <p class="role-desc">{{ role.description }}</p>
          </div>
        </div>
      </div>

      <!-- Inputs -->
      <div class="form-section">
        <div class="input-group">
          <label class="input-label">账号 (Account)</label>
          <div class="input-box">
            <User class="field-icon" />
            <input v-model="username" type="text" class="text-input" placeholder="输入用户名" />
          </div>
        </div>

        <div class="input-group">
          <label class="input-label">密码 (Password)</label>
          <div class="input-box">
            <Lock class="field-icon" />
            <input v-model="password" type="password" class="text-input" placeholder="输入访问密钥" />
          </div>
        </div>
      </div>

      <!-- Action Button -->
      <div class="action-section">
        <TechButton
          label="立即登录进入系统"
          :icon="ArrowRight"
          class="login-btn"
          @click="handleLogin"
        />
      </div>

      <!-- Footer Info -->
      <div class="card-footer-info">
        <span>5G 超清互动专网</span>
        <span class="dot">•</span>
        <span>极速 2ms 延迟</span>
        <span class="dot">•</span>
        <span>全多端智能协同</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useAppStateStore } from '../stores/appState';
import { UserRoles } from '../models/userRole';
import TechButton from '../components/common/TechButton.vue';
import {
  GraduationCap,
  User,
  Lock,
  ArrowRight,
} from 'lucide-vue-next';

const appState = useAppStateStore();
const selectedRoleKey = ref('admin');
const username = ref('admin_master');
const password = ref('••••••••••••');

function handleLogin() {
  appState.login(selectedRoleKey.value);
}
</script>

<style scoped>
.login-page {
  width: 100vw;
  height: 100vh;
  position: relative;
  background-color: var(--bg);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

/* Background Glowing Orbs */
.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(90px);
  pointer-events: none;
  animation: floatOrbs 10s infinite ease-in-out;
}

.orb-cyan {
  width: 500px;
  height: 500px;
  top: -120px;
  right: -100px;
  background: rgba(0, 242, 254, 0.14);
}

.orb-purple {
  width: 600px;
  height: 600px;
  bottom: -150px;
  left: -120px;
  background: rgba(124, 77, 255, 0.16);
  animation-delay: -5s;
}

/* Login Card */
.login-card {
  width: 100%;
  max-width: 480px;
  padding: 32px;
  background: rgba(19, 27, 46, 0.92);
  border: 1.5px solid rgba(0, 242, 254, 0.35);
  border-radius: 20px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.6), 0 0 30px rgba(0, 242, 254, 0.18);
  backdrop-filter: blur(12px);
  z-index: 10;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* Brand */
.brand-center {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.logo-box {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: var(--primary-gradient);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 24px rgba(0, 242, 254, 0.5);
  margin-bottom: 12px;
}

.logo-icon {
  width: 32px;
  height: 32px;
  color: var(--bg);
}

.brand-title {
  font-size: 22px;
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: 1.2px;
  font-family: var(--font-brand);
}

.brand-sub {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--primary);
  letter-spacing: 0.8px;
  margin-top: 2px;
}

/* Role Selector Grid */
.section-label {
  font-size: 12px;
  color: var(--text-secondary);
  font-weight: 600;
  margin-bottom: 8px;
  display: block;
}

.role-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
}

.role-card {
  padding: 10px 12px;
  border-radius: 10px;
  background: rgba(21, 29, 54, 0.7);
  border: 1px solid var(--card-border);
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.role-card:hover {
  border-color: var(--primary-dark);
  background: rgba(0, 242, 254, 0.05);
}

.role-card.active {
  border-color: var(--primary);
  background: rgba(0, 242, 254, 0.12);
  box-shadow: 0 0 12px rgba(0, 242, 254, 0.2);
}

.role-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 4px;
}

.role-name {
  font-size: 12.5px;
  font-weight: 700;
  color: var(--text-primary);
}

.role-card.active .role-name {
  color: var(--primary);
}

.role-tag {
  font-size: 10px;
  padding: 1px 5px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.08);
  color: var(--text-muted);
}

.role-card.active .role-tag {
  background: var(--primary);
  color: var(--bg);
  font-weight: 700;
}

.role-desc {
  font-size: 10.5px;
  color: var(--text-muted);
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Form Inputs */
.form-section {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.input-label {
  font-size: 12px;
  color: var(--text-secondary);
  font-weight: 500;
}

.input-box {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 10px;
  transition: all 0.2s;
}

.input-box:focus-within {
  border-color: var(--primary);
  box-shadow: 0 0 14px rgba(0, 242, 254, 0.25);
}

.field-icon {
  width: 16px;
  height: 16px;
  color: var(--primary);
  flex-shrink: 0;
}

.text-input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: var(--text-primary);
  font-size: 13.5px;
  font-family: inherit;
}

.text-input::placeholder {
  color: var(--text-muted);
}

/* Button */
.login-btn {
  width: 100%;
  padding: 12px;
  font-size: 15px;
  border-radius: 10px;
  justify-content: center;
}

/* Footer Info */
.card-footer-info {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 11px;
  color: var(--text-muted);
}

.dot {
  color: var(--card-border);
}
</style>
