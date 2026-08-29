<template>
  <div class="three-classrooms-view">
    <!-- Page Header & Tab Bar -->
    <div class="header-section">
      <div class="page-titles">
        <h2 class="page-title">“三个课堂” 优质资源共享体系</h2>
        <p class="page-subtitle">落实国家“专递课堂”、“名师课堂”、“名校网络课堂”常态化按需应用</p>
      </div>

      <!-- Tech Tabs -->
      <div class="tech-tabs-bar">
        <button
          v-for="(tab, idx) in tabs"
          :key="idx"
          class="tech-tab-btn"
          :class="{ active: activeTab === idx }"
          @click="activeTab = idx"
        >
          <component :is="tab.icon" class="tab-icon" />
          <span>{{ tab.name }}</span>
          <TechBadge v-if="tab.count" :label="tab.count" color="var(--primary)" />
        </button>
      </div>
    </div>

    <!-- Info Banner -->
    <TechCard class="info-banner" padding="16px" bg-color="rgba(28, 39, 68, 0.6)">
      <div class="banner-inner">
        <div class="banner-icon-box">
          <component :is="currentTabInfo.icon" class="banner-icon" />
        </div>
        <div class="banner-texts">
          <h4 class="banner-title">{{ currentTabInfo.title }}</h4>
          <p class="banner-desc">{{ currentTabInfo.desc }}</p>
        </div>
      </div>
    </TechCard>

    <!-- Classroom Cards Grid -->
    <div class="cards-grid">
      <TechCard
        v-for="(course, idx) in currentCourses"
        :key="idx"
        class="classroom-card"
        padding="0"
        clickable
      >
        <!-- Card Cover Banner -->
        <div class="card-cover">
          <div class="cover-backdrop" :style="{ background: course.gradient }">
            <component :is="course.icon" class="cover-big-icon" />
          </div>
          <div class="cover-overlay">
            <TechBadge :label="course.status" :color="course.statusColor" />
            <span class="cover-spec">{{ course.spec }}</span>
          </div>
        </div>

        <!-- Card Content -->
        <div class="card-body">
          <div class="card-subject-row">
            <span class="subject-tag">{{ course.subject }}</span>
            <span class="grade-tag">{{ course.grade }}</span>
          </div>

          <h3 class="course-title">{{ course.title }}</h3>

          <div class="teacher-school-row">
            <UserCheck class="info-icon" />
            <span class="teacher-name">{{ course.teacher }}</span>
            <span class="school-name">（{{ course.school }}）</span>
          </div>

          <div class="audience-row">
            <Users class="info-icon" />
            <span class="audience-text">同步班级: {{ course.targetClasses }}</span>
          </div>

          <div class="card-actions">
            <span class="student-count">{{ course.onlineCount }} 人在学</span>
            <TechButton
              label="进入远程教室"
              :icon="Cast"
              small
              @click.stop="enterRoom(course)"
            />
          </div>
        </div>
      </TechCard>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useAppStateStore } from '../stores/appState';
import TechCard from '../components/common/TechCard.vue';
import TechBadge from '../components/common/TechBadge.vue';
import TechButton from '../components/common/TechButton.vue';
import {
  Video,
  Award,
  Building2,
  Cast,
  Users,
  UserCheck,
  Atom,
  Languages,
  Binary,
  Microscope,
  Palette,
  Music,
} from 'lucide-vue-next';

const appState = useAppStateStore();
const activeTab = ref(0);

const tabs = [
  { name: '专递课堂 (同步授课)', icon: Video, count: '4 门' },
  { name: '名师课堂 (协同研修)', icon: Award, count: '3 门' },
  { name: '名校网络课堂 (共享开放)', icon: Building2, count: '2 门' },
];

const tabInfoList = [
  {
    title: '专递课堂 (Delivery Classroom)',
    desc: '针对农村及薄弱校缺乏师资的现状，由示范校优秀教师主讲，实现多所分校远程同步互动上课与教研答疑。',
    icon: Video,
  },
  {
    title: '名师课堂 (Master Teacher Classroom)',
    desc: '聚焦特级教师与骨干名师网络工作室，开展跨校联合示范观摩，提升青年教师教学素养与教研水平。',
    icon: Award,
  },
  {
    title: '名校网络课堂 (Elite School Network)',
    desc: '汇聚省市级顶尖重点中学全学科全套优质微课与数字化教学资源，支持课前翻转与课后自主探究。',
    icon: Building2,
  },
];

