<template>
  <div class="toefl-view">
    <!-- Header & Section Tabs -->
    <div class="header-section">
      <div>
        <h2 class="page-title">托福 & 雅思 AI 智能听说读写考练系统</h2>
        <p class="page-subtitle">整合 ETS/IELTS 官方官方题库标准，搭载实时语音声学模型与写作诊断引擎</p>
      </div>

      <div class="exam-tabs">
        <button
          v-for="(sec, idx) in examSections"
          :key="idx"
          class="exam-tab"
          :class="{ active: activeSection === idx }"
          @click="activeSection = idx"
        >
          <component :is="sec.icon" class="tab-icon" />
          <span>{{ sec.name }}</span>
        </button>
      </div>
    </div>

    <!-- Section 1: Speaking (口语训练) -->
    <div v-if="activeSection === 0" class="speaking-section">
      <div class="speaking-grid">
        <!-- Question Prompt & Recorder -->
        <TechCard padding="22px" class="speak-prompt-card">
          <div class="prompt-badge-row">
            <TechBadge label="Task 1: 独立口语 (Independent Speaking)" color="var(--primary)" />
            <span class="prep-timer">准备时间: 15s | 答题时间: 45s</span>
          </div>

          <h3 class="speaking-question">
            "Some people think that universities should require all students to take physical education classes. Others believe PE should be optional. Which opinion do you agree with and why?"
          </h3>

          <!-- Recording Simulator -->
          <div class="recording-station">
            <div class="record-mic-glow" :class="{ recording: isSpeakingRecording }" @click="toggleSpeakingRec">
              <Mic class="big-mic-icon" />
            </div>
            <span class="rec-instruction">
              {{ isSpeakingRecording ? '正在录音并同步进行实时声学音素解析... 点击停止' : '点击麦克风开启 AI 口语模拟答题录音' }}
            </span>
            <div v-if="isSpeakingRecording" class="speaking-waves">
              <span v-for="i in 24" :key="i" class="live-wave" :style="{ animationDelay: `${(i % 5) * 0.15}s` }" />
            </div>
          </div>
        </TechCard>

        <!-- AI Real-time Evaluation Metrics -->
        <TechCard padding="22px" class="speak-eval-card">
          <div class="sec-title-row">
            <Sparkles class="sec-icon" style="color: var(--primary);" />
            <h4 class="sec-title">ETS 标谁 AI 综合诊断报告</h4>
          </div>

          <div class="eval-metrics-grid">
            <div v-for="m in speakingMetrics" :key="m.label" class="metric-box">
              <span class="m-label">{{ m.label }}</span>
              <div class="m-score-row">
                <span class="m-score" :style="{ color: m.color }">{{ m.score }}</span>
                <span class="m-tag">{{ m.tag }}</span>
              </div>
              <span class="m-detail">{{ m.detail }}</span>
            </div>
          </div>

          <div class="transcript-box">
            <span class="trans-title">语音转写与亮点词汇标记 (Speech-to-Text):</span>
            <p class="trans-text">
              "In my perspective, making physical education <span class="highlight-cyan">mandatory</span> is significantly beneficial for college students. First and foremost, regular exercise plays an <span class="highlight-cyan">indispensable</span> role in alleviating academic stress..."
            </p>
          </div>
        </TechCard>
      </div>
    </div>

    <!-- Section 2: Listening (听力专项) -->
    <div v-else-if="activeSection === 1" class="listening-section">
      <div class="listening-grid">
        <!-- Audio Player Card -->
        <TechCard padding="22px">
          <div class="prompt-badge-row">
            <TechBadge label="Conversation: 校园学术导师办公时间答疑" color="var(--accent-green)" />
            <span class="audio-timer">01:42 / 03:20</span>
          </div>

          <!-- Waveform Player -->
          <div class="audio-player-box">
            <button class="play-toggle-btn" @click="isPlayingAudio = !isPlayingAudio">
              <component :is="isPlayingAudio ? Pause : Play" class="play-icon" />
            </button>
            <div class="audio-wave-visualizer">
              <span v-for="i in 36" :key="i" class="audio-bar" :class="{ playing: isPlayingAudio }" :style="{ height: `${15 + (i * 7) % 35}px` }" />
            </div>
          </div>

          <!-- Questions -->
          <div class="quiz-question-box">
            <h4 class="q-title">Question: Why does the student go to see the professor?</h4>
            <div class="options-list">
              <label v-for="(opt, oIdx) in listeningOptions" :key="oIdx" class="option-item" :class="{ selected: selectedListeningOpt === oIdx }">
                <input v-model="selectedListeningOpt" type="radio" :value="oIdx" name="listening" />
                <span class="opt-text">{{ opt }}</span>
              </label>
            </div>
            <TechButton label="提交答题并核对" small style="margin-top: 14px;" @click="handleQuizSubmit" />
          </div>
        </TechCard>
      </div>
    </div>

    <!-- Section 3: Reading (阅读理解) -->
    <div v-else-if="activeSection === 2" class="reading-section">
      <div class="reading-dual-grid">
        <TechCard padding="22px" class="reading-passage-card">
          <TechBadge label="Academic Passage: The Cambrian Explosion" color="var(--primary)" />
          <div class="passage-content">
            <p>
              The Cambrian explosion or Cambrian radiation was an event approximately 541 million years ago in the Cambrian period when practically all major animal phyla started appearing in the fossil record. It lasted for about 13–25 million years and resulted in the divergence of most modern metazoan phyla.
            </p>
            <p>
              Before the Cambrian explosion, most organisms were relatively simple, composed of individual cells or small multicellular organisms occasionally organized into colonies. Over the subsequent 70–80 million years, the rate of diversification accelerated by an order of magnitude.
            </p>
          </div>
        </TechCard>

        <TechCard padding="22px" class="reading-quiz-card">
          <h4 class="q-title">According to paragraph 1, which of the following is true about the Cambrian explosion?</h4>
          <div class="options-list">
            <label v-for="(ro, rIdx) in readingOptions" :key="rIdx" class="option-item" :class="{ selected: selectedReadingOpt === rIdx }">
              <input v-model="selectedReadingOpt" type="radio" :value="rIdx" name="reading" />
              <span class="opt-text">{{ ro }}</span>
            </label>
          </div>
          <TechButton label="提交答案" small style="margin-top: 14px;" @click="handleQuizSubmit" />
        </TechCard>
      </div>
    </div>

    <!-- Section 4: Writing (学术写作) -->
    <div v-else class="writing-section">
      <div class="writing-grid">
        <TechCard padding="22px" class="essay-editor-card">
          <div class="prompt-badge-row">
            <TechBadge label="Writing for an Academic Discussion" color="var(--secondary)" />
            <span class="word-counter">字数统计: {{ wordCount }} 词 (建议 ≥ 120词)</span>
          </div>

          <p class="essay-prompt">
            Your professor is teaching a class on environmental policy. Write a post responding to the professor's question: "Should governments prioritize funding for public transportation or subsidies for electric vehicles?"
          </p>

          <textarea
            v-model="essayContent"
            class="essay-textarea"
            placeholder="在此键入您的学术观点论文（支持快捷拼写与语法即时检查）..."
          />

          <div class="essay-actions">
            <TechButton label="AI 智能全文精批" :icon="Sparkles" @click="handleEssayReview" />
          </div>
        </TechCard>

        <TechCard padding="22px" class="essay-feedback-card">
          <div class="sec-title-row">
            <CheckCircle2 class="sec-icon" style="color: var(--accent-green);" />
            <h4 class="sec-title">写作维度智能得分预测</h4>
          </div>

          <div class="writing-scores-list">
            <div class="w-score-item">
              <span class="w-dim">预估总得分</span>
              <span class="w-val" style="color: var(--primary);">4.5 / 5.0 (Band 8.0)</span>
            </div>
            <div class="w-score-item">
              <span class="w-dim">逻辑论证充分性</span>
              <span class="w-val" style="color: var(--accent-green);">Excellent</span>
            </div>
            <div class="w-score-item">
              <span class="w-dim">学术用词丰富度</span>
              <span class="w-val" style="color: var(--secondary);">High (8.5)</span>
            </div>
            <div class="w-score-item">
              <span class="w-dim">句式多样性与语法</span>
              <span class="w-val" style="color: var(--accent-cyan);">95% 正确</span>
            </div>
          </div>
        </TechCard>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import TechCard from '../components/common/TechCard.vue';
