<template>
  <div class="remote-classroom-view">
    <!-- Main Interactive Stage (Flex 3) -->
    <div class="stage-container">
      <!-- Main Presentation Area / Whiteboard -->
      <div class="stage-screen">
        <!-- Mode 1: Simulated Camera & Presentation Stream -->
        <div v-show="activeStageMode === 'video'" class="video-stream-box">
          <div class="stream-header-overlay">
            <div class="overlay-left">
              <TechBadge label="LIVE 主讲端: 杭州二中示范教室" color="var(--accent-green)" />
              <TechBadge :label="activeTeachingMode" color="var(--primary)" />
            </div>
            <div class="overlay-right">
              <span class="telemetry">4K 60FPS • H.265 • 2ms</span>
            </div>
          </div>

          <!-- Teacher Presentation Graphic Simulation -->
          <div class="simulated-blackboard">
            <div class="formula-card glow-card">
              <span class="formula-tag">重点公式精讲</span>
              <h3 class="formula-math">E = -n · (ΔΦ / Δt)</h3>
              <p class="formula-desc">法拉第电磁感应定律：感应电动势大小与穿过回路的磁通量变化率成正比</p>
              <div class="waveform-anim">
                <span v-for="i in 16" :key="i" class="wave-bar" :style="{ animationDelay: `${i * 0.1}s` }" />
              </div>
            </div>

            <!-- Picture in Picture (PiP) Teacher Camera -->
            <div class="pip-camera">
              <div class="pip-header">
                <span>主讲人画面 (张特级)</span>
                <PulseIndicator color="var(--accent-green)" :size="5" />
              </div>
              <div class="pip-body">
                <User class="pip-avatar-icon" />
                <span class="pip-label">特级教师实时音视频已连线</span>
              </div>
            </div>

            <!-- Focused Student PiP if focused -->
            <div v-if="isStudentFocused" class="pip-student-focus">
              <div class="focus-header">
                <TechBadge :label="`特写画面: ${focusedStudentName}`" color="var(--primary)" />
                <button class="focus-close" @click="appState.toggleStudentFocus(focusedStudentName)">✕</button>
              </div>
              <div class="focus-video-sim">
                <Smile class="focus-avatar" />
                <span class="focus-tips">发言答题音频流已并入主讲总线</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Mode 2: Interactive Digital Canvas Whiteboard -->
        <div v-show="activeStageMode === 'whiteboard'" class="whiteboard-canvas-box">
          <div class="wb-toolbar">
            <button
              v-for="tool in wbTools"
              :key="tool.id"
              class="wb-tool-btn"
              :class="{ active: currentWbTool === tool.id }"
              :title="tool.name"
              @click="setWbTool(tool.id)"
            >
              <component :is="tool.icon" class="wb-tool-icon" />
            </button>

            <div class="wb-divider" />

            <!-- Colors -->
            <div class="wb-color-palette">
              <span
                v-for="c in wbColors"
                :key="c"
                class="color-dot"
                :class="{ selected: selectedColor === c }"
                :style="{ backgroundColor: c }"
                @click="selectedColor = c"
              />
            </div>

            <div class="wb-divider" />

            <button class="wb-action-btn" title="清屏" @click="clearWhiteboard">
              <Trash2 class="wb-tool-icon" />
            </button>
          </div>

          <!-- HTML5 Canvas for drawing -->
          <canvas
            ref="wbCanvasRef"
            class="drawing-board"
            @mousedown="startDrawing"
            @mousemove="draw"
            @mouseup="stopDrawing"
            @mouseleave="stopDrawing"
          />
        </div>
      </div>

      <!-- Bottom Interactive Controls Bar -->
      <div class="stage-control-bar">
        <div class="ctrl-left">
          <!-- Toggle Stage Mode -->
          <div class="mode-toggles">
            <button
              class="mode-btn"
              :class="{ active: activeStageMode === 'video' }"
              @click="activeStageMode = 'video'"
            >
              <MonitorPlay class="ctrl-icon" />
              <span>授课视频主屏</span>
            </button>
            <button
              class="mode-btn"
              :class="{ active: activeStageMode === 'whiteboard' }"
              @click="activeStageMode = 'whiteboard'"
            >
              <PenTool class="ctrl-icon" />
              <span>电子白板书写</span>
            </button>
          </div>
        </div>

        <!-- Center Media Toggles -->
        <div class="ctrl-center">
          <button
            class="media-btn"
            :class="{ active: isMicOn }"
            @click="isMicOn = !isMicOn"
          >
            <component :is="isMicOn ? Mic : MicOff" class="media-icon" />
            <span>{{ isMicOn ? '麦克风' : '已静音' }}</span>
          </button>

          <button
            class="media-btn"
            :class="{ active: isCamOn }"
            @click="isCamOn = !isCamOn"
          >
            <component :is="isCamOn ? Video : VideoOff" class="media-icon" />
            <span>{{ isCamOn ? '高清摄像' : '摄像已关' }}</span>
          </button>

          <button
            class="media-btn rec-btn"
            :class="{ active: isRecording }"
            @click="appState.toggleRecording"
          >
            <CircleDot class="media-icon rec-icon" />
            <span>{{ isRecording ? '停止录播' : '云端录制' }}</span>
          </button>

          <button class="media-btn highlight" @click="triggerQuiz">
            <HelpCircle class="media-icon" />
            <span>随堂答题</span>
          </button>
        </div>

        <div class="ctrl-right">
          <TechBadge label="多方低延时RTC" color="var(--primary)" />
        </div>
      </div>
    </div>

    <!-- Right Interaction Panel (Students & Chat) -->
    <aside class="students-panel">
      <TechCard class="panel-card" padding="16px">
        <!-- Panel Header -->
        <div class="panel-header">
          <div class="panel-title-group">
            <Users class="panel-icon" />
            <h4 class="panel-title">同步连线学生端 ({{ studentsList.length }})</h4>
          </div>
          <TechBadge label="实时应答" color="var(--accent-green)" />
        </div>

        <!-- Student Interaction List -->
        <div class="students-scroll-list">
          <div
            v-for="st in studentsList"
            :key="st.name"
            class="student-item"
            :class="{ focused: isStudentFocused && focusedStudentName === st.name }"
          >
            <div class="student-avatar-box">
              <User class="st-avatar" />
              <span v-if="st.hasHandUp" class="hand-indicator">✋</span>
            </div>

            <div class="student-info-col">
              <div class="st-name-row">
                <span class="st-name">{{ st.name }}</span>
                <span class="st-status" :style="{ color: st.statusColor }">{{ st.status }}</span>
              </div>
              <span class="st-class">{{ st.class }}</span>
            </div>

            <!-- Action Button (Focus / Call on) -->
            <button
              class="focus-btn"
              :class="{ active: isStudentFocused && focusedStudentName === st.name }"
              @click="toggleFocus(st.name)"
            >
              {{ isStudentFocused && focusedStudentName === st.name ? '取消特写' : '连麦特写' }}
            </button>
          </div>
        </div>

        <!-- Quick Interaction Actions -->
        <div class="interaction-footer">
          <h5 class="action-caption">课堂即时互动指令</h5>
          <div class="action-buttons-grid">
            <TechButton label="全班抢答" :icon="Flame" small variant="secondary" @click="handleInteraction('全班抢答已开启')" />
            <TechButton label="随机点名" :icon="Shuffle" small variant="outline" @click="handleRandomCall" />
            <TechButton label="下发练习" :icon="Send" small variant="outline" @click="handleInteraction('随堂练习题已推送到全班平板')" />
          </div>
        </div>
      </TechCard>
    </aside>

    <!-- Quiz Notification Toast / Modal -->
    <TechDialog v-model="showQuizModal" title="随堂即时测验已推送" :icon="HelpCircle">
      <p style="font-size: 13.5px; color: var(--text-secondary); line-height: 1.6;">
        已向所有同步听讲教室的 148 名学生推送「法拉第电磁感应单项选择题（A/B/C/D）」。系统已开启秒级答题统计。
      </p>
      <template #actions>
        <TechButton label="查看答题分布" small @click="showQuizModal = false" />
      </template>
    </TechDialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useAppStateStore } from '../stores/appState';