const currentTabInfo = computed(() => tabInfoList[activeTab.value]);

// Course Data for each Tab
const coursesData = [
  // 专递课堂 (Tab 0)
  [
    {
      title: '高二物理：电磁感应与法拉第定律综合应用',
      subject: '物理',
      grade: '高二年级',
      teacher: '张正平 特级教师',
      school: '杭州第二中学',
      targetClasses: '淳安二中、开化示范高中',
      status: '实时互动授课中',
      statusColor: 'var(--accent-green)',
      spec: '5G 超清互动',
      onlineCount: 148,
      gradient: 'linear-gradient(135deg, #1A365D 0%, #2A4365 100%)',
      icon: Atom,
    },
    {
      title: '高一英语：学术论文写作与托福词汇拓展',
      subject: '英语',
      grade: '高一年级',
      teacher: 'Sarah Jenkins 国际外教',
      school: '外国语实验示范学校',
      targetClasses: '第一附属中学双语班',
      status: '互动中 (学生提问)',
      statusColor: 'var(--primary)',
      spec: '双语同步互动',
      onlineCount: 92,
      gradient: 'linear-gradient(135deg, #312E81 0%, #4338CA 100%)',
      icon: Languages,
    },
    {
      title: '高三数学：空间解析几何高频模型精讲',
      subject: '数学',
      grade: '高三年级',
      teacher: '陆国华 省骨干名师',
      school: '学军中学',
      targetClasses: '永嘉实验高中精进班',
      status: '随堂测试中',
      statusColor: 'var(--accent-orange)',
      spec: '答题板实时回传',
      onlineCount: 165,
      gradient: 'linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%)',
      icon: Binary,
    },
    {
      title: '高二化学：电解质溶液离子浓度大小排序技巧',
      subject: '化学',
      grade: '高二年级',
      teacher: '陈敏 特级教师',
      school: '镇海中学',
      targetClasses: '舟山海岛联合网络班',
      status: '准备开课 (10分钟后)',
      statusColor: 'var(--accent-purple)',
      spec: '4K 直播接入',
      onlineCount: 110,
      gradient: 'linear-gradient(135deg, #064E3B 0%, #047857 100%)',
      icon: Microscope,
    },
  ],

  // 名师课堂 (Tab 1)
  [
    {
      title: '特级名师工作坊：基于探究式学习的课堂架构设计',
      subject: '教学教研',
      grade: '跨校教师',
      teacher: '王建平 教授/名师工作室领衔人',
      school: '师范大学附属中学',
      targetClasses: '全区骨干教师在线研讨室',
      status: '名师主讲中',
      statusColor: 'var(--accent-green)',
      spec: '多地画音协同',
      onlineCount: 320,
      gradient: 'linear-gradient(135deg, #581C87 0%, #7E22CE 100%)',
      icon: Award,
    },
    {
      title: '美术与科技：三维数字雕塑与生成式设计实践',
      subject: '美育艺术',
      grade: '初高中通修',
      teacher: '林雅琴 名优教师',
      school: '美术学院附中',
      targetClasses: '乡村美育浸润各班',
      status: '实操示范中',
      statusColor: 'var(--primary)',
      spec: '双路白板推流',
      onlineCount: 88,
      gradient: 'linear-gradient(135deg, #831843 0%, #BE185D 100%)',
      icon: Palette,
    },
    {
      title: '古琴与中国音乐通识：高山流水的时代美学',
      subject: '音乐艺术',
      grade: '全校拓展',
      teacher: '赵清和 音乐教研组长',
      school: '实验艺术中学',
      targetClasses: '跨区美育共享课堂',
      status: '直播录制中',
      statusColor: 'var(--accent-red)',
      spec: '高保真音频流',
      onlineCount: 142,
      gradient: 'linear-gradient(135deg, #701A75 0%, #A21CAF 100%)',
      icon: Music,
    },
  ],

  // 名校网络课堂 (Tab 2)
  [
    {
      title: '名校精品开放课：微积分初步与高等数学衔接',
      subject: '高等衔接',
      grade: '拔尖创新班',
      teacher: '清华附中特级数学组',
      school: '清华大学附属中学',
      targetClasses: '全校自主选学',
      status: '资源已开放',
      statusColor: 'var(--primary)',
      spec: '微课+习题库',
      onlineCount: 520,
      gradient: 'linear-gradient(135deg, #0F172A 0%, #334155 100%)',
      icon: Binary,
    },
    {
      title: '生命科学前沿：基因编辑技术与生物伦理大讨论',
      subject: '生物前沿',
      grade: '高中选修',
      teacher: '北京四中名师教研组',
      school: '北京第四中学',
      targetClasses: '开放式研讨组',
      status: '互动讨论中',
      statusColor: 'var(--accent-green)',
      spec: 'AI 知识点图谱',
      onlineCount: 388,
      gradient: 'linear-gradient(135deg, #042F2E 0%, #115E59 100%)',
      icon: Microscope,
    },
  ],
];