import TechBadge from '../components/common/TechBadge.vue';
import TechButton from '../components/common/TechButton.vue';
import {
  Mic,
  Headphones,
  BookOpen,
  PenTool,
  Sparkles,
  Play,
  Pause,
  CheckCircle2,
} from 'lucide-vue-next';

const activeSection = ref(0);

const examSections = [
  { name: '口语训练 (Speaking)', icon: Mic },
  { name: '听力训练 (Listening)', icon: Headphones },
  { name: '阅读专项 (Reading)', icon: BookOpen },
  { name: '学术写作 (Writing)', icon: PenTool },
];

// Speaking State
const isSpeakingRecording = ref(false);
function toggleSpeakingRec() {
  isSpeakingRecording.value = !isSpeakingRecording.value;
}

const speakingMetrics = [
  { label: '预估综合得分', score: '26 / 30', tag: 'Good', detail: '达到常春藤联盟推荐线', color: 'var(--primary)' },
  { label: '发音清晰度 (Pronunciation)', score: '88%', tag: '优', detail: '元音饱满，连读自然', color: 'var(--accent-green)' },
  { label: '语速流利度 (Fluency)', score: '92%', tag: '优', detail: '语速 135 wpm，无冗余迟疑', color: 'var(--accent-cyan)' },
  { label: '词汇语法多样性 (Lexical)', score: '85%', tag: '良好', detail: '高阶学术词汇覆盖 6 处', color: 'var(--secondary)' },
];

