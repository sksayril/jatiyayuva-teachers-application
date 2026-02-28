import { useEffect, useState } from 'react';
import {
  User,
  Mail,
  Phone,
  Building2,
  MapPin,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  GraduationCap,
  Users,
  DollarSign,
  QrCode,
  UserCheck,
  Award,
  BookOpen,
  CreditCard,
  Download,
  Eye,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme, Theme } from '../contexts/ThemeContext';
import { api, TeacherProfile } from '../services/api';
import {
  SkeletonHeader,
  SkeletonCard,
  SkeletonStatCard,
} from './Skeleton';
import { Palette } from 'lucide-react';

export default function Profile() {
  const { token } = useAuth();
  const { theme, setTheme } = useTheme();
  const [profileData, setProfileData] = useState<TeacherProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!token) return;

      try {
        setLoading(true);
        setError(null);
        const response = await api.getMyProfile(token);
        if (response.success && response.data) {
          setProfileData(response.data);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load profile');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [token]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Present':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'Absent':
        return <XCircle className="w-5 h-5 text-red-500" />;
      case 'Late':
        return <Clock className="w-5 h-5 text-amber-500" />;
      default:
        return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Present':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'Absent':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'Late':
        return 'bg-amber-100 text-amber-700 border-amber-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getMethodBadge = (method: string) => {
    return method === 'QR' ? (
      <span className="flex items-center gap-1 text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
        <QrCode className="w-3 h-3" />
        QR
      </span>
    ) : (
      <span className="flex items-center gap-1 text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">
        <UserCheck className="w-3 h-3" />
        Manual
      </span>
    );
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <SkeletonHeader />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <SkeletonCard />
          </div>
          <div className="lg:col-span-2">
            <SkeletonCard />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => (
            <SkeletonStatCard key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl">
          <p className="font-medium">Error loading profile</p>
          <p className="text-sm mt-1">{error}</p>
        </div>
      </div>
    );
  }

  if (!profileData) {
    return null;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">My Profile</h1>
        <p className="text-gray-500 mt-1">View and manage your profile information</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Profile Info */}
        <div className="lg:col-span-1 space-y-6">
          {/* Teacher Card */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex flex-col items-center mb-6">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-teal-500 flex items-center justify-center mb-4 shadow-lg">
                {profileData.teacher.imageUrl ? (
                  <img
                    src={profileData.teacher.imageUrl}
                    alt={profileData.teacher.name}
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  <User className="w-16 h-16 text-white" />
                )}
              </div>
              <h2 className="text-2xl font-bold text-gray-800">{profileData.teacher.name}</h2>
              <p className="text-sm text-gray-500 mt-1">ID: {profileData.teacher.teacherId}</p>
              <span
                className={`mt-2 px-3 py-1 rounded-full text-xs font-medium ${
                  profileData.teacher.isActive
                    ? 'bg-green-100 text-green-700'
                    : 'bg-red-100 text-red-700'
                }`}
              >
                {profileData.teacher.isActive ? 'Active' : 'Inactive'}
              </span>
            </div>

            <div className="space-y-4 border-t border-gray-200 pt-4">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gray-400" />
                <span className="text-sm text-gray-700">{profileData.teacher.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gray-400" />
                <span className="text-sm text-gray-700">{profileData.teacher.mobile}</span>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-gray-400" />
                <span className="text-sm text-gray-700">
                  Joined: {formatDate(profileData.teacher.createdAt)}
                </span>
              </div>
            </div>
          </div>

          {/* Theme Selection */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <Palette className="w-5 h-5 text-purple-500" />
              <h3 className="text-lg font-bold text-gray-800">Theme Settings</h3>
            </div>
            <p className="text-sm text-gray-500 mb-4">Choose your preferred theme color</p>
            <div className="grid grid-cols-2 gap-3">
              {(['blue', 'orange', 'black', 'purple'] as Theme[]).map((themeOption) => {
                const themeColors = {
                  blue: 'from-blue-500 to-teal-500',
                  orange: 'from-orange-500 to-amber-500',
                  black: 'from-gray-800 to-gray-600',
                  purple: 'from-purple-500 to-pink-500',
                };
                return (
                  <button
                    key={themeOption}
                    onClick={() => setTheme(themeOption)}
                    className={`relative p-4 rounded-xl border-2 transition-all ${
                      theme === themeOption
                        ? 'border-gray-800 shadow-lg scale-105'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div
                      className={`w-full h-12 rounded-lg bg-gradient-to-r ${themeColors[themeOption]} ${
                        theme === themeOption ? 'ring-2 ring-offset-2 ring-gray-800' : ''
                      }`}
                    />
                    <p className="mt-2 text-sm font-medium text-gray-700 capitalize text-center">
                      {themeOption}
                    </p>
                    {theme === themeOption && (
                      <div className="absolute top-2 right-2">
                        <CheckCircle className="w-5 h-5 text-white drop-shadow-lg" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ID Card Section */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <CreditCard className="w-5 h-5 text-indigo-500" />
              <h3 className="text-lg font-bold text-gray-800">ID Card</h3>
            </div>
            {profileData.teacher.idCardUrl ? (
              <div className="space-y-4">
                <div className="relative group">
                  <div className="overflow-hidden rounded-xl border-2 border-gray-200 bg-gray-50">
                    <img
                      src={profileData.teacher.idCardUrl}
                      alt="ID Card"
                      className="w-full h-auto object-contain transition-transform group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-opacity rounded-xl flex items-center justify-center">
                    <button
                      onClick={() => window.open(profileData.teacher.idCardUrl, '_blank')}
                      className="opacity-0 group-hover:opacity-100 transition-opacity bg-white rounded-full p-3 shadow-lg hover:scale-110 transform"
                      title="View Full Size"
                    >
                      <Eye className="w-5 h-5 text-gray-800" />
                    </button>
                  </div>
                </div>
                <div className="flex gap-2">
                  <a
                    href={profileData.teacher.idCardUrl}
                    download
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-indigo-500 text-white rounded-xl font-medium hover:bg-indigo-600 transition"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download</span>
                  </a>
                  <button
                    onClick={() => window.open(profileData.teacher.idCardUrl, '_blank')}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition"
                  >
                    <Eye className="w-4 h-4" />
                    <span>View</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-xl flex items-center justify-center">
                  <CreditCard className="w-12 h-12 text-gray-400" />
                </div>
                <p className="text-sm text-gray-500">No ID card uploaded</p>
              </div>
            )}
          </div>

          {/* Branch Info */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <Building2 className="w-5 h-5 text-purple-500" />
              <h3 className="text-lg font-bold text-gray-800">Branch Information</h3>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500">Branch Name</p>
                <p className="font-semibold text-gray-800">{profileData.branch.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Branch Code</p>
                <p className="font-semibold text-gray-800">{profileData.branch.code}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Contact</p>
                <p className="font-semibold text-gray-800">{profileData.branch.contactNumber}</p>
              </div>
              {profileData.branch.addresses.length > 0 && (
                <div>
                  <p className="text-sm text-gray-500 mb-2">Address</p>
                  {profileData.branch.addresses.map((address, index) => (
                    <div key={index} className="flex items-start gap-2 text-sm text-gray-700">
                      <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                      <div>
                        <p>{address.areaname}, {address.city}</p>
                        <p className="text-xs text-gray-500">PIN: {address.pincode}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column - Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-6 text-white shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm opacity-90">Overall Attendance</span>
                <CheckCircle className="w-5 h-5" />
              </div>
              <p className="text-4xl font-bold mb-2">{profileData.attendance.overall.percentage.toFixed(1)}%</p>
              <div className="text-sm opacity-90">
                {profileData.attendance.overall.present}/{profileData.attendance.overall.totalDays} days
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl p-6 text-white shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm opacity-90">Total Students</span>
                <Users className="w-5 h-5" />
              </div>
              <p className="text-4xl font-bold mb-2">{profileData.totalStudents}</p>
              <div className="text-sm opacity-90">Assigned students</div>
            </div>

            {profileData.salary && (
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 text-white shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm opacity-90">This Month Salary</span>
                  <DollarSign className="w-5 h-5" />
                </div>
                <p className="text-4xl font-bold mb-2">₹{profileData.salary.currentMonthSalary.toLocaleString()}</p>
                <div className="text-sm opacity-90">
                  {profileData.salary.currentMonthClasses} classes
                </div>
              </div>
            )}
          </div>

          {/* Today's Attendance */}
          {profileData.todayAttendance && (
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-500" />
                Today's Attendance
              </h3>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-3">
                  {getStatusIcon(profileData.todayAttendance.status)}
                  <div>
                    <p className="font-semibold text-gray-800">{profileData.todayAttendance.status}</p>
                    <p className="text-sm text-gray-500">{profileData.todayAttendance.timeSlot}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">Check In</p>
                  <p className="font-semibold text-gray-800">
                    {formatTime(profileData.todayAttendance.checkIn)}
                  </p>
                  {profileData.todayAttendance.checkOut && (
                    <>
                      <p className="text-sm text-gray-500 mt-2">Check Out</p>
                      <p className="font-semibold text-gray-800">
                        {formatTime(profileData.todayAttendance.checkOut)}
                      </p>
                    </>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">Hours</p>
                  <p className="font-semibold text-gray-800">{profileData.todayAttendance.hours}h</p>
                  {getMethodBadge(profileData.todayAttendance.method)}
                </div>
              </div>
            </div>
          )}

          {/* Assigned Courses */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-purple-500" />
              Assigned Courses
            </h3>
            {profileData.assignedCourses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {profileData.assignedCourses.map((course) => (
                  <div
                    key={course.id}
                    className="p-4 bg-purple-50 rounded-xl border border-purple-200"
                  >
                    <p className="font-semibold text-gray-800">{course.name}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-xs bg-purple-200 text-purple-700 px-2 py-1 rounded">
                        {course.category}
                      </span>
                      <span className="text-xs text-gray-500">{course.duration}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4">No courses assigned</p>
            )}
          </div>

          {/* Assigned Batches */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-indigo-500" />
              Assigned Batches
            </h3>
            {profileData.assignedBatches.length > 0 ? (
              <div className="space-y-3">
                {profileData.assignedBatches.map((batch) => (
                  <div
                    key={batch._id}
                    className="p-4 bg-indigo-50 rounded-xl border border-indigo-200"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-semibold text-gray-800">{batch.name}</p>
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium ${
                          batch.isActive
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {batch.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{batch.timeSlot}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {batch.weekdays.map((day, i) => (
                        <span
                          key={i}
                          className="text-xs bg-white text-indigo-600 px-2 py-1 rounded"
                        >
                          {day}
                        </span>
                      ))}
                    </div>
                    <div className="mt-2">
                      <span className="text-xs text-gray-500">
                        Course: {batch.course.name} ({batch.course.category})
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4">No batches assigned</p>
            )}
          </div>

          {/* Recent Attendance */}
          {profileData.attendance.recentAttendance.length > 0 && (
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-teal-500" />
                Recent Attendance
              </h3>
              <div className="space-y-3">
                {profileData.attendance.recentAttendance.map((record, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
                  >
                    <div className="flex items-center gap-3">
                      {getStatusIcon(record.status)}
                      <div>
                        <p className="font-semibold text-gray-800">{formatDate(record.date)}</p>
                        <p className="text-sm text-gray-500">{record.timeSlot}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-xs text-gray-500">Check In</p>
                        <p className="text-sm font-medium text-gray-800">
                          {formatTime(record.checkIn)}
                        </p>
                      </div>
                      {record.checkOut && (
                        <div className="text-right">
                          <p className="text-xs text-gray-500">Check Out</p>
                          <p className="text-sm font-medium text-gray-800">
                            {formatTime(record.checkOut)}
                          </p>
                        </div>
                      )}
                      <div className="text-right">
                        <p className="text-xs text-gray-500">Hours</p>
                        <p className="text-sm font-medium text-gray-800">{record.hours}h</p>
                      </div>
                      <div>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusBadge(
                            record.status
                          )}`}
                        >
                          {record.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Upcoming Exams */}
          {profileData.upcomingExams.length > 0 && (
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-500" />
                Upcoming Exams
              </h3>
              <div className="space-y-3">
                {profileData.upcomingExams.map((exam) => (
                  <div
                    key={exam._id}
                    className="p-4 bg-amber-50 rounded-xl border border-amber-200"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-semibold text-gray-800">{exam.examName}</p>
                        <p className="text-sm text-gray-600">{exam.examType} Exam</p>
                      </div>
                      <span className="bg-amber-200 text-amber-700 px-2 py-1 rounded text-xs font-medium">
                        {formatDate(exam.examDate)}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mt-3 text-sm">
                      <div>
                        <p className="text-gray-500">Batch</p>
                        <p className="font-medium text-gray-800">{exam.batch.name}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Course</p>
                        <p className="font-medium text-gray-800">{exam.course.name}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Max Marks</p>
                        <p className="font-medium text-gray-800">{exam.maxMarks}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Passing Marks</p>
                        <p className="font-medium text-gray-800">{exam.passingMarks}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Attendance Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h4 className="text-sm font-medium text-gray-500 mb-3">This Week</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Present</span>
                  <span className="font-semibold text-green-600">
                    {profileData.attendance.thisWeek.present}/{profileData.attendance.thisWeek.totalDays}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Hours</span>
                  <span className="font-semibold text-blue-600">
                    {profileData.attendance.thisWeek.totalHours}h
                  </span>
                </div>
                <div className="pt-2 border-t">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Percentage</span>
                    <span className="font-bold text-gray-800">
                      {profileData.attendance.thisWeek.percentage.toFixed(1)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h4 className="text-sm font-medium text-gray-500 mb-3">This Month</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Present</span>
                  <span className="font-semibold text-green-600">
                    {profileData.attendance.thisMonth.present}/{profileData.attendance.thisMonth.totalDays}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Hours</span>
                  <span className="font-semibold text-blue-600">
                    {profileData.attendance.thisMonth.totalHours}h
                  </span>
                </div>
                <div className="pt-2 border-t">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Percentage</span>
                    <span className="font-bold text-gray-800">
                      {profileData.attendance.thisMonth.percentage.toFixed(1)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h4 className="text-sm font-medium text-gray-500 mb-3">Overall</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Present</span>
                  <span className="font-semibold text-green-600">
                    {profileData.attendance.overall.present}/{profileData.attendance.overall.totalDays}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Hours</span>
                  <span className="font-semibold text-blue-600">
                    {profileData.attendance.overall.totalHours}h
                  </span>
                </div>
                <div className="pt-2 border-t">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Percentage</span>
                    <span className="font-bold text-gray-800">
                      {profileData.attendance.overall.percentage.toFixed(1)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
