<template>
  <div class="dashboard-view">
    <!-- Page Header Banner -->
    <div class="page-header">
      <div class="header-titles">
        <div class="title-row">
          <h2 class="page-title">智慧校园驾驶舱看板</h2>
          <TechBadge :label="`视角: ${currentRole.title}`" color="var(--primary)" />
        </div>
        <p class="page-subtitle">
          实时监控三个课堂、远程互动授课、GPA档案与全校教学资源调度状态
        </p>
      </div>
      <TechButton
        label="快捷发起互动课堂"
        :icon="PlusSquare"
        @click="appState.setNavIndex(2)"
      />
    </div>

    <!-- Top 4 Stat Cards Row -->
    <div class="stat-cards-grid">
      <!-- 1 -->
      <TechCard padding="18px" class="stat-card">
        <div class="stat-inner">
          <div class="stat-icon-box" style="background: rgba(0, 242, 254, 0.15); color: var(--primary);">
            <BookOpen class="stat-icon" />
          </div>
          <div class="stat-details">
            <span class="stat-title">今日课程总数</span>
            <div class="stat-value-row">
              <span class="stat-value">{{ todayCoursesCount }}</span>
              <span class="stat-unit">门</span>
            </div>
            <span class="stat-hint">包含专递/名师/名校课堂</span>
          </div>
        </div>
      </TechCard>

      <!-- 2 -->
      <TechCard padding="18px" class="stat-card" glow>
        <div class="stat-inner">
          <div class="stat-icon-box" style="background: rgba(0, 230, 118, 0.15); color: var(--accent-green);">
            <Radio class="stat-icon" />
          </div>
          <div class="stat-details">
            <div class="stat-title-row">
              <span class="stat-title">在线互动课堂</span>
              <PulseIndicator color="var(--accent-green)" :size="6" />
            </div>
            <div class="stat-value-row">
              <span class="stat-value" style="color: var(--accent-green);">{{ activeLiveRooms }}</span>
              <span class="stat-unit">间</span>
            </div>
            <span class="stat-hint">5G 高清音画同步中</span>
          </div>
        </div>
      </TechCard>

      <!-- 3 -->
      <TechCard padding="18px" class="stat-card">
        <div class="stat-inner">
          <div class="stat-icon-box" style="background: rgba(124, 77, 255, 0.15); color: var(--secondary);">
            <Users class="stat-icon" />
          </div>
          <div class="stat-details">
            <span class="stat-title">互动生源基数</span>
            <div class="stat-value-row">
              <span class="stat-value">{{ totalStudents }}</span>
              <span class="stat-unit">人</span>
            </div>
            <span class="stat-hint">覆盖都市阳台示范各班</span>
          </div>
        </div>
      </TechCard>

      <!-- 4 -->
      <TechCard padding="18px" class="stat-card">
        <div class="stat-inner">
          <div class="stat-icon-box" style="background: rgba(255, 145, 0, 0.15); color: var(--accent-orange);">
            <Award class="stat-icon" />
          </div>
          <div class="stat-details">
            <span class="stat-title">智慧名师储备</span>
            <div class="stat-value-row">
              <span class="stat-value">{{ totalTeachers }}</span>
              <span class="stat-unit">人</span>
            </div>
            <span class="stat-hint">特级/名师指导教师</span>
          </div>
        </div>
      </TechCard>
    </div>

    <!-- Main Content Dual-Column Section -->
    <div class="dashboard-main-grid">
      <!-- Left: Real-time Class Stream Status Monitor -->
      <TechCard class="live-monitor-card" padding="22px">
        <div class="card-section-header">
          <div class="section-title-group">
            <Activity class="section-icon" />
            <h3 class="section-title">实时课堂流态势监控</h3>
          </div>
          <TechBadge label="实时同步中" color="var(--accent-green)" />
        </div>

        <div class="live-rooms-list">
          <div
            v-for="(room, idx) in liveRooms"
            :key="idx"
            class="live-room-item"
            @click="appState.setNavIndex(2)"
          >
            <div class="room-preview-thumb">
              <Video class="thumb-icon" />
              <span class="stream-badge">{{ room.resolution }}</span>
            </div>

            <div class="room-info">
              <div class="room-name-row">
                <h4 class="room-name">{{ room.name }}</h4>
                <TechBadge :label="room.status" :color="room.statusColor" />
              </div>
              <div class="room-sub-meta">
                <span>主讲: {{ room.teacher }}</span>
                <span class="sep">|</span>
                <span>连接: {{ room.audience }}</span>
              </div>
            </div>

            <div class="room-signal-meta">
              <div class="signal-bar-wrap">
                <span class="signal-label">信号质量</span>
                <span class="signal-val">{{ room.signal }}</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill" :style="{ width: room.signal, backgroundColor: room.statusColor }" />
              </div>
            </div>
          </div>
        </div>
      </TechCard>

      <!-- Right: Radar Chart Analytics -->
      <TechCard class="radar-card" padding="22px">
        <div class="card-section-header">
          <div class="section-title-group">
            <Compass class="section-icon" />
            <h3 class="section-title">全校智慧课堂多维分析</h3>
          </div>
          <TechBadge label="AI 深度评估" color="var(--primary)" />
        </div>

        <div class="radar-chart-box">
          <TechRadarChart
            :categories="['互动频率', '专注度', '抬头率', '回答积极性', '知识掌握']"
            :values="[0.88, 0.94, 0.91, 0.82, 0.95]"
            :size="260"
            color="var(--primary)"
          />
        </div>

        <div class="radar-legend-list">
          <div class="legend-row">
            <div class="legend-item">
              <span class="legend-dot" style="background: var(--primary);" />
              <span class="legend-text">课堂平均专注度: 94% (优)</span>
            </div>
            <div class="legend-item">
              <span class="legend-dot" style="background: var(--accent-green);" />
              <span class="legend-text">AI 知识掌握率: 95%</span>
            </div>
          </div>
        </div>
      </TechCard>
    </div>

    <!-- Bottom Quick Features Row -->
    <div class="quick-features-row">
      <TechCard
        v-for="feat in quickFeatures"
        :key="feat.title"
        class="feat-card"
        padding="16px"
        clickable
        @click="appState.setNavIndex(feat.nav)"
      >
        <div class="feat-inner">
          <component :is="feat.icon" class="feat-icon" :style="{ color: feat.color }" />
          <div class="feat-texts">
            <h5 class="feat-title">{{ feat.title }}</h5>
            <span class="feat-desc">{{ feat.desc }}</span>
          </div>
        </div>
      </TechCard>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useAppStateStore } from '../stores/appState';
