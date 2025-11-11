export type Intern = {
  id: number;
  name: string;
  department: string;
  startDate: string;
  duration: string;
  score: number;
  status: 'excellent' | 'good' | 'average' | string;
  mentor: string;
};

export const interns: Intern[] = [
  {
    id: 1,
    name: 'Nguyễn Văn An',
    department: 'Kỹ thuật',
    startDate: '01/01/2024',
    duration: '6 tháng',
    score: 8.5,
    status: 'excellent',
    mentor: 'Trần Minh',
  },
  {
    id: 2,
    name: 'Trần Thị Bình',
    department: 'Marketing',
    startDate: '15/02/2024',
    duration: '4 tháng',
    score: 7.8,
    status: 'good',
    mentor: 'Lê Hương',
  },
  {
    id: 3,
    name: 'Lê Hoàng Cường',
    department: 'Kinh doanh',
    startDate: '10/01/2024',
    duration: '5 tháng',
    score: 9.2,
    status: 'excellent',
    mentor: 'Phạm Tuấn',
  },
  {
    id: 4,
    name: 'Phạm Thu Duyên',
    department: 'Kỹ thuật',
    startDate: '20/03/2024',
    duration: '3 tháng',
    score: 8.0,
    status: 'good',
    mentor: 'Ngô Linh',
  },
  {
    id: 5,
    name: 'Hoàng Minh Em',
    department: 'Hành chính',
    startDate: '05/02/2024',
    duration: '4 tháng',
    score: 6.5,
    status: 'average',
    mentor: 'Đỗ Mai',
  },
  {
    id: 6,
    name: 'Vũ Thành Phúc',
    department: 'Marketing',
    startDate: '12/01/2024',
    duration: '5 tháng',
    score: 8.7,
    status: 'excellent',
    mentor: 'Lê Hương',
  },
  {
    id: 7,
    name: 'Đặng Thu Giang',
    department: 'Kinh doanh',
    startDate: '25/02/2024',
    duration: '4 tháng',
    score: 7.5,
    status: 'good',
    mentor: 'Phạm Tuấn',
  },
  {
    id: 8,
    name: 'Bùi Văn Hải',
    department: 'Kỹ thuật',
    startDate: '08/03/2024',
    duration: '3 tháng',
    score: 8.9,
    status: 'excellent',
    mentor: 'Trần Minh',
  },
];


