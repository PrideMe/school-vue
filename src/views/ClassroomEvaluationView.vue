<template>
  <div class="evaluation-view">
    <!-- Header -->
    <div class="page-header">
      <div>
        <h2 class="page-title">课堂AI多维综合评价报告</h2>
        <p class="page-subtitle">基于计算机视觉抬头率、语音分析与随堂答题大数据的智能教学质检</p>
      </div>
      <TechBadge label="课后即时生成 • 报告已归档" color="var(--accent-green)" />
    </div>

    <!-- Top 4 Metric Cards -->
    <div class="metric-grid">
      <TechCard v-for="(metric, idx) in topMetrics" :key="idx" padding="18px">
        <div class="metric-content">
          <span class="metric-title">{{ metric.title }}</span>
          <div class="metric-val-row">
            <span class="metric-val" :style="{ color: metric.color }">{{ metric.value }}</span>
            <span class="metric-sub-tag">{{ metric.sub }}</span>
          </div>
          <span class="metric-hint">{{ metric.hint }}</span>
        </div>
      </TechCard>
    </div>

    <!-- Middle Split: Progress Breakdown & Radar -->
    <div class="middle-split-grid">
      <!-- Left: Indicators Breakdown -->
      <TechCard padding="22px" class="progress-card">
        <div class="section-title-box">
          <BarChart3 class="sec-icon" />
          <h3 class="sec-title">教学行为细分维度指标 (AI 评分)</h3>
        </div>

        <div class="progress-list">
          <div v-for="item in indicatorList" :key="item.name" class="indicator-row">
            <div class="indicator-info">
              <span class="ind-name">{{ item.name }}</span>
              <span class="ind-score">{{ item.score }}分</span>
            </div>
            <div class="ind-track">
              <div class="ind-fill" :style="{ width: `${item.score}%`, background: item.color }" />
            </div>
            <span class="ind-eval">{{ item.eval }}</span>
          </div>
        </div>
      </TechCard>

      <!-- Right: AI Radar -->
      <TechCard padding="22px" class="radar-card">
        <div class="section-title-box">
          <Radar class="sec-icon" />
          <h3 class="sec-title">师生互动与课堂效能雷达</h3>
        </div>

        <div class="radar-center">
          <TechRadarChart
            :categories="['教师启发度', '学生参与度', '数字白板使用', '目标达成率', '课堂专注力']"
            :values="[0.91, 0.93, 0.96, 0.95, 0.89]"
            :size="260"
            color="var(--primary)"
          />
        </div>

        <div class="radar-insight">
          <Sparkles class="sparkle-icon" />
          <p>
            综合评价：本堂课采用双向互动模式，学生抬头率超过 <strong>93%</strong>，重点概念测验通过率高达 <strong>88.6%</strong>，达到优质示范课标准。
          </p>
        </div>
      </TechCard>
    </div>

    <!-- Bottom: S-T Behavior Timeline & AI Recommendation -->
    <div class="bottom-analysis-grid">
      <!-- Left: ST Chart -->
      <TechCard padding="20px">
        <div class="section-title-box">
          <PieChart class="sec-icon" />
          <h3 class="sec-title">S-T (师生行为) 时间分布分析</h3>
        </div>
        <div class="st-bar-container">
          <div class="st-bar">
            <div class="st-seg teacher-seg" style="width: 62%;">教师讲解 62%</div>
            <div class="st-seg student-seg" style="width: 28%;">生生探究 28%</div>
            <div class="st-seg quiz-seg" style="width: 10%;">随堂评测 10%</div>
          </div>
          <div class="st-legend">
            <span><span class="lg-dot" style="background: var(--primary);" /> 教师主导讲授 (62%)</span>
            <span><span class="lg-dot" style="background: var(--accent-green);" /> 学生互动/发言 (28%)</span>
            <span><span class="lg-dot" style="background: var(--secondary);" /> 随堂互动练习 (10%)</span>
          </div>
        </div>
      </TechCard>

      <!-- Right: AI Guidance -->
      <TechCard padding="20px">
        <div class="section-title-box">
          <CheckCircle2 class="sec-icon" style="color: var(--accent-green);" />
          <h3 class="sec-title">智能教研改进建议</h3>
        </div>
        <ul class="suggestion-list">
          <li>建议在课程第25-30分钟难度较高段落，适当增加1次小组微讨论以维持专注度。</li>
          <li>电子白板推流板书结构清晰，已自动归档为「精品微课教案」并同步至资源库。</li>
          <li>后排示范端学生（如开化高中2班）提问互动率较上周环比提升 12.8%。</li>
        </ul>
      </TechCard>
    </div>
  </div>
