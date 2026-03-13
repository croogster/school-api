export interface Teacher {
  id?: number;
  first_name: string;
  last_name: string;
  email: string;
  department: string;
  // The API does not always include a 'courses' list (reverse relation),
  // so keep it optional to prevent runtime crashes.
  courses?: number[];
}

export interface Course {
  id?: number;
  name: string;
  course_code: string;
  description: string;
  credits: number;
  teacher: number;
}

export interface Student {
  id?: number;
  first_name: string;
  last_name: string;
  email: string;
  enrollment_date: string;
  courses: number[];
}
