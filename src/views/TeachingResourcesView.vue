<template>
  <div class="resources-view">
    <!-- Header -->
    <div class="page-header">
      <div>
        <h2 class="page-title">全校数字教学资源中心</h2>
        <p class="page-subtitle">汇聚全校学科微课视频、名师精品课件、实验指导书与历年真题库</p>
      </div>
      <TechButton label="上传教学资源包" :icon="Upload" @click="handleUpload" />
    </div>

    <!-- Filter & Search Bar -->
    <div class="filter-bar-row">
      <div class="category-pills">
        <button
          v-for="cat in categories"
          :key="cat"
          class="cat-btn"
          :class="{ active: selectedCategory === cat }"
          @click="selectedCategory = cat"
        >
          {{ cat }}
        </button>
      </div>

      <div class="search-box">
        <Search class="search-icon" />
        <input
          v-model="searchQuery"
          type="text"
          class="search-input"
          placeholder="搜索课件名称、主讲名师或关键字..."
        />
      </div>
    </div>

    <!-- Resources Grid -->
    <div class="resources-grid">
      <TechCard
        v-for="(res, idx) in filteredResources"
        :key="idx"
        class="resource-card"
        padding="18px"
        clickable
      >
        <div class="res-header">
          <div class="file-type-badge" :style="{ color: res.typeColor, background: `${res.typeColor}22` }">
            <component :is="res.icon" class="type-icon" />
            <span>{{ res.format }}</span>
          </div>
          <TechBadge :label="res.subject" color="var(--primary)" />
        </div>

        <h3 class="res-title">{{ res.title }}</h3>
        <p class="res-desc">{{ res.description }}</p>

        <div class="res-meta-row">
          <span class="res-author">上传者: {{ res.author }}</span>
          <span class="res-size">{{ res.size }}</span>
        </div>

        <div class="res-actions-row">
          <div class="res-stats">
            <Download class="stat-icon" />
            <span>{{ res.downloads }} 次下载</span>
          </div>
          <TechButton label="立即下载" :icon="DownloadCloud" small @click.stop="handleDownload(res)" />
        </div>
      </TechCard>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import TechCard from '../components/common/TechCard.vue';
import TechBadge from '../components/common/TechBadge.vue';
import TechButton from '../components/common/TechButton.vue';
import {
  Upload,
  Search,
  Video,
  FileText,
  FileSpreadsheet,
  Layers,
  Download,
  DownloadCloud,
} from 'lucide-vue-next';

const selectedCategory = ref('全部');
const searchQuery = ref('');

const categories = ['全部', '物理学科', '英语课程', '数学模型', '化学实验', '国际考练', '教师教案'];