import TechCard from '../components/common/TechCard.vue';
import TechBadge from '../components/common/TechBadge.vue';
import TechButton from '../components/common/TechButton.vue';
import PulseIndicator from '../components/common/PulseIndicator.vue';
import TechRadarChart from '../components/common/TechRadarChart.vue';
import {
  BookOpen,
  Radio,
  Users,
  Award,
  PlusSquare,
  Activity,
  Video,
  Compass,
  FileCheck,
  Headphones,
  FolderSync,
  ShieldAlert,
} from 'lucide-vue-next';

const appState = useAppStateStore();
const currentRole = computed(() => appState.currentRole);
const todayCoursesCount = computed(() => appState.todayCoursesCount);
const activeLiveRooms = computed(() => appState.activeLiveRooms);
const totalStudents = computed(() => appState.totalStudents);
const totalTeachers = computed(() => appState.totalTeachers);

const liveRooms = [
  {
    name: '高二物理专递同步课堂',
    teacher: '张正平 特级教师',
    audience: '3 校联播同步端',
    status: '互动中',
    statusColor: 'var(--accent-green)',
    signal: '99%',
    resolution: '4K 60FPS',
  },
  {
    name: '托福口语全真模拟教室',
    teacher: '王雅思 考官级导师',
    audience: '28 人在线语音训练',
    status: 'AI评分中',
    statusColor: 'var(--primary)',
    signal: '98%',
    resolution: '1080P',
  },
  {
    name: '示范名师跨校联合研讨',
    teacher: '李启明 教授',
    audience: '跨省教育组协作',
    status: '直播就绪',
    statusColor: 'var(--accent-orange)',
    signal: '100%',
    resolution: '4K 60FPS',
  },
];

