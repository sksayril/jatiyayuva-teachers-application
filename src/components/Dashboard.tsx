import { useEffect, useState } from 'react';
import { 
  TrendingUp, 
  Users, 
  Calendar, 
  Clock, 
  BookOpen, 
  Bell, 
  CheckCircle, 
  AlertCircle,
  GraduationCap,
  Building2
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { api, DashboardSummary } from '../services/api';
import {
  Skeleton,
  SkeletonStatCard,
  SkeletonChart,
  SkeletonHeader,
  SkeletonList,
} from './Skeleton';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

export default function Dashboard() {
  const { token } = useAuth();
  const [dashboardData, setDashboardData] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      if (!token) return;
      
      try {
        setLoading(true);
        const response = await api.getDashboardSummary(token);
        if (response.success && response.data) {
          setDashboardData(response.data);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [token]);

  if (loading) {
    return (
      <div className="space-y-6">
        <SkeletonHeader />
        
        {/* Teacher & Branch Info Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-blue-500 to-teal-500 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <Skeleton variant="circular" width={24} height={24} className="bg-white/20" />
              <Skeleton variant="text" width="40%" height={24} className="bg-white/20" />
            </div>
            <div className="space-y-2">
              <Skeleton variant="text" width="60%" height={20} className="bg-white/20" />
              <Skeleton variant="text" width="50%" height={16} className="bg-white/20" />
              <Skeleton variant="text" width="70%" height={16} className="bg-white/20" />
              <Skeleton variant="text" width="55%" height={16} className="bg-white/20" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <Skeleton variant="circular" width={24} height={24} className="bg-white/20" />
              <Skeleton variant="text" width="40%" height={24} className="bg-white/20" />
            </div>
            <div className="space-y-2">
              <Skeleton variant="text" width="60%" height={20} className="bg-white/20" />
              <Skeleton variant="text" width="50%" height={16} className="bg-white/20" />
            </div>
          </div>
        </div>

        {/* Stats Cards Skeleton */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <SkeletonStatCard key={i} />
          ))}
        </div>

        {/* Charts Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SkeletonChart />
          <SkeletonChart />
        </div>

        {/* Today's Classes & Upcoming Classes Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <Skeleton variant="text" width="40%" height={24} className="mb-4" />
            <SkeletonList />
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <Skeleton variant="text" width="40%" height={24} className="mb-4" />
            <SkeletonList />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl">
          <p className="font-medium">Error loading dashboard</p>
          <p className="text-sm mt-1">{error}</p>
        </div>
      </div>
    );
  }

  if (!dashboardData) {
    return null;
  }

  const attendanceChartData = [
    { name: 'Present', value: dashboardData.todayAttendance.present, color: '#10b981' },
    { name: 'Absent', value: dashboardData.todayAttendance.absent, color: '#ef4444' },
    { name: 'Late', value: dashboardData.todayAttendance.late, color: '#f59e0b' },
  ];

  const weeklyHoursData = dashboardData.graphData.map((item) => ({
    day: item.dayName.substring(0, 3),
    hours: item.hours,
    present: item.present,
  }));

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'CLASS_REMINDER':
        return <Calendar className="w-5 h-5 text-blue-500" />;
      case 'UPCOMING_EXAM':
        return <AlertCircle className="w-5 h-5 text-amber-500" />;
      default:
        return <Bell className="w-5 h-5 text-gray-500" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'HIGH':
        return 'border-l-red-500 bg-red-50';
      case 'MEDIUM':
        return 'border-l-amber-500 bg-amber-50';
      case 'LOW':
        return 'border-l-blue-500 bg-blue-50';
      default:
        return 'border-l-gray-500 bg-gray-50';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-500 mt-1">
          Welcome back, {dashboardData.teacher.name}!
        </p>
      </div>

      {/* Teacher & Branch Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-teal-500 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <GraduationCap className="w-6 h-6" />
            <h2 className="text-xl font-bold">Teacher Info</h2>
          </div>
          <div className="space-y-2">
            <p className="text-lg font-semibold">{dashboardData.teacher.name}</p>
            <p className="text-sm opacity-90">ID: {dashboardData.teacher.teacherId}</p>
            <p className="text-sm opacity-90">{dashboardData.teacher.email}</p>
            <p className="text-sm opacity-90">{dashboardData.teacher.mobile}</p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <Building2 className="w-6 h-6" />
            <h2 className="text-xl font-bold">Branch Info</h2>
          </div>
          <div className="space-y-2">
            <p className="text-lg font-semibold">{dashboardData.branch.name}</p>
            <p className="text-sm opacity-90">Code: {dashboardData.branch.code}</p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-500">Today's Attendance</span>
            <Users className="w-5 h-5 text-blue-500" />
          </div>
          <div className="flex items-end justify-between">
            <span className="text-3xl font-bold text-gray-800">
              {dashboardData.todayAttendance.attendancePercentage}%
            </span>
            <span className="text-sm text-gray-500">
              {dashboardData.todayAttendance.present}/{dashboardData.todayAttendance.totalStudents}
            </span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-500">This Week Hours</span>
            <Clock className="w-5 h-5 text-teal-500" />
          </div>
          <div className="flex items-end justify-between">
            <span className="text-3xl font-bold text-gray-800">
              {dashboardData.thisWeekHours}h
            </span>
            <TrendingUp className="w-5 h-5 text-teal-500" />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-500">My Attendance</span>
            <CheckCircle className="w-5 h-5 text-green-500" />
          </div>
          <div className="flex items-end justify-between">
            <span className="text-3xl font-bold text-gray-800">
              {dashboardData.myAttendance.attendancePercentage}%
            </span>
            <span className="text-sm text-gray-500">
              {dashboardData.myAttendance.thisWeek.present}/{dashboardData.myAttendance.thisWeek.totalDays}
            </span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-500">Today's Classes</span>
            <Calendar className="w-5 h-5 text-purple-500" />
          </div>
          <div className="flex items-end justify-between">
            <span className="text-3xl font-bold text-gray-800">
              {dashboardData.todayClasses.length}
            </span>
            <span className="text-sm text-gray-500">classes</span>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Hours Chart */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Weekly Hours</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={weeklyHoursData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="hours" fill="#3b82f6" name="Hours" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Today's Attendance Pie Chart */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Today's Attendance</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={attendanceChartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {attendanceChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            <div>
              <p className="text-2xl font-bold text-green-600">{dashboardData.todayAttendance.present}</p>
              <p className="text-xs text-gray-500">Present</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-red-600">{dashboardData.todayAttendance.absent}</p>
              <p className="text-xs text-gray-500">Absent</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-amber-600">{dashboardData.todayAttendance.late}</p>
              <p className="text-xs text-gray-500">Late</p>
            </div>
          </div>
        </div>
      </div>

      {/* Today's Classes & Upcoming Classes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Classes */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-500" />
            Today's Classes
          </h2>
          {dashboardData.todayClasses.length > 0 ? (
            <div className="space-y-3">
              {dashboardData.todayClasses.map((classItem, index) => (
                <div
                  key={index}
                  className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-semibold text-gray-800">{classItem.batchName}</p>
                      <p className="text-sm text-gray-600">{classItem.courseName}</p>
                    </div>
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-lg text-xs font-medium">
                      {classItem.timeSlot}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {classItem.weekdays.map((day, i) => (
                      <span
                        key={i}
                        className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                      >
                        {day}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">No classes scheduled for today</p>
          )}
        </div>

        {/* Upcoming Classes */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-teal-500" />
            Upcoming Classes
          </h2>
          {dashboardData.upcomingClasses.length > 0 ? (
            <div className="space-y-3">
              {dashboardData.upcomingClasses.map((classItem, index) => (
                <div
                  key={index}
                  className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-semibold text-gray-800">{classItem.batchName}</p>
                      <p className="text-sm text-gray-600">{classItem.courseName}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-800">{classItem.dayName}</p>
                      <p className="text-xs text-gray-500">{classItem.date}</p>
                    </div>
                  </div>
                  <span className="bg-teal-100 text-teal-700 px-3 py-1 rounded-lg text-xs font-medium inline-block mt-2">
                    {classItem.timeSlot}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">No upcoming classes</p>
          )}
        </div>
      </div>

      {/* Assigned Courses & Batches */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Assigned Courses */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-purple-500" />
            Assigned Courses
          </h2>
          {dashboardData.assignedCourses.length > 0 ? (
            <div className="space-y-2">
              {dashboardData.assignedCourses.map((course) => (
                <div
                  key={course.id}
                  className="flex items-center justify-between p-3 bg-purple-50 rounded-xl"
                >
                  <span className="font-medium text-gray-800">{course.name}</span>
                  <span className="text-xs bg-purple-200 text-purple-700 px-2 py-1 rounded">
                    {course.category}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">No courses assigned</p>
          )}
        </div>

        {/* Assigned Batches */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-indigo-500" />
            Assigned Batches
          </h2>
          {dashboardData.assignedBatches.length > 0 ? (
            <div className="space-y-2">
              {dashboardData.assignedBatches.map((batch) => (
                <div
                  key={batch.id}
                  className="p-3 bg-indigo-50 rounded-xl"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-800">{batch.name}</span>
                    <span className="text-xs bg-indigo-200 text-indigo-700 px-2 py-1 rounded">
                      {batch.timeSlot}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {batch.weekdays.map((day, i) => (
                      <span
                        key={i}
                        className="text-xs bg-white text-indigo-600 px-2 py-1 rounded"
                      >
                        {day}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">No batches assigned</p>
          )}
        </div>
      </div>

      {/* Notifications */}
      {dashboardData.notifications.length > 0 && (
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Bell className="w-5 h-5 text-amber-500" />
            Notifications
          </h2>
          <div className="space-y-3">
            {dashboardData.notifications.map((notification, index) => (
              <div
                key={index}
                className={`border-l-4 rounded-r-xl p-4 ${getPriorityColor(notification.priority)}`}
              >
                <div className="flex items-start gap-3">
                  {getNotificationIcon(notification.type)}
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">{notification.message}</p>
                    {notification.batches && notification.batches.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {notification.batches.map((batch, i) => (
                          <span
                            key={i}
                            className="bg-white text-blue-700 px-2 py-1 rounded text-xs font-medium"
                          >
                            {batch}
                          </span>
                        ))}
                      </div>
                    )}
                    {notification.exams && notification.exams.length > 0 && (
                      <div className="mt-2 space-y-1">
                        {notification.exams.map((exam, i) => (
                          <div key={i} className="text-sm text-gray-600">
                            <span className="font-medium">{exam.name}</span> - {exam.type} -{' '}
                            {new Date(exam.date).toLocaleDateString()}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Attendance Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl p-6 text-white shadow-lg">
          <h2 className="text-xl font-bold mb-4">This Week Attendance</h2>
          <div className="space-y-3">
            <div className="bg-white/10 backdrop-blur rounded-xl p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm opacity-90">Present Days</span>
                <span className="text-lg font-bold">
                  {dashboardData.myAttendance.thisWeek.present}/{dashboardData.myAttendance.thisWeek.totalDays}
                </span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <div
                  className="bg-white rounded-full h-2"
                  style={{
                    width: `${(dashboardData.myAttendance.thisWeek.present / dashboardData.myAttendance.thisWeek.totalDays) * 100}%`,
                  }}
                ></div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-4">
              <div className="flex justify-between items-center">
                <span className="text-sm opacity-90">Total Hours</span>
                <span className="text-lg font-bold">{dashboardData.myAttendance.thisWeek.totalHours}h</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-6 text-white shadow-lg">
          <h2 className="text-xl font-bold mb-4">This Month Attendance</h2>
          <div className="space-y-3">
            <div className="bg-white/10 backdrop-blur rounded-xl p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm opacity-90">Present Days</span>
                <span className="text-lg font-bold">
                  {dashboardData.myAttendance.thisMonth.present}/{dashboardData.myAttendance.thisMonth.totalDays}
                </span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <div
                  className="bg-white rounded-full h-2"
                  style={{
                    width: `${(dashboardData.myAttendance.thisMonth.present / dashboardData.myAttendance.thisMonth.totalDays) * 100}%`,
                  }}
                ></div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-4">
              <div className="flex justify-between items-center">
                <span className="text-sm opacity-90">Total Hours</span>
                <span className="text-lg font-bold">{dashboardData.myAttendance.thisMonth.totalHours}h</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