const resources = [
  {
    title: '高二物理《法拉第电磁感应定律》名师公开课微视频 (4K全高清)',
    subject: '物理学科',
    format: 'MP4 4K',
    icon: Video,
    typeColor: 'var(--primary)',
    author: '张正平 特级教师',
    size: '840 MB',
    downloads: 1420,
    description: '包含双角度板书高清推流与同步随堂测验解答课件，适合分校翻转课堂授课。',
  },
  {
    title: '托福高频学科词汇与长难句精讲精练电子教案 (2026最新版)',
    subject: '英语课程',
    format: 'PDF 文档',
    icon: FileText,
    typeColor: 'var(--accent-green)',
    author: 'Sarah Jenkins 外教组',
    size: '42 MB',
    downloads: 2310,
    description: '归纳高频自然科学与文史哲学术背景核心词组，配随堂原声音频索引。',
  },
  {
    title: '立体几何截面与二面角向量求法全真思维导图课件',
    subject: '数学模型',
    format: 'PPTX 演示',
    icon: Layers,
    typeColor: 'var(--secondary)',
    author: '陆国华 名师工作室',
    size: '68 MB',
    downloads: 980,
    description: '高三一轮复习必备课件，包含3D动态旋转几何体模型脚本。',
  },
  {
    title: '高考化学电化学原电池与电解池综合实验指导手册',
    subject: '化学实验',
    format: 'DOCX 讲义',
    icon: FileSpreadsheet,
    typeColor: 'var(--accent-orange)',
    author: '陈敏 特级化学教研组',
    size: '18 MB',
    downloads: 850,
    description: '标准实验室实操注意事项、数字化传感器数据采集图谱与历年失分点归纳。',
  },
  {
    title: '雅思学术类大作文Band 8+高分范文与评分标准语料库',
    subject: '国际考练',
    format: 'PDF 电子书',
    icon: FileText,
    typeColor: 'var(--accent-cyan)',
    author: '王雅思 考官组',
    size: '35 MB',
    downloads: 1890,
    description: '涵盖教育、科技、环境、全球化六大母题写作模板与AI精改前后对比。',
  },
  {
    title: '三个课堂远程互动标准化教学组织与教案范例指南',
    subject: '教师教案',
    format: 'PDF 手册',
    icon: FileText,
    typeColor: 'var(--accent-purple)',
    author: '智慧校园教务处',
    size: '12 MB',
    downloads: 3200,
    description: '规范专递课堂主讲端与听讲端互动频次、点名连线标准以及课后AI报告应用规范。',
  },
];

const filteredResources = computed(() => {
  return resources.filter((res) => {
    const matchesCat =
      selectedCategory.value === '全部' || res.subject === selectedCategory.value;
    const kw = searchQuery.value.trim().toLowerCase();
    const matchesKw =
      !kw ||
      res.title.toLowerCase().includes(kw) ||
      res.author.toLowerCase().includes(kw) ||
      res.description.toLowerCase().includes(kw);
    return matchesCat && matchesKw;
  });
});

function handleUpload() {
  alert('打开资源上传中心：支持多文件拖拽秒传与自动转码。');
}

function handleDownload(res) {
  alert(`开始下载资源：${res.title}`);
}
</script>

<style scoped>
.resources-view {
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

/* Filter Row */
.filter-bar-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
}

.category-pills {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.cat-btn {
  padding: 6px 12px;
  border-radius: 6px;
  border: 1px solid var(--card-border);
  background: var(--surface);
  color: var(--text-secondary);
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;
}

.cat-btn:hover {
  color: var(--text-primary);
  border-color: var(--primary-dark);
}

.cat-btn.active {
  background: rgba(0, 242, 254, 0.12);
  border-color: var(--primary);
  color: var(--primary);
  font-weight: 600;
}

.search-box {
  width: 320px;
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--surface);
  border: 1px solid var(--card-border);
  padding: 8px 12px;
  border-radius: 8px;
}

.search-box:focus-within {
  border-color: var(--primary);
  box-shadow: 0 0 12px rgba(0, 242, 254, 0.2);
}

.search-icon {
  width: 16px;
  height: 16px;
  color: var(--text-muted);
}

.search-input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: var(--text-primary);
  font-size: 13px;
}

/* Grid */
.resources-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 16px;
}

.resource-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.res-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.file-type-badge {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 4px;
}

.type-icon {
  width: 14px;
  height: 14px;
}

.res-title {
  font-size: 14.5px;
  font-weight: 600;
  color: var(--text-primary);
  line-height: 1.4;
  height: 40px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.res-desc {
  font-size: 12px;
  color: var(--text-muted);
  line-height: 1.5;
  height: 36px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.res-meta-row {
  display: flex;
  justify-content: space-between;
  font-size: 11.5px;
  color: var(--text-muted);
  margin-top: 4px;
}

.res-actions-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 8px;
  padding-top: 10px;
  border-top: 1px solid var(--card-border);
}

.res-stats {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 11.5px;
  color: var(--text-secondary);
}

.stat-icon {
  width: 13px;
  height: 13px;
  color: var(--text-muted);
}
</style>
