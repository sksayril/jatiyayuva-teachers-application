// const API_BASE_URL = 'https://7cvccltb-3000.inc1.devtunnels.ms';
const API_BASE_URL = 'https://api.memarijatiyayuva.live';

export interface LoginRequest {
  email?: string;
  teacherId?: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  data?: {
    token: string;
    role: string;
    branchId: string;
    teacherId: string;
    name: string;
    email: string;
    assignedBatches: string[];
  };
}

export interface LogoutResponse {
  success: boolean;
  message: string;
}

export interface DashboardSummary {
  teacher: {
    _id: string;
    teacherId: string;
    name: string;
    email: string;
    mobile: string;
  };
  branch: {
    _id: string;
    name: string;
    code: string;
  };
  todayClasses: Array<{
    batchId: string;
    batchName: string;
    timeSlot: string;
    courseId: string;
    courseName: string;
    weekdays: string[];
  }>;
  upcomingClasses: Array<{
    date: string;
    dayName: string;
    batchId: string;
    batchName: string;
    timeSlot: string;
    courseId: string;
    courseName: string;
  }>;
  assignedCourses: Array<{
    id: string;
    name: string;
    category: string;
  }>;
  assignedBatches: Array<{
    id: string;
    name: string;
    timeSlot: string;
    weekdays: string[];
  }>;
  todayAttendance: {
    total: number;
    present: number;
    absent: number;
    late: number;
    totalStudents: number;
    attendancePercentage: number;
  };
  myAttendance: {
    thisWeek: {
      totalDays: number;
      present: number;
      absent: number;
      totalHours: number;
    };
    thisMonth: {
      totalDays: number;
      present: number;
      absent: number;
      totalHours: number;
    };
    attendancePercentage: number;
  };
  thisWeekHours: number;
  graphData: Array<{
    date: string;
    dayName: string;
    present: number;
    absent: number;
    hours: number;
  }>;
  notifications: Array<{
    type: string;
    message: string;
    batches?: string[];
    exams?: Array<{
      name: string;
      type: string;
      date: string;
    }>;
    priority: string;
  }>;
}

export interface DashboardResponse {
  success: boolean;
  data: DashboardSummary;
}

export interface AttendanceRecord {
  _id: string;
  date: string;
  status: 'Present' | 'Absent' | 'Late';
  timeSlot?: string;
  checkIn?: string;
  checkOut?: string;
  method: 'QR' | 'MANUAL';
  hours: number;
  createdAt: string;
  updatedAt: string;
}

export interface AttendanceStatistics {
  overall: {
    totalDays: number;
    present: number;
    absent: number;
    late: number;
    totalHours: number;
    percentage: number;
  };
  thisWeek: {
    totalDays: number;
    present: number;
    absent: number;
    totalHours: number;
    percentage: number;
  };
  thisMonth: {
    totalDays: number;
    present: number;
    absent: number;
    totalHours: number;
    percentage: number;
  };
}

export interface AttendanceResponse {
  success: boolean;
  data: {
    attendance: AttendanceRecord[];
    statistics: AttendanceStatistics;
    pagination: {
      page: number;
      limit: number;
      total: number;
      pages: number;
    };
  };
}

export interface AttendanceQueryParams {
  startDate?: string;
  endDate?: string;
  page?: number;
  limit?: number;
}

export interface TeacherProfile {
  teacher: {
    _id: string;
    teacherId: string;
    name: string;
    email: string;
    mobile: string;
    isActive: boolean;
    imageUrl?: string;
    idCardUrl?: string;
    createdAt: string;
  };
  branch: {
    _id: string;
    name: string;
    code: string;
    contactNumber: string;
    addresses: Array<{
      areaname: string;
      city: string;
      pincode: string;
      location: {
        latitude: number;
        longitude: number;
      };
    }>;
  };
  assignedBatches: Array<{
    _id: string;
    name: string;
    timeSlot: string;
    weekdays: string[];
    course: {
      id: string;
      name: string;
      category: string;
    };
    isActive: boolean;
  }>;
  assignedCourses: Array<{
    id: string;
    name: string;
    category: string;
    duration: string;
  }>;
  totalStudents: number;
  todayAttendance?: {
    status: string;
    checkIn: string;
    checkOut?: string;
    timeSlot: string;
    method: string;
    hours: number;
  };
  attendance: {
    overall: {
      totalDays: number;
      present: number;
      absent: number;
      late: number;
      totalHours: number;
      percentage: number;
    };
    thisWeek: {
      totalDays: number;
      present: number;
      absent: number;
      totalHours: number;
      percentage: number;
    };
    thisMonth: {
      totalDays: number;
      present: number;
      absent: number;
      totalHours: number;
      percentage: number;
    };
    recentAttendance: Array<{
      date: string;
      status: string;
      checkIn: string;
      checkOut?: string;
      timeSlot: string;
      method: string;
      hours: number;
    }>;
  };
  salary?: {
    salaryType: string;
    salaryRate: number;
    currentMonthClasses: number;
    currentMonthSalary: number;
    estimatedSalary: number;
  };
  upcomingExams: Array<{
    _id: string;
    examName: string;
    examType: string;
    examDate: string;
    batch: {
      id: string;
      name: string;
    };
    course: {
      id: string;
      name: string;
    };
    maxMarks: number;
    passingMarks: number;
  }>;
}

export interface ProfileResponse {
  success: boolean;
  data: TeacherProfile;
}

export const api = {
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const response = await fetch(`${API_BASE_URL}/api/teacher/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Login failed');
    }

    return data;
  },

  async logout(token: string): Promise<LogoutResponse> {
    const response = await fetch(`${API_BASE_URL}/api/teacher/logout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Logout failed');
    }

    return data;
  },

  async getDashboardSummary(token: string): Promise<DashboardResponse> {
    const response = await fetch(`${API_BASE_URL}/api/teacher/dashboard/summary`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch dashboard data');
    }

    return data;
  },

  async getMyAttendance(
    token: string,
    params?: AttendanceQueryParams
  ): Promise<AttendanceResponse> {
    const queryParams = new URLSearchParams();
    if (params?.startDate) queryParams.append('startDate', params.startDate);
    if (params?.endDate) queryParams.append('endDate', params.endDate);
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());

    const url = `${API_BASE_URL}/api/teacher/attendance/my${
      queryParams.toString() ? `?${queryParams.toString()}` : ''
    }`;

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch attendance data');
    }

    return data;
  },

  async getMyProfile(token: string): Promise<ProfileResponse> {
    const response = await fetch(`${API_BASE_URL}/api/teacher/profile`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch profile data');
    }

    return data;
  },
};
