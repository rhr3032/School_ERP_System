import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import {
  Users,
  GraduationCap,
  UserCheck,
  Building,
  Bus,
  Library,
  DollarSign,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  CheckCircle,
  FileText,
  Calendar,
  ArrowUpRight,
} from 'lucide-react';
import { dashboardStats, recentActivities, upcomingExams, attendanceChartData, feeCollectionData } from '../data/mock-dashboard';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import useAuthStore from '../store/auth-store';

const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'];

export default function Dashboard() {
  const user = useAuthStore((state) => state.user);

  const stats = [
    {
      title: 'Total Students',
      value: dashboardStats.totalStudents.toLocaleString(),
      change: '+12%',
      trend: 'up',
      icon: GraduationCap,
      color: 'blue',
    },
    {
      title: 'Total Teachers',
      value: dashboardStats.totalTeachers.toLocaleString(),
      change: '+5%',
      trend: 'up',
      icon: Users,
      color: 'purple',
    },
    {
      title: 'Attendance Today',
      value: `${dashboardStats.attendanceToday}%`,
      change: '+2.5%',
      trend: 'up',
      icon: UserCheck,
      color: 'green',
    },
    {
      title: 'Pending Fees',
      value: `$${(dashboardStats.dueFees / 1000).toFixed(1)}k`,
      change: '-8%',
      trend: 'down',
      icon: DollarSign,
      color: 'orange',
    },
  ];

  const quickStats = [
    { label: 'Hostel Occupancy', value: `${dashboardStats.hostelOccupancy}%`, icon: Building },
    { label: 'Active Buses', value: dashboardStats.busesActive, icon: Bus },
    { label: 'Library Books', value: dashboardStats.libraryBooks.toLocaleString(), icon: Library },
    { label: 'Total Staff', value: dashboardStats.totalStaff, icon: Users },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-gray-500 mt-1">
            Here's what's happening with your school today.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Calendar className="h-4 w-4 mr-2" />
            May 29, 2026
          </Button>
          <Button>
            <FileText className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
        </div>
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-lg bg-${stat.color}-100`}>
                    <Icon className={`h-6 w-6 text-${stat.color}-600`} />
                  </div>
                  <Badge
                    variant={stat.trend === 'up' ? 'default' : 'secondary'}
                    className={stat.trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}
                  >
                    {stat.trend === 'up' ? (
                      <TrendingUp className="h-3 w-3 mr-1" />
                    ) : (
                      <TrendingDown className="h-3 w-3 mr-1" />
                    )}
                    {stat.change}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                  <p className="text-3xl font-bold">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {quickStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <CardContent className="p-4 flex items-center space-x-3">
                <Icon className="h-8 w-8 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-xl font-semibold">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Attendance Overview</CardTitle>
            <CardDescription>Monthly attendance percentage</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={attendanceChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="attendance" stroke="#3b82f6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Fee Collection Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Fee Collection</CardTitle>
            <CardDescription>Monthly fee collection vs pending</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={feeCollectionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="collected" fill="#10b981" />
                <Bar dataKey="pending" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activities & Upcoming Exams */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activities</CardTitle>
            <CardDescription>Latest updates and actions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3 pb-4 border-b last:border-0">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    {activity.type === 'admission' && <Users className="h-4 w-4 text-blue-600" />}
                    {activity.type === 'payment' && <DollarSign className="h-4 w-4 text-green-600" />}
                    {activity.type === 'exam' && <FileText className="h-4 w-4 text-purple-600" />}
                    {activity.type === 'complaint' && <AlertCircle className="h-4 w-4 text-orange-600" />}
                    {activity.type === 'attendance' && <CheckCircle className="h-4 w-4 text-green-600" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{activity.description}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Exams */}
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Exams</CardTitle>
            <CardDescription>Scheduled examinations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingExams.map((exam) => (
                <div key={exam.id} className="flex items-start justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium">{exam.examName}</p>
                    <p className="text-sm text-gray-600 mt-1">
                      {exam.class} - {exam.subject}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(exam.date).toLocaleDateString()} at {exam.time}
                    </p>
                  </div>
                  <Badge variant="outline">{exam.duration}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Financial Overview */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Financial Overview</CardTitle>
              <CardDescription>Revenue and expenses summary</CardDescription>
            </div>
            <Button variant="outline" size="sm">
              View Details
              <ArrowUpRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-green-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Total Revenue</p>
              <p className="text-2xl font-bold text-green-600">
                ${(dashboardStats.totalRevenue / 1000).toFixed(0)}k
              </p>
            </div>
            <div className="p-4 bg-red-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Total Expenses</p>
              <p className="text-2xl font-bold text-red-600">
                ${(dashboardStats.totalExpenses / 1000).toFixed(0)}k
              </p>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Net Profit</p>
              <p className="text-2xl font-bold text-blue-600">
                ${((dashboardStats.totalRevenue - dashboardStats.totalExpenses) / 1000).toFixed(0)}k
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
