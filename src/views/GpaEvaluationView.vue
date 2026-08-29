<template>
  <div class="gpa-view">
    <!-- Header -->
    <div class="page-header">
      <div>
        <h2 class="page-title">学生 GPA 综合素质评估档案</h2>
        <p class="page-subtitle">基于德育、出勤与学业成绩三维权重的动态 GPA 智能核算引擎</p>
      </div>
      <TechButton
        label="录入新学生档案"
        :icon="UserPlus"
        @click="openAddModal"
      />
    </div>

    <!-- Weight Formula Info Banner -->
    <TechCard padding="16px" bg-color="rgba(19, 27, 46, 0.7)">
      <div class="weights-bar">
        <div class="weight-chip">
          <span class="chip-title">德育素质考核</span>
          <span class="chip-rate" style="color: var(--primary);">权重 30%</span>
        </div>
        <span class="formula-plus">+</span>
        <div class="weight-chip">
          <span class="chip-title">考勤表现记录</span>
          <span class="chip-rate" style="color: var(--accent-green);">权重 20%</span>
        </div>
        <span class="formula-plus">+</span>
        <div class="weight-chip">
          <span class="chip-title">学期学业成绩</span>
          <span class="chip-rate" style="color: var(--secondary);">权重 50%</span>
        </div>
        <span class="formula-eq">=</span>
        <div class="formula-summary">
          <span class="formula-name">综合 GPA 积点</span>
          <span class="formula-rule">≥90: A+ (优) | ≥80: A (良) | ≥70: B (中)</span>
        </div>
      </div>
    </TechCard>

    <!-- Search & Filter Bar -->
    <div class="filter-row">
      <div class="search-box">
        <Search class="search-icon" />
        <input
          v-model="searchKeyword"
          type="text"
          class="search-input"
          placeholder="搜索学生姓名、学号或班级..."
        />
      </div>

      <div class="level-filters">
        <button
          v-for="lvl in levelFilters"
          :key="lvl"
          class="filter-pill"
          :class="{ active: selectedLevelFilter === lvl }"
          @click="selectedLevelFilter = lvl"
        >
          {{ lvl }}
        </button>
      </div>
    </div>

    <!-- Table Card -->
    <TechCard class="table-card" padding="0">
      <div class="table-responsive">
        <table class="gpa-table">
          <thead>
            <tr>
              <th>学号</th>
              <th>姓名</th>
              <th>所属班级</th>
              <th>德育 (30%)</th>
              <th>考勤 (20%)</th>
              <th>学业 (50%)</th>
              <th>综合 GPA</th>
              <th>等级</th>
              <th style="text-align: center;">操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="record in filteredRecords" :key="record.id" class="table-row">
              <td class="code-font">{{ record.studentId }}</td>
              <td class="name-col">
                <span class="student-name">{{ record.name }}</span>
              </td>
              <td class="text-secondary-col">{{ record.className }}</td>
              <td class="num-col">{{ record.moralScore }}</td>
              <td class="num-col">{{ record.attendanceScore }}</td>
              <td class="num-col">{{ record.academicScore }}</td>
              <td class="gpa-val-col">
                <span class="gpa-badge">{{ record.totalGpa.toFixed(1) }}</span>
              </td>
              <td>
                <TechBadge
                  :label="record.level"
                  :color="getLevelColor(record.totalGpa)"
                />
              </td>
              <td style="text-align: center;">
                <button class="edit-btn" @click="openEditModal(record)">
                  <Edit class="edit-icon" />
                  <span>调分/评估</span>
                </button>
              </td>
            </tr>

            <tr v-if="filteredRecords.length === 0">
              <td colspan="9" class="empty-tip">未查询到符合条件的学生档案记录</td>
            </tr>
          </tbody>
        </table>
      </div>
    </TechCard>

    <!-- Add / Edit Modal -->
    <TechDialog
      v-model="showModal"
      :title="isEditing ? '修改学生成绩与GPA' : '录入新学生GPA档案'"
      :icon="isEditing ? Edit : UserPlus"
    >
      <div class="modal-form">
        <div class="form-row-2">
          <div class="form-item">
            <label>学生姓名</label>
            <input v-model="formData.name" type="text" class="modal-input" placeholder="输入姓名" />
          </div>
          <div class="form-item">
            <label>学生学号</label>
            <input v-model="formData.studentId" type="text" class="modal-input" placeholder="例如 20260106" />
          </div>
        </div>

        <div class="form-item">
          <label>班级信息</label>
          <input v-model="formData.className" type="text" class="modal-input" placeholder="例如 高二示范1班" />
        </div>

        <div class="form-row-3">
          <div class="form-item">
            <label>德育考核 (30%)</label>
            <input v-model.number="formData.moralScore" type="number" class="modal-input" min="0" max="100" />
          </div>
          <div class="form-item">
            <label>出勤考勤 (20%)</label>
            <input v-model.number="formData.attendanceScore" type="number" class="modal-input" min="0" max="100" />
          </div>
          <div class="form-item">
            <label>学业成绩 (50%)</label>
            <input v-model.number="formData.academicScore" type="number" class="modal-input" min="0" max="100" />
          </div>
        </div>

        <!-- Real-time Preview -->
        <div class="preview-box">
          <span class="prev-title">实时核算结果:</span>
          <span class="prev-gpa">GPA: {{ computedPreviewGpa }}</span>
          <TechBadge :label="computedPreviewLevel" :color="getLevelColor(computedPreviewGpa)" />
        </div>
      </div>

      <template #actions>
        <TechButton label="取消" variant="outline" small @click="showModal = false" />
        <TechButton label="保存生效" small @click="saveRecord" />
      </template>
    </TechDialog>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useAppStateStore } from '../stores/appState';
