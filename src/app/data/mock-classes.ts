export interface ClassRoom {
  id: string;
  name: string;
  grade: string;
  sections: number;
  teacherInCharge?: string;
  subjects?: string[];
}

export const mockClasses: ClassRoom[] = [
  {
    id: 'c1',
    name: 'Grade 9 - A',
    grade: 'Grade 9',
    sections: 1,
    teacherInCharge: 'Mr. John Doe',
    subjects: ['Math', 'Science', 'English'],
  },
  {
    id: 'c2',
    name: 'Grade 10 - A',
    grade: 'Grade 10',
    sections: 1,
    teacherInCharge: 'Ms. Jane Smith',
    subjects: ['Math', 'Physics', 'Chemistry'],
  },
  {
    id: 'c3',
    name: 'Grade 11 - A',
    grade: 'Grade 11',
    sections: 2,
    teacherInCharge: 'Mr. Alan Turing',
    subjects: ['Calculus', 'Physics', 'Computer Science'],
  },
];
