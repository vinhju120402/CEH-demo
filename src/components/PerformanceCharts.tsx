import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

interface PerformanceChartsProps {
  selectedDepartment: string;
  selectedPeriod: string;
}

export function PerformanceCharts({ selectedDepartment, selectedPeriod }: PerformanceChartsProps) {
  // Mock data for charts
  const departmentData = [
    { name: 'Kinh doanh', value: 15, color: '#3b82f6' },
    { name: 'Kỹ thuật', value: 18, color: '#10b981' },
    { name: 'Marketing', value: 10, color: '#8b5cf6' },
    { name: 'Hành chính', value: 5, color: '#f59e0b' },
  ];

  const evaluationData = [
    { category: 'Kỹ năng', score: 8.5 },
    { category: 'Thái độ', score: 9.0 },
    { category: 'Sáng tạo', score: 7.8 },
    { category: 'Làm việc nhóm', score: 8.3 },
    { category: 'Chuyên môn', score: 7.5 },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Department Distribution */}
      <Card className="border-gray-200">
        <CardHeader>
          <CardTitle className="text-gray-900">Phân bổ theo Phòng ban</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={departmentData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {departmentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Evaluation by Category */}
      <Card className="border-gray-200">
        <CardHeader>
          <CardTitle className="text-gray-900">Đánh giá theo Tiêu chí</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={evaluationData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="category" stroke="#6b7280" />
              <YAxis stroke="#6b7280" domain={[0, 10]} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="score" fill="#8b5cf6" radius={[8, 8, 0, 0]} name="Điểm" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}