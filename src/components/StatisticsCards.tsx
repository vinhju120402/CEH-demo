import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Users, TrendingUp, Award, Clock } from 'lucide-react';

interface StatisticsCardsProps {
  selectedDepartment: string;
  selectedPeriod: string;
  onOpenList?: () => void;
}

export function StatisticsCards({ selectedDepartment, selectedPeriod, onOpenList }: StatisticsCardsProps) {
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

  function createRipple(event: React.MouseEvent<HTMLButtonElement>) {
    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();
    const size = Math.max(button.clientWidth, button.clientHeight);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    const ripple = document.createElement('span');
    ripple.style.position = 'absolute';
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.borderRadius = '9999px';
    ripple.style.pointerEvents = 'none';
    ripple.style.backgroundColor = 'rgba(59,130,246,0.35)'; // blue-500/35
    ripple.style.transform = 'scale(0)';
    ripple.style.opacity = '0.9';
    ripple.style.transition = 'transform 400ms ease-out, opacity 600ms ease-out';

    button.appendChild(ripple);

    // Force layout to apply initial styles before transitioning
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    ripple.offsetHeight;

    ripple.style.transform = 'scale(1)';
    ripple.style.opacity = '0';

    window.setTimeout(() => {
      ripple.remove();
    }, 650);
  }

  return (
    <div className="grid grid-cols-1 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <Card key={index} className="border-gray-200">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-gray-600">{stat.title}</CardTitle>
              <button
                type="button"
                onClick={onOpenList}
                onMouseDown={createRipple}
                className={`${stat.bgColor} p-2 rounded-lg transition-colors hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-transform active:scale-95 relative overflow-hidden`}
                title="Xem danh sách"
              > 
                <Icon className={`h-4 w-4 ${stat.color}`} />
              </button>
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