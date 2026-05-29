export interface Teacher {
  id: string;
  employeeId: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  shift: string;
  salary: number;
  hourlyOvertimeRate: number;
  houseRent: number;
  medical: number;
  joiningDate: string;
  status: 'active' | 'inactive' | 'on_leave' | 'resigned';
  photo: string;
  bloodGroup: string;
  gender: string;
  address: string;
  qualification: string;
  experience: number;
  subjects: string[];
}

export const mockTeachers: Teacher[] = [
  {
    id: '1',
    employeeId: 'EMP-0012',
    name: 'Sarah Williams',
    email: 'sarah.w@school.com',
    phone: '+1 234 567 8901',
    department: 'Mathematics',
    designation: 'Senior Teacher',
    shift: 'Morning',
    salary: 4500,
    hourlyOvertimeRate: 25,
    houseRent: 500,
    medical: 200,
    joiningDate: '2020-03-15',
    status: 'active',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    bloodGroup: 'O+',
    gender: 'Female',
    address: '123 Teacher Lane, NY 10001',
    qualification: 'M.Sc Mathematics',
    experience: 8,
    subjects: ['Algebra', 'Calculus', 'Geometry'],
  },
  {
    id: '2',
    employeeId: 'EMP-0034',
    name: 'Michael Brown',
    email: 'michael.b@school.com',
    phone: '+1 234 567 8902',
    department: 'Physics',
    designation: 'Head of Department',
    shift: 'Morning',
    salary: 5200,
    hourlyOvertimeRate: 30,
    houseRent: 600,
    medical: 250,
    joiningDate: '2018-07-01',
    status: 'active',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=MichaelB',
    bloodGroup: 'A+',
    gender: 'Male',
    address: '456 Education St, NY 10002',
    qualification: 'Ph.D Physics',
    experience: 12,
    subjects: ['Mechanics', 'Thermodynamics', 'Optics'],
  },
  {
    id: '3',
    employeeId: 'EMP-0056',
    name: 'Jennifer Lee',
    email: 'jennifer.l@school.com',
    phone: '+1 234 567 8903',
    department: 'English',
    designation: 'Teacher',
    shift: 'Morning',
    salary: 3800,
    hourlyOvertimeRate: 20,
    houseRent: 400,
    medical: 150,
    joiningDate: '2021-01-10',
    status: 'active',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jennifer',
    bloodGroup: 'B+',
    gender: 'Female',
    address: '789 Academy Rd, NY 10003',
    qualification: 'M.A English Literature',
    experience: 5,
    subjects: ['English Literature', 'Grammar', 'Creative Writing'],
  },
  {
    id: '4',
    employeeId: 'EMP-0078',
    name: 'Robert Davis',
    email: 'robert.d@school.com',
    phone: '+1 234 567 8904',
    department: 'Chemistry',
    designation: 'Senior Teacher',
    shift: 'Morning',
    salary: 4800,
    hourlyOvertimeRate: 28,
    houseRent: 550,
    medical: 220,
    joiningDate: '2019-09-01',
    status: 'active',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Robert',
    bloodGroup: 'AB+',
    gender: 'Male',
    address: '321 School Ave, NY 10004',
    qualification: 'M.Sc Chemistry',
    experience: 10,
    subjects: ['Organic Chemistry', 'Inorganic Chemistry', 'Physical Chemistry'],
  },
  {
    id: '5',
    employeeId: 'EMP-0090',
    name: 'Amanda Garcia',
    email: 'amanda.g@school.com',
    phone: '+1 234 567 8905',
    department: 'Biology',
    designation: 'Teacher',
    shift: 'Morning',
    salary: 4000,
    hourlyOvertimeRate: 22,
    houseRent: 450,
    medical: 180,
    joiningDate: '2020-11-15',
    status: 'active',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amanda',
    bloodGroup: 'O-',
    gender: 'Female',
    address: '654 Knowledge Blvd, NY 10005',
    qualification: 'M.Sc Biology',
    experience: 6,
    subjects: ['Botany', 'Zoology', 'Human Biology'],
  },
];
