<template>
  <div class="management-view">
    <!-- Header -->
    <div class="page-header">
      <div>
        <h2 class="page-title">智慧巡课与综合教学管理</h2>
        <p class="page-subtitle">多画面云端巡查、AI 考场纪律监察与学情作业智能协同管理</p>
      </div>

      <!-- Segment Toggles -->
      <div class="mgmt-tabs">
        <button
          v-for="(seg, sIdx) in segments"
          :key="sIdx"
          class="mgmt-tab"
          :class="{ active: currentSegment === sIdx }"
          @click="currentSegment = sIdx"
        >
          <component :is="seg.icon" class="seg-icon" />
          <span>{{ seg.name }}</span>
        </button>
      </div>
    </div>

    <!-- Segment 0: 4-Split Patrol Grid (多路分屏巡课) -->
    <div v-if="currentSegment === 0" class="patrol-grid-section">
      <div class="patrol-grid">
        <TechCard
          v-for="(cam, cIdx) in patrolCameras"
          :key="cIdx"
          class="patrol-card"
          padding="0"
        >
          <!-- Simulated Live Stream View -->
          <div class="camera-stream-box">
            <div class="cam-header">
              <div class="cam-title-group">
                <span class="rec-dot" />
                <span class="cam-name">{{ cam.room }}</span>
              </div>
              <TechBadge :label="cam.status" :color="cam.statusColor" />
            </div>

            <!-- Visual Stream Simulation -->
            <div class="cam-canvas-sim">
              <div class="sim-view-center">
                <component :is="cam.icon" class="stream-center-icon" />
                <span class="stream-teacher">{{ cam.teacher }}</span>
                <span class="stream-data">{{ cam.dataMetrics }}</span>
              </div>
            </div>

            <div class="cam-footer-toolbar">
              <div class="cam-telemetry">
                <span>FPS: 60</span>
                <span>延时: 11ms</span>
                <span>码率: 8.5Mbps</span>
              </div>
              <div class="cam-ctrls">
                <button class="cam-btn" title="切视角" @click="handleCamAction('切换机位')">
                  <RefreshCw class="cam-icon" />
                </button>
                <button class="cam-btn" title="双向喊话" @click="handleCamAction('已开启远程喊话通道')">
                  <Volume2 class="cam-icon" />
                </button>
                <button class="cam-btn" title="全屏查看" @click="handleCamAction('已放大巡课画面')">
                  <Maximize2 class="cam-icon" />
                </button>
              </div>
            </div>
          </div>
        </TechCard>
      </div>
    </div>

    <!-- Segment 1: AI Proctoring (考场智能监考) -->
    <div v-else-if="currentSegment === 1" class="proctoring-section">
      <div class="proctoring-grid">
        <TechCard padding="20px" class="proctor-monitor-card">
          <div class="sec-title-row">
            <ScanFace class="sec-icon" style="color: var(--primary);" />
            <h3 class="sec-title">考场视觉防作弊与纪律态势监控</h3>
          </div>

          <div class="proctor-big-screen">
            <div class="proctor-bounding-box" style="top: 25%; left: 20%;">
              <span class="box-tag">张同学 (专注: 99%)</span>
            </div>
            <div class="proctor-bounding-box alert" style="top: 40%; left: 55%;">
              <span class="box-tag alert">李同学 (转头预警 ⚠️)</span>
            </div>
            <div class="screen-grid-overlay" />
          </div>
        </TechCard>

        <!-- Anomaly Log -->
        <TechCard padding="20px" class="proctor-log-card">
          <div class="sec-title-row">
            <ShieldAlert class="sec-icon" style="color: var(--accent-red);" />
            <h3 class="sec-title">即时智能预警日志</h3>
          </div>

          <div class="anomaly-list">
            <div v-for="(log, lIdx) in anomalyLogs" :key="lIdx" class="log-item">
              <span class="log-time">{{ log.time }}</span>
              <span class="log-room">{{ log.room }}</span>
              <TechBadge :label="log.event" :color="log.color" />
            </div>
          </div>
        </TechCard>
      </div>
    </div>

    <!-- Segment 2: Homework Management (作业批改与学情追踪) -->
    <div v-else class="homework-section">
      <TechCard padding="22px">
        <div class="sec-title-row">
          <ClipboardCheck class="sec-icon" style="color: var(--accent-green);" />
          <h3 class="sec-title">全校各班级同步作业收缴与批改进度</h3>
        </div>

        <div class="homework-table-wrapper">
          <table class="hw-table">
            <thead>
              <tr>
                <th>课程名称</th>
                <th>任课教师</th>
                <th>应交人数</th>
                <th>已交人数</th>
                <th>AI自动预批</th>
                <th>批改完成度</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(hw, hIdx) in homeworkList" :key="hIdx">
                <td style="font-weight: 600;">{{ hw.course }}</td>
                <td style="color: var(--text-secondary);">{{ hw.teacher }}</td>
                <td class="font-mono">{{ hw.total }} 人</td>
                <td class="font-mono" style="color: var(--primary);">{{ hw.submitted }} 人</td>
                <td><TechBadge :label="hw.aiStatus" color="var(--accent-green)" /></td>
                <td style="width: 140px;">
                  <div class="hw-progress-wrap">
                    <div class="hw-bar"><div class="hw-fill" :style="{ width: hw.progress }" /></div>
                    <span class="hw-rate">{{ hw.progress }}</span>
                  </div>
                </td>
                <td>
                  <TechButton label="查看批改明细" small variant="outline" @click="handleViewHw(hw)" />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </TechCard>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import TechCard from '../components/common/TechCard.vue';