import TechCard from '../components/common/TechCard.vue';
import TechBadge from '../components/common/TechBadge.vue';
import TechButton from '../components/common/TechButton.vue';
import PulseIndicator from '../components/common/PulseIndicator.vue';
import TechDialog from '../components/common/TechDialog.vue';
import {
  User,
  Smile,
  Users,
  MonitorPlay,
  PenTool,
  Mic,
  MicOff,
  Video,
  VideoOff,
  CircleDot,
  HelpCircle,
  Pencil,
  Highlighter,
  Eraser,
  Trash2,
  Flame,
  Shuffle,
  Send,
} from 'lucide-vue-next';

const appState = useAppStateStore();
const activeTeachingMode = computed(() => appState.activeTeachingMode);
const isRecording = computed(() => appState.isRecording);
const isStudentFocused = computed(() => appState.isStudentFocused);
const focusedStudentName = computed(() => appState.focusedStudentName);

const activeStageMode = ref('video'); // 'video' | 'whiteboard'
const isMicOn = ref(true);
const isCamOn = ref(true);
const showQuizModal = ref(false);

// Whiteboard
const wbCanvasRef = ref(null);
let ctx = null;
let isDrawing = false;
const currentWbTool = ref('pencil');
const selectedColor = ref('#00F2FE');

