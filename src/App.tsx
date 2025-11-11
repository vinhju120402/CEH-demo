import React from 'react';
import { useState } from 'react';
import { StatisticsCards } from './components/StatisticsCards';
import { PerformanceCharts } from './components/PerformanceCharts';
import { InternTable } from './components/InternTable';
import { ListPage } from './components/ListPage';

export default function App() {
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all');
  const [selectedPeriod, setSelectedPeriod] = useState<string>('month');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [page, setPage] = useState<'dashboard' | 'list'>('dashboard');

  return (
    page === 'list' ? (
      <ListPage onBack={() => setPage('dashboard')} />
    ) : (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-[1400px] mx-auto space-y-6">
          {/* Header */}
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <h1 className="text-gray-900 mb-2">Thống kê và Đánh giá Nhân viên Học việc</h1>
            <p className="text-gray-600">
              Theo dõi và đánh giá hiệu suất làm việc của nhân viên học việc
            </p>
          </div>

          {/* Statistics Cards */}
          <StatisticsCards 
            selectedDepartment={selectedDepartment}
            selectedPeriod={selectedPeriod}
            onOpenList={() => setPage('list')}
          />

          {/* Performance Charts */}
          <PerformanceCharts 
            selectedDepartment={selectedDepartment}
            selectedPeriod={selectedPeriod}
          />

          {/* Intern Table */}
          <InternTable 
            selectedDepartment={selectedDepartment}
            setSelectedDepartment={setSelectedDepartment}
            selectedPeriod={selectedPeriod}
            setSelectedPeriod={setSelectedPeriod}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        </div>
      </div>
    )
  );
}