import TechBadge from '../components/common/TechBadge.vue';
import TechButton from '../components/common/TechButton.vue';
import {
  Monitor,
  ShieldCheck,
  ClipboardCheck,
  Atom,
  Languages,
  Binary,
  Microscope,
  RefreshCw,
  Volume2,
  Maximize2,
  ScanFace,
  ShieldAlert,
} from 'lucide-vue-next';

const currentSegment = ref(0);

const segments = [
  { name: '多路分屏巡课 (4画面)', icon: Monitor },
  { name: '智能考场监考 (AI)', icon: ShieldCheck },
  { name: '作业批改协同', icon: ClipboardCheck },
];

const patrolCameras = [
  {
    room: '巡课 01：高二物理专递课堂',
    teacher: '张正平 特级教师',
    dataMetrics: '抬头率: 98% • 纪律: 优 • 3校联播',
    status: '5G 高清巡视',
    statusColor: 'var(--accent-green)',
    icon: Atom,
  },
  {
    room: '巡课 02：托福口语全真模拟教室',
    teacher: '王雅思 考官导师',
    dataMetrics: '互动频次: 极高 • 语速标准',
    status: 'AI 声学质检',
    statusColor: 'var(--primary)',
    icon: Languages,
  },
  {
    room: '巡课 03：名校联动微积分示范班',
    teacher: '清华附中共享主讲',
    dataMetrics: '音画延迟: 11ms • 无卡顿',
    status: '跨校网络课',
    statusColor: 'var(--secondary)',
    icon: Binary,
  },
  {
    room: '巡课 04：高一化学数字化实验室',
    teacher: '陈敏 实验特级组',
    dataMetrics: '传感器数据回传正常 • 安全合规',
    status: '实验推流',
    statusColor: 'var(--accent-orange)',
    icon: Microscope,
  },
];

const anomalyLogs = [
  { time: '16:22:15', room: '高二示范1班', event: '学生李某疑似大幅度偏头 (持续5秒)', color: 'var(--accent-orange)' },
  { time: '16:18:40', room: '微积分精进班', event: '监考端检测到窃窃私语声波异常', color: 'var(--accent-red)' },
  { time: '16:05:02', room: '托福口语机房', event: '12号机位耳机麦克风插拔重连', color: 'var(--primary)' },
  { time: '15:58:30', room: '高一双语班', event: '全体学生完成考勤人脸识别打卡', color: 'var(--accent-green)' },
];

const homeworkList = [
  { course: '高二物理：电磁感应课后探究题', teacher: '张正平', total: 148, submitted: 146, aiStatus: '预批完成', progress: '98%' },
  { course: '托福学术写作：学术观点论坛论证', teacher: 'Sarah J', total: 92, submitted: 90, aiStatus: '语法精批中', progress: '92%' },
  { course: '高三数学：空间二面角真题训练卷', teacher: '陆国华', total: 165, submitted: 165, aiStatus: '客观题已全核', progress: '100%' },
  { course: '高二化学：原电池电极方程式书写', teacher: '陈敏', total: 110, submitted: 104, aiStatus: '待教师复核', progress: '85%' },
];

function handleCamAction(action) {
  alert(action);
}

function handleViewHw(hw) {
  alert(`查看 ${hw.course} 的作业批改详情`);
}
</script>

<style scoped>
.management-view {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  overflow-y: auto;
  height: 100%;
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 14px;
}

.page-title {
  font-size: 22px;
  font-weight: 700;
  color: var(--text-primary);
  font-family: var(--font-brand);
}

.page-subtitle {
  font-size: 13px;
  color: var(--text-secondary);
  margin-top: 4px;
}

/* Tabs */
.mgmt-tabs {
  display: flex;
  gap: 8px;
  background: var(--surface);
  padding: 4px;
  border-radius: 10px;
  border: 1px solid var(--card-border);
}