const wbTools = [
  { id: 'pencil', name: '画笔', icon: Pencil },
  { id: 'highlighter', name: '荧光笔', icon: Highlighter },
  { id: 'eraser', name: '橡皮擦', icon: Eraser },
];

const wbColors = ['#00F2FE', '#00E676', '#FF9100', '#FFFFFF'];

function setWbTool(toolId) {
  currentWbTool.value = toolId;
}

onMounted(() => {
  if (wbCanvasRef.value) {
    const canvas = wbCanvasRef.value;
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight - 60;
    ctx = canvas.getContext('2d');
  }
});

function startDrawing(e) {
  if (!ctx) return;
  isDrawing = true;
  ctx.beginPath();
  const rect = wbCanvasRef.value.getBoundingClientRect();
  ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
}

function draw(e) {
  if (!isDrawing || !ctx) return;
  const rect = wbCanvasRef.value.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  if (currentWbTool.value === 'eraser') {
    ctx.strokeStyle = '#0B1021';
    ctx.lineWidth = 20;
    ctx.globalAlpha = 1.0;
  } else if (currentWbTool.value === 'highlighter') {
    ctx.strokeStyle = selectedColor.value;
    ctx.lineWidth = 14;
    ctx.globalAlpha = 0.4;
  } else {
    ctx.strokeStyle = selectedColor.value;
    ctx.lineWidth = 3;
    ctx.globalAlpha = 1.0;
  }

  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineTo(x, y);
  ctx.stroke();
}

function stopDrawing() {
  if (!ctx) return;
  isDrawing = false;
  ctx.closePath();
}

function clearWhiteboard() {
  if (!ctx || !wbCanvasRef.value) return;
  ctx.clearRect(0, 0, wbCanvasRef.value.width, wbCanvasRef.value.height);
}

// Students List
const studentsList = ref([
  { name: '李小明', class: '开化示范高中 高二1班', status: '举手中 ✋', statusColor: 'var(--primary)', hasHandUp: true },
  { name: '张华', class: '淳安二中 示范班', status: '专注度 98%', statusColor: 'var(--accent-green)', hasHandUp: false },
  { name: '王芳', class: '开化示范高中 高二1班', status: '专注度 95%', statusColor: 'var(--accent-green)', hasHandUp: false },
  { name: '陈思思', class: '淳安二中 示范班', status: '举手中 ✋', statusColor: 'var(--primary)', hasHandUp: true },
  { name: '刘浩宇', class: '开化示范高中 高二2班', status: '答题中', statusColor: 'var(--accent-orange)', hasHandUp: false },
  { name: '孙强', class: '淳安二中 示范班', status: '专注度 91%', statusColor: 'var(--accent-green)', hasHandUp: false },
]);

function toggleFocus(name) {
  appState.toggleStudentFocus(name);
}

function triggerQuiz() {
  showQuizModal.value = true;
}

function handleRandomCall() {
  const lucky = studentsList.value[Math.floor(Math.random() * studentsList.value.length)];
  appState.toggleStudentFocus(lucky.name);
}

function handleInteraction(msg) {
  alert(msg);
}
</script>