// Listening State
const isPlayingAudio = ref(false);
const selectedListeningOpt = ref(0);
const listeningOptions = [
  'A. To request an extension on a research paper assignment',
  'B. To clarify a specific concept introduced in the previous geology lecture',
  'C. To ask for a letter of recommendation for graduate school',
  'D. To inquire about internship opportunities at the local lab',
];

// Reading State
const selectedReadingOpt = ref(1);
const readingOptions = [
  'A. It occurred over a period of more than 100 million years.',
  'B. It was a rapid period where most major animal phyla emerged in the fossil record.',
  'C. It only affected single-celled organisms residing in shallow waters.',
  'D. It led to the mass extinction of complex multicellular organisms.',
];

// Writing State
const essayContent = ref(
  'From my perspective, governments should definitely prioritize public transportation infrastructure over electric vehicle subsidies. While electric cars do reduce tailpipe emissions, they do not resolve traffic congestion or urban sprawl. In contrast, well-funded subway systems and electric bus lines offer accessible mobility to all socioeconomic groups while minimizing overall carbon footprints.'
);

const wordCount = computed(() => {
  const text = essayContent.value.trim();
  if (!text) return 0;
  return text.split(/\s+/).length;
});

function handleQuizSubmit() {
  alert('答案提交成功！系统正在生成即时解析反馈。');
}

function handleEssayReview() {
  alert('AI 深度批改完成！词汇升级建议已同步更新。');
}
</script>

<style scoped>
.toefl-view {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  overflow-y: auto;
  height: 100%;
}

/* Header */
.header-section {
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
.exam-tabs {
  display: flex;
  gap: 8px;
  background: var(--surface);
  padding: 4px;
  border-radius: 10px;
  border: 1px solid var(--card-border);
}

.exam-tab {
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

.exam-tab:hover:not(.active) {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.04);
}

.exam-tab.active {
  background: var(--primary-gradient);
  color: var(--bg);
  box-shadow: 0 4px 12px rgba(0, 242, 254, 0.3);
}

.tab-icon {
  width: 15px;
  height: 15px;
}

/* Speaking */
.speaking-grid {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 18px;
}

.prompt-badge-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
}

.prep-timer, .audio-timer, .word-counter {
  font-size: 12px;
  color: var(--text-muted);
  font-family: monospace;
}

.speaking-question {
  font-size: 15px;
  color: var(--text-primary);
  line-height: 1.6;
  font-style: italic;
  padding: 14px;
  background: rgba(11, 16, 33, 0.6);
  border-left: 3px solid var(--primary);
  border-radius: 6px;
}

.recording-station {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 30px 0 10px 0;
  gap: 14px;
}

.record-mic-glow {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: var(--card-bg);
  border: 2px solid var(--primary);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.25s;
  box-shadow: 0 0 20px rgba(0, 242, 254, 0.2);
}

.record-mic-glow:hover {
  transform: scale(1.08);
  box-shadow: 0 0 30px rgba(0, 242, 254, 0.5);
}

.record-mic-glow.recording {
  border-color: var(--accent-red);
  background: rgba(255, 82, 82, 0.15);
  box-shadow: 0 0 30px rgba(255, 82, 82, 0.6);
  animation: pulseAnim 1.5s infinite;
}

.big-mic-icon {
  width: 32px;
  height: 32px;
  color: var(--primary);
}

.record-mic-glow.recording .big-mic-icon {
  color: var(--accent-red);
}

.rec-instruction {
  font-size: 12.5px;
  color: var(--text-secondary);
}

