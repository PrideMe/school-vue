export const UserRoles = {
  admin: {
    key: 'admin',
    title: '系统管理员',
    code: 'Admin',
    description: '全权管理校园、用户配置与监控',
  },
  teacher: {
    key: 'teacher',
    title: '特级教师',
    code: 'Teacher',
    description: '创建远程课程、智能互动与评估',
  },
  student: {
    key: 'student',
    title: '示范班学生',
    code: 'Student',
    description: '参与三课堂互动、GPA查看与英语训练',
  },
  inspector: {
    key: 'inspector',
    title: '巡课督导员',
    code: 'Inspector',
    description: '多路画图实时巡课与教学评价',
  },
};

export class StudentGpaRecord {
  constructor({ id, name, studentId, className, moralScore, attendanceScore, academicScore }) {
    this.id = id;
    this.name = name;
    this.studentId = studentId;
    this.className = className;
    this.moralScore = Number(moralScore) || 0;
    this.attendanceScore = Number(attendanceScore) || 0;
    this.academicScore = Number(academicScore) || 0;
  }

  get totalGpa() {
    return Number(((this.moralScore * 0.3) + (this.attendanceScore * 0.2) + (this.academicScore * 0.5)).toFixed(1));
  }

  get level() {
    const score = this.totalGpa;
    if (score >= 90) return '优秀 (A+)';
    if (score >= 80) return '良好 (A)';
    if (score >= 70) return '中等 (B)';
    return '合格 (C)';
  }
}