<style scoped>
.remote-classroom-view {
  padding: 20px;
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: 18px;
  height: 100%;
  overflow: hidden;
}

/* Stage Area */
.stage-container {
  display: flex;
  flex-direction: column;
  gap: 12px;
  height: 100%;
  overflow: hidden;
}

.stage-screen {
  flex: 1;
  background: #060913;
  border: 1.5px solid var(--card-border);
  border-radius: 14px;
  position: relative;
  overflow: hidden;
  box-shadow: inset 0 0 40px rgba(0, 0, 0, 0.8);
}

/* Video Mode */
.video-stream-box {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  position: relative;
}

.stream-header-overlay {
  position: absolute;
  top: 14px;
  left: 16px;
  right: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 10;
}

.overlay-left {
  display: flex;
  gap: 8px;
}

.telemetry {
  background: rgba(0, 0, 0, 0.65);
  backdrop-filter: blur(4px);
  padding: 3px 8px;
  border-radius: 4px;
  font-size: 11px;
  color: var(--text-secondary);
  font-family: monospace;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.simulated-blackboard {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  background: radial-gradient(circle at center, #111a33 0%, #060913 100%);
}

.formula-card {
  background: rgba(19, 27, 46, 0.85);
  border: 1.5px solid rgba(0, 242, 254, 0.4);
  border-radius: 16px;
  padding: 28px 36px;
  text-align: center;
  max-width: 540px;
}

.formula-tag {
  font-size: 11.5px;
  color: var(--primary);
  font-weight: 700;
  letter-spacing: 1px;
}

.formula-math {
  font-size: 36px;
  font-family: 'Times New Roman', serif;
  color: #fff;
  margin: 12px 0 8px 0;
  letter-spacing: 2px;
  text-shadow: 0 0 16px rgba(0, 242, 254, 0.6);
}

.formula-desc {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.5;
}

.waveform-anim {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  height: 24px;
  margin-top: 16px;
}

.wave-bar {
  width: 3px;
  height: 100%;
  background: var(--primary);
  border-radius: 2px;
  animation: waveBarAnim 1s infinite ease-in-out;
}

@keyframes waveBarAnim {
  0%, 100% { transform: scaleY(0.2); }
  50% { transform: scaleY(1); }
}

/* PiP Camera */
.pip-camera {
  position: absolute;
  top: 60px;
  right: 18px;
  width: 170px;
  background: rgba(15, 23, 42, 0.9);
  border: 1px solid var(--primary);
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.6);
}

.pip-header {
  padding: 5px 8px;
  background: rgba(0, 242, 254, 0.12);
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 10px;
  color: var(--text-primary);
  font-weight: 600;
}

.pip-body {
  height: 90px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background: #090e1d;
}

.pip-avatar-icon {
  width: 24px;
  height: 24px;
  color: var(--primary);
}

.pip-label {
  font-size: 9.5px;
  color: var(--text-muted);
}

/* PiP Student Focus */
.pip-student-focus {
  position: absolute;
  bottom: 18px;
  left: 18px;
  width: 220px;
  background: rgba(19, 27, 46, 0.95);
  border: 1.5px solid var(--accent-green);
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.7);
  animation: popIn 0.25s ease-out;
}

.focus-header {
  padding: 6px 10px;
  background: rgba(0, 230, 118, 0.12);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.focus-close {
  background: transparent;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
  font-size: 12px;
}

.focus-video-sim {
  height: 110px;
  background: #0d1527;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.focus-avatar {
  width: 32px;
  height: 32px;
  color: var(--accent-green);
}

.focus-tips {
  font-size: 10px;
  color: var(--text-secondary);
}

/* Whiteboard Mode */
.whiteboard-canvas-box {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #0B1021;
}

.wb-toolbar {
  height: 48px;
  background: var(--surface);
  border-bottom: 1px solid var(--card-border);
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 16px;
}

.wb-tool-btn, .wb-action-btn {
  background: transparent;
  border: 1px solid transparent;
  border-radius: 6px;
  padding: 6px 10px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.2s;
}

.wb-tool-btn:hover, .wb-action-btn:hover {
  background: rgba(255, 255, 255, 0.05);
  color: var(--text-primary);
}

.wb-tool-btn.active {
  background: rgba(0, 242, 254, 0.15);
  border-color: var(--primary);
  color: var(--primary);
}

.wb-tool-icon {
  width: 16px;
  height: 16px;
}

.wb-divider {
  width: 1px;
  height: 20px;
  background: var(--card-border);
}

.wb-color-palette {
  display: flex;
  gap: 8px;
}

.color-dot {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  cursor: pointer;
  border: 2px solid transparent;
  transition: transform 0.2s;
}

.color-dot.selected {
  border-color: #fff;
  transform: scale(1.2);
}

.drawing-board {
  flex: 1;
  cursor: crosshair;
  background-image: radial-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px);
  background-size: 24px 24px;
}