.speaking-waves {
  display: flex;
  gap: 3px;
  height: 20px;
  align-items: center;
}

.live-wave {
  width: 3px;
  height: 100%;
  background: var(--accent-red);
  border-radius: 2px;
  animation: waveBarAnim 0.8s infinite ease-in-out;
}

/* Evaluation Metrics */
.sec-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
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

.eval-metrics-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.metric-box {
  background: rgba(11, 16, 33, 0.6);
  padding: 12px;
  border-radius: 8px;
  border: 1px solid var(--card-border);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.m-label {
  font-size: 11px;
  color: var(--text-muted);
}

.m-score-row {
  display: flex;
  align-items: baseline;
  gap: 6px;
}

.m-score {
  font-size: 18px;
  font-weight: 700;
  font-family: monospace;
}

.m-tag {
  font-size: 11px;
  color: var(--text-secondary);
}

.m-detail {
  font-size: 10.5px;
  color: var(--text-muted);
}

.transcript-box {
  margin-top: 16px;
  padding: 12px;
  background: rgba(11, 16, 33, 0.5);
  border-radius: 8px;
  border: 1px solid var(--card-border);
}

.trans-title {
  font-size: 11.5px;
  color: var(--text-muted);
  font-weight: 600;
  display: block;
  margin-bottom: 6px;
}

.trans-text {
  font-size: 12.5px;
  color: var(--text-secondary);
  line-height: 1.6;
}

.highlight-cyan {
  color: var(--primary);
  font-weight: 600;
  text-decoration: underline;
}

/* Audio Player */
.audio-player-box {
  display: flex;
  align-items: center;
  gap: 16px;
  background: rgba(11, 16, 33, 0.7);
  padding: 16px;
  border-radius: 10px;
  border: 1px solid var(--card-border);
  margin-bottom: 20px;
}

.play-toggle-btn {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--primary-gradient);
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 0 14px rgba(0, 242, 254, 0.4);
  flex-shrink: 0;
}

.play-icon {
  width: 20px;
  height: 20px;
  color: var(--bg);
}

.audio-wave-visualizer {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 4px;
  height: 40px;
}

.audio-bar {
  flex: 1;
  background: var(--card-border);
  border-radius: 2px;
  transition: all 0.2s;
}

.audio-bar.playing {
  background: var(--primary);
  animation: waveBarAnim 1s infinite alternate;
}

/* Quiz questions */
.quiz-question-box {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.q-title {
  font-size: 14.5px;
  font-weight: 600;
  color: var(--text-primary);
  line-height: 1.4;
}

.options-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.option-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 8px;
  background: rgba(11, 16, 33, 0.5);
  border: 1px solid var(--card-border);
  cursor: pointer;
  font-size: 13px;
  color: var(--text-secondary);
  transition: all 0.2s;
}

.option-item:hover {
  border-color: var(--primary-dark);
}

.option-item.selected {
  background: rgba(0, 242, 254, 0.08);
  border-color: var(--primary);
  color: var(--text-primary);
}

/* Reading Dual */
.reading-dual-grid {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 18px;
}

.passage-content {
  margin-top: 14px;
  font-size: 13.5px;
  color: var(--text-secondary);
  line-height: 1.7;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* Writing */
.writing-grid {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 18px;
}

.essay-prompt {
  margin: 12px 0;
  font-size: 13.5px;
  color: var(--text-secondary);
  line-height: 1.5;
  background: rgba(11, 16, 33, 0.5);
  padding: 12px;
  border-radius: 6px;
  border-left: 3px solid var(--secondary);
}

.essay-textarea {
  width: 100%;
  height: 220px;
  background: rgba(11, 16, 33, 0.8);
  border: 1px solid var(--card-border);
  border-radius: 10px;
  padding: 14px;
  color: var(--text-primary);
  font-size: 13.5px;
  font-family: inherit;
  line-height: 1.6;
  resize: vertical;
  outline: none;
}

.essay-textarea:focus {
  border-color: var(--primary);
  box-shadow: 0 0 16px rgba(0, 242, 254, 0.2);
}

.essay-actions {
  margin-top: 12px;
  display: flex;
  justify-content: flex-end;
}

.writing-scores-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.w-score-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  background: rgba(11, 16, 33, 0.6);
  border: 1px solid var(--card-border);
  border-radius: 8px;
}

.w-dim {
  font-size: 13px;
  color: var(--text-secondary);
}

.w-val {
  font-size: 14px;
  font-weight: 700;
  font-family: monospace;
}
</style>
