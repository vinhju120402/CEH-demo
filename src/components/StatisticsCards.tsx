import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Users, TrendingUp, Award, Clock } from 'lucide-react';

interface StatisticsCardsProps {
  selectedDepartment: string;
  selectedPeriod: string;
}

export function StatisticsCards({ selectedDepartment, selectedPeriod }: StatisticsCardsProps) {
  // Mock data - would come from API in real application
  const stats = [
    {
      title: 'Tổng số học viên',
      value: selectedDepartment === 'all' ? '48' : '12',
      change: '+8%',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <Card key={index} className="border-gray-200">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-gray-600">{stat.title}</CardTitle>
              <div className={`${stat.bgColor} p-2 rounded-lg`}>
                <Icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-gray-900 mb-1">{stat.value}</div>
              <p className={`${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                {stat.change} so với kỳ trước
              </p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}