/* Stage Bottom Control Bar */
.stage-control-bar {
  height: 56px;
  background: var(--surface);
  border: 1px solid var(--card-border);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
}

.mode-toggles {
  display: flex;
  gap: 6px;
  background: var(--card-bg);
  padding: 3px;
  border-radius: 8px;
}

.mode-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 6px;
  border: none;
  background: transparent;
  color: var(--text-secondary);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.mode-btn.active {
  background: var(--primary-gradient);
  color: var(--bg);
  box-shadow: 0 2px 8px rgba(0, 242, 254, 0.3);
}

.ctrl-icon {
  width: 14px;
  height: 14px;
}

.ctrl-center {
  display: flex;
  align-items: center;
  gap: 10px;
}

.media-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--card-border);
  color: var(--text-primary);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.media-btn.active {
  border-color: var(--accent-green);
  color: var(--accent-green);
  background: rgba(0, 230, 118, 0.1);
}

.media-btn.rec-btn.active {
  border-color: var(--accent-red);
  color: var(--accent-red);
  background: rgba(255, 82, 82, 0.12);
  animation: recBlink 1.5s infinite;
}

.media-btn.highlight {
  background: rgba(0, 242, 254, 0.12);
  border-color: var(--primary);
  color: var(--primary);
}

.media-icon {
  width: 14px;
  height: 14px;
}

/* Right Students Panel */
.students-panel {
  height: 100%;
  overflow: hidden;
}

.panel-card {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--card-border);
}

.panel-title-group {
  display: flex;
  align-items: center;
  gap: 8px;
}

.panel-icon {
  width: 16px;
  height: 16px;
  color: var(--primary);
}

.panel-title {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--text-primary);
}

.students-scroll-list {
  flex: 1;
  overflow-y: auto;
  padding: 10px 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.student-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  border-radius: 8px;
  background: rgba(11, 16, 33, 0.5);
  border: 1px solid var(--card-border);
  transition: all 0.2s;
}

.student-item.focused {
  border-color: var(--primary);
  background: rgba(0, 242, 254, 0.08);
  box-shadow: 0 0 10px rgba(0, 242, 254, 0.2);
}

.student-avatar-box {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(28, 39, 68, 0.8);
  border: 1px solid var(--card-border);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  flex-shrink: 0;
}

.st-avatar {
  width: 16px;
  height: 16px;
  color: var(--primary);
}

.hand-indicator {
  position: absolute;
  top: -4px;
  right: -4px;
  font-size: 11px;
}

.student-info-col {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.st-name-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.st-name {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--text-primary);
}

.st-status {
  font-size: 10.5px;
  font-weight: 600;
}

.st-class {
  font-size: 10.5px;
  color: var(--text-muted);
}

.focus-btn {
  padding: 4px 8px;
  border-radius: 5px;
  border: 1px solid var(--card-border);
  background: rgba(255, 255, 255, 0.05);
  color: var(--text-secondary);
  font-size: 11px;
  cursor: pointer;
  transition: all 0.2s;
}

.focus-btn:hover {
  border-color: var(--primary);
  color: var(--primary);
}

.focus-btn.active {
  background: var(--primary);
  color: var(--bg);
  border-color: var(--primary);
  font-weight: 700;
}

/* Quick interaction footer */
.interaction-footer {
  padding-top: 12px;
  border-top: 1px solid var(--card-border);
}

.action-caption {
  font-size: 11.5px;
  color: var(--text-muted);
  margin-bottom: 8px;
}

.action-buttons-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
}
</style>
