import { defineStore } from 'pinia';
import { ref } from 'vue';
import { UserRoles, StudentGpaRecord } from '../models/userRole';

export const useAppStateStore = defineStore('appState', () => {
  // Navigation State
  const currentNavIndex = ref(0);

  function setNavIndex(index) {
    currentNavIndex.value = index;
  }

  // User Role State
  const currentRole = ref(UserRoles.admin);
  const isLoggedIn = ref(true);

  function switchRole(roleKey) {
    if (UserRoles[roleKey]) {
      currentRole.value = UserRoles[roleKey];
    } else if (roleKey && roleKey.key && UserRoles[roleKey.key]) {
      currentRole.value = roleKey;
    }
  }

  function logout() {
    isLoggedIn.value = false;
  }

  function login(roleKey = 'admin') {
    switchRole(roleKey);
    isLoggedIn.value = true;
    currentNavIndex.value = 0;
  }

  // Interactive Remote Classroom Focus State
  const isStudentFocused = ref(false);
  const focusedStudentName = ref('李小明');
  const isRecording = ref(false);

  function toggleStudentFocus(name = '李小明') {
    if (isStudentFocused.value && focusedStudentName.value === name) {
      isStudentFocused.value = false;
    } else {
      isStudentFocused.value = true;
      focusedStudentName.value = name;
    }
  }

  function toggleRecording() {
    isRecording.value = !isRecording.value;
  }

  // Active Teaching Application Mode
  const activeTeachingMode = ref('智慧课堂');

  function setTeachingMode(mode) {
    activeTeachingMode.value = mode;
  }

  // Mock GPA Records List (1:1 from Flutter)
  const gpaRecords = ref([
    new StudentGpaRecord({
      id: '1',
      name: '李华',
      studentId: '20260101',
      className: '高二示范1班',
      moralScore: 95.0,
      attendanceScore: 98.0,
      academicScore: 92.5,
    }),
    new StudentGpaRecord({
      id: '2',
      name: '张婷婷',
      studentId: '20260102',
      className: '高二示范1班',
      moralScore: 90.0,
      attendanceScore: 95.0,
      academicScore: 96.0,
    }),
    new StudentGpaRecord({
      id: '3',
      name: '陈王伟',
      studentId: '20260103',
      className: '高二示范2班',
      moralScore: 88.0,
      attendanceScore: 92.0,
      academicScore: 85.0,
    }),
    new StudentGpaRecord({
      id: '4',
      name: '林美惠',
      studentId: '20260104',
      className: '高一双语班',
      moralScore: 96.0,
      attendanceScore: 100.0,
      academicScore: 94.0,
    }),
    new StudentGpaRecord({
      id: '5',
      name: '刘浩宇',
      studentId: '20260105',
      className: '高三冲刺1班',
      moralScore: 85.0,
      attendanceScore: 90.0,
      academicScore: 89.0,
    }),
  ]);

  function updateStudentGpa(id, moral, attendance, academic) {
    const idx = gpaRecords.value.findIndex(r => r.id === id);
    if (idx !== -1) {
      const old = gpaRecords.value[idx];
      gpaRecords.value[idx] = new StudentGpaRecord({
        id: old.id,
        name: old.name,
        studentId: old.studentId,
        className: old.className,
        moralScore: moral,
        attendanceScore: attendance,
        academicScore: academic,
      });
    }
  }

  function addStudentGpa(data) {
    const newRecord = new StudentGpaRecord({
      id: String(Date.now()),
      name: data.name,
      studentId: data.studentId,
      className: data.className,
      moralScore: data.moralScore,
      attendanceScore: data.attendanceScore,
      academicScore: data.academicScore,
    });
    gpaRecords.value.unshift(newRecord);
  }

  // System Stats
  const todayCoursesCount = ref(18);
  const activeLiveRooms = ref(6);
  const totalStudents = ref(1420);
  const totalTeachers = ref(98);

  return {
    currentNavIndex,
    setNavIndex,
    currentRole,
    isLoggedIn,
    switchRole,
    logout,
    login,
    isStudentFocused,
    focusedStudentName,
    isRecording,
    toggleStudentFocus,
    toggleRecording,
    activeTeachingMode,
    setTeachingMode,
    gpaRecords,
    updateStudentGpa,
    addStudentGpa,
    todayCoursesCount,
    activeLiveRooms,
    totalStudents,
    totalTeachers,
  };
});
