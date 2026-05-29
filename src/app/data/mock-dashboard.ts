export const dashboardStats = {
  totalStudents: 1247,
  totalTeachers: 85,
  totalStaff: 32,
  attendanceToday: 94.5,
  hostelOccupancy: 78,
  busesActive: 12,
  libraryBooks: 15420,
  pendingSalary: 125000,
  dueFees: 89500,
  totalRevenue: 2500000,
  totalExpenses: 1800000,
};

export const recentActivities = [
  {
    id: '1',
    type: 'admission',
    description: 'New student Alice Johnson admitted to Grade 10-A',
    time: '2 hours ago',
    icon: 'UserPlus',
  },
  {
    id: '2',
    type: 'payment',
    description: 'Fee payment received from David Martinez - $5000',
    time: '3 hours ago',
    icon: 'DollarSign',
  },
  {
    id: '3',
    type: 'exam',
    description: 'Mid-term exam schedule published for Grade 9-11',
    time: '5 hours ago',
    icon: 'FileText',
  },
  {
    id: '4',
    type: 'complaint',
    description: 'New complaint filed by Sarah Williams',
    time: '1 day ago',
    icon: 'AlertCircle',
  },
  {
    id: '5',
    type: 'attendance',
    description: 'Attendance marked for all classes - 94.5%',
    time: '1 day ago',
    icon: 'CheckCircle',
  },
];

export const upcomingExams = [
  {
    id: '1',
    examName: 'Mid-Term Examination',
    class: 'Grade 10',
    subject: 'Mathematics',
    date: '2026-06-15',
    time: '09:00 AM',
    duration: '3 hours',
  },
  {
    id: '2',
    examName: 'Mid-Term Examination',
    class: 'Grade 10',
    subject: 'Physics',
    date: '2026-06-17',
    time: '09:00 AM',
    duration: '3 hours',
  },
  {
    id: '3',
    examName: 'Unit Test',
    class: 'Grade 9',
    subject: 'English',
    date: '2026-06-10',
    time: '10:00 AM',
    duration: '2 hours',
  },
];

export const attendanceChartData = [
  { month: 'Jan', attendance: 92 },
  { month: 'Feb', attendance: 89 },
  { month: 'Mar', attendance: 94 },
  { month: 'Apr', attendance: 91 },
  { month: 'May', attendance: 95 },
];

export const feeCollectionData = [
  { month: 'Jan', collected: 180000, pending: 20000 },
  { month: 'Feb', collected: 195000, pending: 15000 },
  { month: 'Mar', collected: 200000, pending: 10000 },
  { month: 'Apr', collected: 210000, pending: 8000 },
  { month: 'May', collected: 220000, pending: 12000 },
];

export const mockBooks = [
  {
    id: '1',
    bookName: 'Introduction to Algorithms',
    isbn: '978-0262033848',
    category: 'Computer Science',
    quantity: 15,
    available: 12,
    rack: 'A',
    shelf: '3',
    author: 'Thomas H. Cormen',
    status: 'available',
  },
  {
    id: '2',
    bookName: 'The Great Gatsby',
    isbn: '978-0743273565',
    category: 'Fiction',
    quantity: 20,
    available: 8,
    rack: 'B',
    shelf: '5',
    author: 'F. Scott Fitzgerald',
    status: 'available',
  },
  {
    id: '3',
    bookName: 'Principles of Physics',
    isbn: '978-0470561584',
    category: 'Physics',
    quantity: 25,
    available: 20,
    rack: 'C',
    shelf: '2',
    author: 'David Halliday',
    status: 'available',
  },
];

export const mockBuses = [
  {
    id: '1',
    busNumber: 'BUS-001',
    route: 'Downtown - School',
    driver: 'John Smith',
    capacity: 50,
    students: 45,
    status: 'active',
    type: 'school_owned',
  },
  {
    id: '2',
    busNumber: 'BUS-002',
    route: 'Suburbs - School',
    driver: 'Mike Johnson',
    capacity: 45,
    students: 42,
    status: 'active',
    type: 'school_owned',
  },
  {
    id: '3',
    busNumber: 'BUS-003',
    route: 'Northside - School',
    driver: 'David Lee',
    capacity: 40,
    students: 38,
    status: 'maintenance',
    type: 'vendor',
  },
];

export const mockHostelRooms = [
  {
    id: '1',
    building: 'Block A',
    floor: '1',
    roomNumber: '101',
    capacity: 4,
    occupied: 4,
    status: 'full',
    students: ['Alice Johnson', 'Emma Wilson', 'Sophia Patel', 'Lisa Brown'],
  },
  {
    id: '2',
    building: 'Block A',
    floor: '1',
    roomNumber: '102',
    capacity: 4,
    occupied: 2,
    status: 'available',
    students: ['Maria Garcia', 'Anna White'],
  },
  {
    id: '3',
    building: 'Block B',
    floor: '2',
    roomNumber: '201',
    capacity: 3,
    occupied: 3,
    status: 'full',
    students: ['Nina Patel', 'Sara Ahmed', 'Maya Khan'],
  },
];