const quickFeatures = [
  {
    title: '名校资源中心',
    desc: '查阅最新公开课件与微课',
    icon: FolderSync,
    color: 'var(--primary)',
    nav: 6,
  },
  {
    title: '考练成绩评估',
    desc: '查看学生托福/雅思AI诊断',
    icon: Headphones,
    color: 'var(--secondary)',
    nav: 5,
  },
  {
    title: '巡课督导排班',
    desc: '四画面远程巡课即时监控',
    icon: ShieldAlert,
    color: 'var(--accent-orange)',
    nav: 7,
  },
  {
    title: 'GPA 综合档案',
    desc: '多维度素养与成绩动态计算',
    icon: FileCheck,
    color: 'var(--accent-green)',
    nav: 4,
  },
];
</script>

<style scoped>
.dashboard-view {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  overflow-y: auto;
  height: 100%;
}

/* Page Header */
.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.title-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.page-title {
  font-size: 22px;
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: 0.6px;
  font-family: var(--font-brand);
}

.page-subtitle {
  margin-top: 4px;
  font-size: 13px;
  color: var(--text-secondary);
}

/* 4 Stat Cards */
.stat-cards-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.stat-inner {
  display: flex;
  align-items: center;
  gap: 14px;
}

.stat-icon-box {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.stat-icon {
  width: 24px;
  height: 24px;
}

.stat-details {
  display: flex;
  flex-direction: column;
}

.stat-title-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.stat-title {
  font-size: 12.5px;
  color: var(--text-secondary);
  font-weight: 500;
}

.stat-value-row {
  display: flex;
  align-items: baseline;
  gap: 4px;
  margin: 2px 0;
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
  font-family: monospace;
}

.stat-unit {
  font-size: 12px;
  color: var(--text-muted);
}

.stat-hint {
  font-size: 11px;
  color: var(--text-muted);
}

/* Main Dual Grid */
.dashboard-main-grid {
  display: grid;
  grid-template-columns: 1.6fr 1fr;
  gap: 18px;
}

.card-section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.section-title-group {
  display: flex;
  align-items: center;
  gap: 8px;
}

.section-icon {
  width: 18px;
  height: 18px;
  color: var(--primary);
}

.section-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
}

/* Live Rooms List */
.live-rooms-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.live-room-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px 14px;
  border-radius: 10px;
  background: rgba(11, 16, 33, 0.6);
  border: 1px solid var(--card-border);
  cursor: pointer;
  transition: all 0.2s;
}

.live-room-item:hover {
  border-color: var(--primary);
  background: rgba(0, 242, 254, 0.05);
  transform: translateX(3px);
}

.room-preview-thumb {
  width: 72px;
  height: 48px;
  border-radius: 6px;
  background: rgba(28, 39, 68, 0.7);
  border: 1px solid var(--card-border);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  flex-shrink: 0;
}

.thumb-icon {
  width: 18px;
  height: 18px;
  color: var(--primary);
}

.stream-badge {
  font-size: 8px;
  color: var(--text-muted);
  font-weight: 600;
}

.room-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.room-name-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.room-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.room-sub-meta {
  font-size: 12px;
  color: var(--text-muted);
  display: flex;
  align-items: center;
  gap: 6px;
}

.sep {
  color: var(--card-border);
}

.room-signal-meta {
  width: 110px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.signal-bar-wrap {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
}

.signal-label {
  color: var(--text-muted);
}

.signal-val {
  color: var(--text-primary);
  font-weight: 600;
  font-family: monospace;
}

.progress-track {
  width: 100%;
  height: 4px;
  background: var(--card-border);
  border-radius: 2px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  border-radius: 2px;
  transition: width 0.3s ease;
}

/* Radar */
.radar-chart-box {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px 0;
}

.radar-legend-list {
  margin-top: 10px;
  border-top: 1px solid var(--card-border);
  padding-top: 12px;
}

.legend-row {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.legend-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.legend-text {
  font-size: 12px;
  color: var(--text-secondary);
}

/* Quick Features */
.quick-features-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
}

.feat-card:hover {
  border-color: var(--primary);
}

.feat-inner {
  display: flex;
  align-items: center;
  gap: 12px;
}

.feat-icon {
  width: 28px;
  height: 28px;
  flex-shrink: 0;
}

.feat-texts {
  display: flex;
  flex-direction: column;
}

.feat-title {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--text-primary);
}

.feat-desc {
  font-size: 11px;
  color: var(--text-muted);
  margin-top: 2px;
}
</style>