const currentCourses = computed(() => coursesData[activeTab.value] || []);

function enterRoom(course) {
  appState.setTeachingMode(course.title);
  appState.setNavIndex(2); // navigate to Remote Classroom
}
</script>

<style scoped>
.three-classrooms-view {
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
  align-items: flex-end;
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

/* Tabs Bar */
.tech-tabs-bar {
  display: flex;
  gap: 8px;
  background: var(--surface);
  padding: 4px;
  border-radius: 10px;
  border: 1px solid var(--card-border);
}

.tech-tab-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 8px;
  border: none;
  background: transparent;
  color: var(--text-secondary);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  font-family: inherit;
}

.tech-tab-btn:hover:not(.active) {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.04);
}

.tech-tab-btn.active {
  background: var(--primary-gradient);
  color: var(--bg);
  box-shadow: 0 4px 12px rgba(0, 242, 254, 0.35);
}

.tab-icon {
  width: 16px;
  height: 16px;
}

/* Info Banner */
.info-banner {
  border-left: 4px solid var(--primary);
}

.banner-inner {
  display: flex;
  align-items: center;
  gap: 16px;
}

.banner-icon-box {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  background: rgba(0, 242, 254, 0.15);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.banner-icon {
  width: 22px;
  height: 22px;
  color: var(--primary);
}

.banner-title {
  font-size: 14.5px;
  font-weight: 700;
  color: var(--text-primary);
}

.banner-desc {
  font-size: 12.5px;
  color: var(--text-secondary);
  margin-top: 2px;
}

/* Cards Grid */
.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 16px;
}

.classroom-card {
  display: flex;
  flex-direction: column;
}

.card-cover {
  height: 110px;
  position: relative;
  overflow: hidden;
}

.cover-backdrop {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0.9;
}

.cover-big-icon {
  width: 64px;
  height: 64px;
  color: rgba(255, 255, 255, 0.15);
}

.cover-overlay {
  position: absolute;
  top: 10px;
  left: 12px;
  right: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.cover-spec {
  font-size: 10.5px;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(4px);
  padding: 2px 8px;
  border-radius: 4px;
  color: var(--text-primary);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.card-body {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}

.card-subject-row {
  display: flex;
  gap: 6px;
}

.subject-tag {
  font-size: 10.5px;
  font-weight: 700;
  color: var(--primary);
  background: rgba(0, 242, 254, 0.1);
  padding: 2px 6px;
  border-radius: 4px;
  border: 1px solid rgba(0, 242, 254, 0.3);
}

.grade-tag {
  font-size: 10.5px;
  color: var(--text-muted);
  background: rgba(255, 255, 255, 0.05);
  padding: 2px 6px;
  border-radius: 4px;
}

.course-title {
  font-size: 14px;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.4;
  height: 40px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.teacher-school-row,
.audience-row {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--text-secondary);
}

.info-icon {
  width: 14px;
  height: 14px;
  color: var(--text-muted);
  flex-shrink: 0;
}

.teacher-name {
  color: var(--text-primary);
  font-weight: 600;
}

.school-name {
  color: var(--text-muted);
  font-size: 11px;
}

.audience-text {
  color: var(--text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.card-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 6px;
  padding-top: 10px;
  border-top: 1px solid var(--card-border);
}

.student-count {
  font-size: 11.5px;
  color: var(--text-muted);
  font-family: monospace;
}
</style>