import TechCard from '../components/common/TechCard.vue';
import TechBadge from '../components/common/TechBadge.vue';
import TechButton from '../components/common/TechButton.vue';
import TechDialog from '../components/common/TechDialog.vue';
import {
  UserPlus,
  Search,
  Edit,
} from 'lucide-vue-next';

const appState = useAppStateStore();
const searchKeyword = ref('');
const selectedLevelFilter = ref('全部等级');

const levelFilters = ['全部等级', '优秀 (A+)', '良好 (A)', '中等 (B)', '合格 (C)'];

const filteredRecords = computed(() => {
  return appState.gpaRecords.filter((record) => {
    // Search match
    const kw = searchKeyword.value.trim().toLowerCase();
    const matchesKw =
      !kw ||
      record.name.toLowerCase().includes(kw) ||
      record.studentId.toLowerCase().includes(kw) ||
      record.className.toLowerCase().includes(kw);

    // Level filter
    const matchesLevel =
      selectedLevelFilter.value === '全部等级' ||
      record.level.includes(selectedLevelFilter.value.replace(/\s+/g, ''));

    return matchesKw && matchesLevel;
  });
});

function getLevelColor(gpa) {
  if (gpa >= 90) return 'var(--accent-green)';
  if (gpa >= 80) return 'var(--primary)';
  if (gpa >= 70) return 'var(--accent-orange)';
  return 'var(--text-muted)';
}

// Modal Form State
const showModal = ref(false);
const isEditing = ref(false);
const editingId = ref(null);

const formData = ref({
  name: '',
  studentId: '',
  className: '高二示范1班',
  moralScore: 90,
  attendanceScore: 95,
  academicScore: 90,
});

const computedPreviewGpa = computed(() => {
  const m = Number(formData.value.moralScore) || 0;
  const a = Number(formData.value.attendanceScore) || 0;
  const ac = Number(formData.value.academicScore) || 0;
  return Number(((m * 0.3) + (a * 0.2) + (ac * 0.5)).toFixed(1));
});

const computedPreviewLevel = computed(() => {
  const s = computedPreviewGpa.value;
  if (s >= 90) return '优秀 (A+)';
  if (s >= 80) return '良好 (A)';
  if (s >= 70) return '中等 (B)';
  return '合格 (C)';
});

function openAddModal() {
  isEditing.value = false;
  editingId.value = null;
  formData.value = {
    name: '',
    studentId: `2026010${appState.gpaRecords.length + 1}`,
    className: '高二示范1班',
    moralScore: 92,
    attendanceScore: 96,
    academicScore: 90,
  };
  showModal.value = true;
}

function openEditModal(record) {
  isEditing.value = true;
  editingId.value = record.id;
  formData.value = {
    name: record.name,
    studentId: record.studentId,
    className: record.className,
    moralScore: record.moralScore,
    attendanceScore: record.attendanceScore,
    academicScore: record.academicScore,
  };
  showModal.value = true;
}

