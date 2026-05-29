export interface Student {
  id: string;
  fullName: string;
  rollNumber: string;
  registrationNumber: string;
  class: string;
  section: string;
  group?: string;
  shift: string;
  bloodGroup: string;
  gender: string;
  dob: string;
  address: string;
  parentName: string;
  parentPhone: string;
  phone: string;
  email: string;
  photo: string;
  hostelStatus: 'allocated' | 'not_allocated';
  busStatus: 'allocated' | 'not_allocated';
  academicStatus: 'active' | 'inactive' | 'graduated' | 'suspended';
  admissionDate: string;
  totalFees: number;
  paidFees: number;
  attendance: number;
}

export const mockStudents: Student[] = [
  {
    id: '1',
    fullName: 'Alice Johnson',
    rollNumber: 'STU-2024-001',
    registrationNumber: 'REG-2024-001',
    class: 'Grade 10',
    section: 'A',
    group: 'Science',
    shift: 'Morning',
    bloodGroup: 'A+',
    gender: 'Female',
    dob: '2009-05-15',
    address: '123 Main St, New York, NY 10001',
    parentName: 'Robert Johnson',
    parentPhone: '+1 234 567 8900',
    phone: '+1 234 567 8901',
    email: 'alice.j@school.com',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice',
    hostelStatus: 'allocated',
    busStatus: 'allocated',
    academicStatus: 'active',
    admissionDate: '2024-01-15',
    totalFees: 5000,
    paidFees: 3000,
    attendance: 92,
  },
  {
    id: '2',
    fullName: 'David Martinez',
    rollNumber: 'STU-2024-002',
    registrationNumber: 'REG-2024-002',
    class: 'Grade 10',
    section: 'A',
    group: 'Science',
    shift: 'Morning',
    bloodGroup: 'B+',
    gender: 'Male',
    dob: '2009-08-20',
    address: '456 Oak Ave, Brooklyn, NY 11201',
    parentName: 'Maria Martinez',
    parentPhone: '+1 234 567 8910',
    phone: '+1 234 567 8911',
    email: 'david.m@school.com',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    hostelStatus: 'not_allocated',
    busStatus: 'allocated',
    academicStatus: 'active',
    admissionDate: '2024-01-15',
    totalFees: 5000,
    paidFees: 5000,
    attendance: 95,
  },
  {
    id: '3',
    fullName: 'Emma Wilson',
    rollNumber: 'STU-2024-003',
    registrationNumber: 'REG-2024-003',
    class: 'Grade 9',
    section: 'B',
    group: 'Commerce',
    shift: 'Morning',
    bloodGroup: 'O+',
    gender: 'Female',
    dob: '2010-03-12',
    address: '789 Pine Rd, Queens, NY 11354',
    parentName: 'Thomas Wilson',
    parentPhone: '+1 234 567 8920',
    phone: '+1 234 567 8921',
    email: 'emma.w@school.com',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
    hostelStatus: 'allocated',
    busStatus: 'not_allocated',
    academicStatus: 'active',
    admissionDate: '2023-01-10',
    totalFees: 4500,
    paidFees: 2500,
    attendance: 88,
  },
  {
    id: '4',
    fullName: 'James Chen',
    rollNumber: 'STU-2024-004',
    registrationNumber: 'REG-2024-004',
    class: 'Grade 11',
    section: 'A',
    group: 'Science',
    shift: 'Morning',
    bloodGroup: 'AB+',
    gender: 'Male',
    dob: '2008-11-30',
    address: '321 Elm St, Manhattan, NY 10002',
    parentName: 'Linda Chen',
    parentPhone: '+1 234 567 8930',
    phone: '+1 234 567 8931',
    email: 'james.c@school.com',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
    hostelStatus: 'not_allocated',
    busStatus: 'allocated',
    academicStatus: 'active',
    admissionDate: '2022-01-15',
    totalFees: 5500,
    paidFees: 5500,
    attendance: 98,
  },
  {
    id: '5',
    fullName: 'Sophia Patel',
    rollNumber: 'STU-2024-005',
    registrationNumber: 'REG-2024-005',
    class: 'Grade 10',
    section: 'B',
    group: 'Arts',
    shift: 'Morning',
    bloodGroup: 'A-',
    gender: 'Female',
    dob: '2009-07-18',
    address: '654 Maple Dr, Bronx, NY 10451',
    parentName: 'Raj Patel',
    parentPhone: '+1 234 567 8940',
    phone: '+1 234 567 8941',
    email: 'sophia.p@school.com',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sophia',
    hostelStatus: 'allocated',
    busStatus: 'allocated',
    academicStatus: 'active',
    admissionDate: '2024-01-15',
    totalFees: 5000,
    paidFees: 4000,
    attendance: 90,
  },
];