.mgmt-tab {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 8px;
  border: none;
  background: transparent;
  color: var(--text-secondary);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  font-family: inherit;
}

.mgmt-tab:hover:not(.active) {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.04);
}

.mgmt-tab.active {
  background: var(--primary-gradient);
  color: var(--bg);
  box-shadow: 0 4px 12px rgba(0, 242, 254, 0.3);
}

.seg-icon {
  width: 15px;
  height: 15px;
}

/* 4-Split Grid */
.patrol-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.patrol-card {
  overflow: hidden;
}

.camera-stream-box {
  display: flex;
  flex-direction: column;
}

.cam-header {
  padding: 10px 14px;
  background: rgba(21, 29, 54, 0.9);
  border-bottom: 1px solid var(--card-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.cam-title-group {
  display: flex;
  align-items: center;
  gap: 8px;
}

.rec-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent-red);
  animation: recBlink 1.5s infinite;
}

.cam-name {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
}

.cam-canvas-sim {
  height: 190px;
  background: radial-gradient(circle at center, #121c38 0%, #080d1a 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.sim-view-center {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.stream-center-icon {
  width: 44px;
  height: 44px;
  color: var(--primary);
  opacity: 0.85;
}

.stream-teacher {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
}

.stream-data {
  font-size: 11px;
  color: var(--text-muted);
}

.cam-footer-toolbar {
  padding: 8px 14px;
  background: var(--surface);
  border-top: 1px solid var(--card-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.cam-telemetry {
  display: flex;
  gap: 12px;
  font-size: 11px;
  color: var(--text-muted);
  font-family: monospace;
}

.cam-ctrls {
  display: flex;
  gap: 6px;
}

.cam-btn {
  background: transparent;
  border: 1px solid var(--card-border);
  border-radius: 5px;
  color: var(--text-secondary);
  padding: 4px 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.cam-btn:hover {
  border-color: var(--primary);
  color: var(--primary);
}

.cam-icon {
  width: 13px;
  height: 13px;
}

/* Proctoring */
.proctoring-grid {
  display: grid;
  grid-template-columns: 1.6fr 1fr;
  gap: 18px;
}

.sec-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;
}

.sec-icon {
  width: 18px;
  height: 18px;
}

.sec-title {
  font-size: 14.5px;
  font-weight: 600;
  color: var(--text-primary);
}

.proctor-big-screen {
  height: 340px;
  border-radius: 10px;
  background: #080d1a;
  border: 1px solid var(--card-border);
  position: relative;
  overflow: hidden;
}

.screen-grid-overlay {
  width: 100%;
  height: 100%;
  background-image: linear-gradient(rgba(0, 242, 254, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 242, 254, 0.05) 1px, transparent 1px);
  background-size: 30px 30px;
}

.proctor-bounding-box {
  position: absolute;
  width: 110px;
  height: 110px;
  border: 2px solid var(--accent-green);
  border-radius: 6px;
  background: rgba(0, 230, 118, 0.05);
}

.proctor-bounding-box.alert {
  border-color: var(--accent-red);
  background: rgba(255, 82, 82, 0.1);
  animation: pulseAnim 1.2s infinite;
}

.box-tag {
  position: absolute;
  top: -20px;
  left: 0;
  background: var(--accent-green);
  color: var(--bg);
  font-size: 10px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 3px;
  white-space: nowrap;
}

.box-tag.alert {
  background: var(--accent-red);
  color: #fff;
}

/* Anomaly Log */
.anomaly-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.log-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 8px;
  background: rgba(11, 16, 33, 0.6);
  border: 1px solid var(--card-border);
  font-size: 12px;
}

.log-time {
  font-family: monospace;
  color: var(--text-muted);
}

.log-room {
  color: var(--text-primary);
  font-weight: 600;
  flex: 1;
}

/* Homework table */
.homework-table-wrapper {
  overflow-x: auto;
}

.hw-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

.hw-table th {
  padding: 12px 14px;
  font-size: 12.5px;
  color: var(--text-secondary);
  border-bottom: 1px solid var(--card-border);
  background: rgba(28, 39, 68, 0.6);
}

.hw-table td {
  padding: 12px 14px;
  font-size: 13px;
  border-bottom: 1px solid rgba(38, 53, 86, 0.5);
  color: var(--text-primary);
}

.font-mono {
  font-family: monospace;
}

.hw-progress-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
}

.hw-bar {
  flex: 1;
  height: 6px;
  background: var(--card-border);
  border-radius: 3px;
  overflow: hidden;
}

.hw-fill {
  height: 100%;
  background: var(--primary);
  border-radius: 3px;
}

.hw-rate {
  font-size: 11.5px;
  font-family: monospace;
  color: var(--primary);
  font-weight: 600;
}
</style>
