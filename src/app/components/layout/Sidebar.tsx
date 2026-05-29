import { NavLink } from 'react-router';
import { cn } from '../ui/utils';
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  ClipboardList,
  FileText,
  DollarSign,
  Building,
  Home,
  Bus,
  Library,
  MessageSquare,
  Settings,
  UserCog,
  Clock,
  Calendar,
  Award,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useState } from 'react';
import useAuthStore from '../../store/auth-store';

interface NavItem {
  title: string;
  href: string;
  icon: any;
  roles?: string[];
}

const navItems: NavItem[] = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    title: 'Students',
    href: '/students',
    icon: GraduationCap,
    roles: ['super_admin', 'admin', 'teacher'],
  },
  {
    title: 'Teachers',
    href: '/teachers',
    icon: Users,
    roles: ['super_admin', 'admin', 'hr_manager'],
  },
  {
    title: 'Classes',
    href: '/classes',
    icon: BookOpen,
    roles: ['super_admin', 'admin', 'teacher'],
  },
  {
    title: 'Attendance',
    href: '/attendance',
    icon: ClipboardList,
    roles: ['super_admin', 'admin', 'teacher', 'timekeeper'],
  },
  {
    title: 'Exams',
    href: '/exams',
    icon: FileText,
    roles: ['super_admin', 'admin', 'teacher'],
  },
  {
    title: 'Results',
    href: '/results',
    icon: Award,
    roles: ['super_admin', 'admin', 'teacher', 'student'],
  },
  {
    title: 'Fees',
    href: '/fees',
    icon: DollarSign,
    roles: ['super_admin', 'admin', 'accountant', 'student'],
  },
  {
    title: 'Payroll',
    href: '/payroll',
    icon: TrendingUp,
    roles: ['super_admin', 'admin', 'accountant', 'hr_manager'],
  },
  {
    title: 'Timekeeping',
    href: '/timekeeping',
    icon: Clock,
    roles: ['super_admin', 'admin', 'timekeeper', 'teacher'],
  },
  {
    title: 'Library',
    href: '/library',
    icon: Library,
    roles: ['super_admin', 'admin', 'librarian', 'student'],
  },
  {
    title: 'Hostel',
    href: '/hostel',
    icon: Building,
    roles: ['super_admin', 'admin', 'hostel_manager', 'student'],
  },
  {
    title: 'Staff Quarter',
    href: '/staff-quarter',
    icon: Home,
    roles: ['super_admin', 'admin', 'hr_manager'],
  },
  {
    title: 'Transport',
    href: '/transport',
    icon: Bus,
    roles: ['super_admin', 'admin', 'transport_manager'],
  },
  {
    title: 'Complaints',
    href: '/complaints',
    icon: MessageSquare,
  },
  {
    title: 'Evaluation',
    href: '/evaluation',
    icon: Calendar,
    roles: ['super_admin', 'admin', 'student'],
  },
  {
    title: 'Accounts',
    href: '/accounts',
    icon: DollarSign,
    roles: ['super_admin', 'admin', 'accountant'],
  },
  {
    title: 'Settings',
    href: '/settings',
    icon: Settings,
    roles: ['super_admin', 'admin'],
  },
  {
    title: 'Roles',
    href: '/roles',
    icon: UserCog,
    roles: ['super_admin'],
  },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const user = useAuthStore((state) => state.user);

  const filteredNavItems = navItems.filter((item) => {
    if (!item.roles) return true;
    return user && item.roles.includes(user.role);
  });

  return (
    <aside
      className={cn(
        'bg-white border-r border-gray-200 h-screen sticky top-0 transition-all duration-300 flex flex-col',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Logo */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        {!collapsed && (
          <div className="flex items-center space-x-2">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-2 rounded-lg">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg">SchoolERP</h1>
              <p className="text-xs text-gray-500">Management System</p>
            </div>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1 hover:bg-gray-100 rounded transition-colors"
        >
          {collapsed ? (
            <ChevronRight className="h-5 w-5 text-gray-600" />
          ) : (
            <ChevronLeft className="h-5 w-5 text-gray-600" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-2">
        <ul className="space-y-1">
          {filteredNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <NavLink
                  to={item.href}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all',
                      'hover:bg-blue-50 hover:text-blue-600',
                      isActive
                        ? 'bg-blue-600 text-white hover:bg-blue-700 hover:text-white'
                        : 'text-gray-700'
                    )
                  }
                >
                  <Icon className="h-5 w-5 flex-shrink-0" />
                  {!collapsed && (
                    <span className="font-medium text-sm">{item.title}</span>
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User Info */}
      {!collapsed && user && (
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-semibold">
              {user.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {user.name}
              </p>
              <p className="text-xs text-gray-500 capitalize truncate">
                {user.role.replace('_', ' ')}
              </p>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