function saveRecord() {
  if (!formData.value.name) {
    alert('请输入学生姓名');
    return;
  }
  if (isEditing.value && editingId.value) {
    appState.updateStudentGpa(
      editingId.value,
      formData.value.moralScore,
      formData.value.attendanceScore,
      formData.value.academicScore
    );
  } else {
    appState.addStudentGpa(formData.value);
  }
  showModal.value = false;
}
</script>

<style scoped>
.gpa-view {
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

/* Weights Bar */
.weights-bar {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}

.weight-chip {
  display: flex;
  flex-direction: column;
  padding: 6px 12px;
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 8px;
}

.chip-title {
  font-size: 11px;
  color: var(--text-muted);
}

.chip-rate {
  font-size: 13px;
  font-weight: 700;
}

.formula-plus, .formula-eq {
  font-size: 16px;
  font-weight: 700;
  color: var(--text-muted);
}

.formula-summary {
  display: flex;
  flex-direction: column;
  margin-left: 6px;
}

.formula-name {
  font-size: 13px;
  font-weight: 700;
  color: var(--primary);
}

.formula-rule {
  font-size: 11px;
  color: var(--text-muted);
}

/* Filter Row */
.filter-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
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

.level-filters {
  display: flex;
  gap: 6px;
}

.filter-pill {
  padding: 6px 12px;
  border-radius: 6px;
  border: 1px solid var(--card-border);
  background: var(--surface);
  color: var(--text-secondary);
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;
}

.filter-pill:hover {
  color: var(--text-primary);
  border-color: var(--primary-dark);
}

.filter-pill.active {
  background: rgba(0, 242, 254, 0.12);
  border-color: var(--primary);
  color: var(--primary);
  font-weight: 600;
}

/* Table */
.table-card {
  overflow: hidden;
}

.table-responsive {
  overflow-x: auto;
}

.gpa-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

.gpa-table th {
  background: rgba(28, 39, 68, 0.6);
  padding: 14px 16px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--text-secondary);
  border-bottom: 1px solid var(--card-border);
  white-space: nowrap;
}

.gpa-table td {
  padding: 12px 16px;
  font-size: 13px;
  border-bottom: 1px solid rgba(38, 53, 86, 0.5);
  color: var(--text-primary);
}

.table-row:hover {
  background: rgba(0, 242, 254, 0.03);
}

.code-font {
  font-family: monospace;
  color: var(--text-muted);
}

.student-name {
  font-weight: 600;
  color: var(--text-primary);
}

.text-secondary-col {
  color: var(--text-secondary);
}

.num-col {
  font-family: monospace;
  color: var(--text-secondary);
}

.gpa-badge {
  font-size: 14px;
  font-weight: 700;
  color: var(--primary);
  font-family: monospace;
}

.edit-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  border-radius: 6px;
  border: 1px solid var(--card-border);
  background: rgba(255, 255, 255, 0.04);
  color: var(--text-secondary);
  font-size: 11.5px;
  cursor: pointer;
  transition: all 0.2s;
}

.edit-btn:hover {
  border-color: var(--primary);
  color: var(--primary);
  background: rgba(0, 242, 254, 0.08);
}

.edit-icon {
  width: 12px;
  height: 12px;
}

.empty-tip {
  text-align: center;
  padding: 30px;
  color: var(--text-muted);
  font-size: 13px;
}

/* Modal Form */
.modal-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.form-row-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.form-row-3 {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 10px;
}

.form-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-item label {
  font-size: 12px;
  color: var(--text-secondary);
  font-weight: 500;
}

.modal-input {
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 8px;
  padding: 8px 12px;
  color: var(--text-primary);
  font-size: 13px;
  outline: none;
}

.modal-input:focus {
  border-color: var(--primary);
  box-shadow: 0 0 10px rgba(0, 242, 254, 0.2);
}

.preview-box {
  margin-top: 6px;
  padding: 12px;
  border-radius: 8px;
  background: rgba(0, 242, 254, 0.08);
  border: 1px dashed var(--primary);
  display: flex;
  align-items: center;
  gap: 14px;
}

.prev-title {
  font-size: 12px;
  color: var(--text-muted);
}

.prev-gpa {
  font-size: 15px;
  font-weight: 700;
  color: var(--primary);
  font-family: monospace;
}
</style>