</template>

<script setup>
import TechCard from '../components/common/TechCard.vue';
import TechBadge from '../components/common/TechBadge.vue';
import TechRadarChart from '../components/common/TechRadarChart.vue';
import {
  BarChart3,
  Radar,
  Sparkles,
  PieChart,
  CheckCircle2,
} from 'lucide-vue-next';

const topMetrics = [
  {
    title: '课程综合得分',
    value: '94.8',
    sub: '优秀 (A+级)',
    hint: '超越全区 96% 远程示范课',
    color: 'var(--primary)',
  },
  {
    title: '学生平均参与度',
    value: '92.5%',
    sub: '活跃度高',
    hint: '全班均分对比 +4.2%',
    color: 'var(--accent-green)',
  },
  {
    title: '师生实时互动次数',
    value: '48 次',
    sub: '深度交互',
    hint: '涵盖举手/点名/全班抢答',
    color: 'var(--secondary)',
  },
  {
    title: '随堂测验正确率',
    value: '88.6%',
    sub: '达成度优秀',
    hint: '148 名学生全部提交',
    color: 'var(--accent-orange)',
  },
];

const indicatorList = [
  { name: '教学目标达成度', score: 95, color: 'var(--primary)', eval: '极佳 (A+)' },
  { name: '启发式师生互动深度', score: 91, color: 'var(--accent-green)', eval: '优秀 (A)' },
  { name: '智慧教学工具融合度', score: 96, color: 'var(--secondary)', eval: '极佳 (A+)' },
  { name: '全班专注与抬头率', score: 93, color: 'var(--accent-cyan)', eval: '优异 (A)' },
  { name: '重点难点突破成效', score: 89, color: 'var(--accent-orange)', eval: '良好 (B+)' },
];
</script>

<style scoped>
.evaluation-view {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  overflow-y: auto;
  height: 100%;
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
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

/* Metric Cards */
.metric-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.metric-content {
  display: flex;
  flex-direction: column;
}

.metric-title {
  font-size: 12.5px;
  color: var(--text-secondary);
}

.metric-val-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin: 6px 0 4px 0;
}

.metric-val {
  font-size: 26px;
  font-weight: 700;
  font-family: monospace;
}

.metric-sub-tag {
  font-size: 11px;
  color: var(--text-muted);
  font-weight: 600;
}

.metric-hint {
  font-size: 11px;
  color: var(--text-muted);
}

/* Middle Split */
.middle-split-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 18px;
}

.section-title-box {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
}

.sec-icon {
  width: 18px;
  height: 18px;
  color: var(--primary);
}

.sec-title {
  font-size: 14.5px;
  font-weight: 600;
  color: var(--text-primary);
}

.progress-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.indicator-row {
  display: flex;
  align-items: center;
  gap: 14px;
}

.indicator-info {
  width: 140px;
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: var(--text-secondary);
}

.ind-score {
  color: var(--text-primary);
  font-weight: 600;
  font-family: monospace;
}

.ind-track {
  flex: 1;
  height: 8px;
  background: var(--card-border);
  border-radius: 4px;
  overflow: hidden;
}

.ind-fill {
  height: 100%;
  border-radius: 4px;
  transition: width 0.6s ease;
}

.ind-eval {
  width: 70px;
  text-align: right;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--primary);
}

.radar-center {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px 0;
}

.radar-insight {
  margin-top: 10px;
  padding: 10px 14px;
  border-radius: 8px;
  background: rgba(0, 242, 254, 0.06);
  border: 1px solid rgba(0, 242, 254, 0.2);
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 12px;
  color: var(--text-secondary);
  line-height: 1.5;
}

.sparkle-icon {
  width: 18px;
  height: 18px;
  color: var(--primary);
  flex-shrink: 0;
  margin-top: 2px;
}

/* Bottom Grid */
.bottom-analysis-grid {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 18px;
}

.st-bar-container {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.st-bar {
  display: flex;
  height: 32px;
  border-radius: 6px;
  overflow: hidden;
  font-size: 11px;
  font-weight: 600;
}

.teacher-seg {
  background: var(--primary);
  color: var(--bg);
  display: flex;
  align-items: center;
  justify-content: center;
}

.student-seg {
  background: var(--accent-green);
  color: var(--bg);
  display: flex;
  align-items: center;
  justify-content: center;
}

.quiz-seg {
  background: var(--secondary);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
}

.st-legend {
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: var(--text-muted);
}

.lg-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.suggestion-list {
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 12.5px;
  color: var(--text-secondary);
  line-height: 1.5;
}
</style>
