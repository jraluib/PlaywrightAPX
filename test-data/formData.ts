import path from 'path';

export type Gender = 'Male' | 'Female' | 'Other';
export type Hobby = 'Sports' | 'Reading' | 'Music';

export interface StudentData {
  firstName: string;
  lastName: string;
  email: string;
  gender: Gender;
  mobile: string;
  dateOfBirth: string; // format: "15 May 1995"
  subjects: string[];
  hobbies: Hobby[];
  picturePath: string;
  address: string;
  state: string;
  city: string;
}

export const validStudent: StudentData = {
  firstName: 'John',
  lastName: 'Doe',
  email: 'john.doe@example.com',
  gender: 'Male',
  mobile: '9876543210',
  dateOfBirth: '15 May 1995',
  subjects: ['Maths', 'Physics'],
  hobbies: ['Sports', 'Music'],
  picturePath: path.resolve(__dirname, 'sample.png'),
  address: '123 Test Street, Manila, Philippines',
  state: 'NCR',
  city: 'Delhi',
};

export const minimalStudent: StudentData = {
  firstName: 'Jane',
  lastName: 'Smith',
  email: '',
  gender: 'Female',
  mobile: '1234567890',
  dateOfBirth: '',
  subjects: [],
  hobbies: [],
  picturePath: '',
  address: '',
  state: '',
  city: '',
};

/** Builds StudentData from a feature-file key/value table; unspecified fields stay empty. */
export function studentFromTable(row: Record<string, string>): StudentData {
  const list = (v?: string) => (v ? v.split(',').map((x) => x.trim()).filter(Boolean) : []);
  return {
    firstName: row['First Name'] ?? '',
    lastName: row['Last Name'] ?? '',
    email: row['Email'] ?? '',
    gender: (row['Gender'] ?? 'Male') as Gender,
    mobile: row['Mobile'] ?? '',
    dateOfBirth: row['Date of Birth'] ?? '',
    subjects: list(row['Subjects']),
    hobbies: list(row['Hobbies']) as Hobby[],
    picturePath: row['Picture'] ? path.resolve(__dirname, row['Picture']) : '',
    address: row['Address'] ?? '',
    state: row['State'] ?? '',
    city: row['City'] ?? '',
  };
}
