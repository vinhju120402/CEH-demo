import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { Input } from './ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Eye, Download, Search } from 'lucide-react';
import { Avatar, AvatarFallback } from './ui/avatar';

interface InternTableProps {
  selectedDepartment: string;
  setSelectedDepartment: (value: string) => void;
  selectedPeriod: string;
  setSelectedPeriod: (value: string) => void;
  searchQuery: string;
  setSearchQuery: (value: string) => void;
}

export function InternTable({
  selectedDepartment,
  setSelectedDepartment,
  selectedPeriod,
  setSelectedPeriod,
  searchQuery,
  setSearchQuery,
}: InternTableProps) {
  // Mock data
  const interns = [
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

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'excellent':
        return <Badge className="bg-green-100 text-green-700 border-green-200">Xuất sắc</Badge>;
      case 'good':
        return <Badge className="bg-blue-100 text-blue-700 border-blue-200">Tốt</Badge>;
      case 'average':
        return <Badge className="bg-yellow-100 text-yellow-700 border-yellow-200">Trung bình</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-700 border-gray-200">Khác</Badge>;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 8.5) return 'text-green-600';
    if (score >= 7.0) return 'text-blue-600';
    return 'text-yellow-600';
  };

  const filteredInterns = interns.filter((intern) => {
    const matchesDepartment =
      selectedDepartment === 'all' || intern.department === selectedDepartment;
    const matchesSearch =
      searchQuery === '' ||
      intern.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      intern.mentor.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDepartment && matchesSearch;
  });

  return (
    <Card className="border-gray-200">
      <CardHeader>
        <CardTitle className="text-gray-900 flex items-center justify-between mb-4">
          <span>Danh sách Nhân viên Học việc</span>
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="h-4 w-4" />
            Xuất báo cáo
          </Button>
        </CardTitle>

        {/* Filter Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-gray-200">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Tìm kiếm theo tên hoặc người hướng dẫn..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 border-gray-300"
            />
          </div>

          {/* Department Filter */}
          <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
            <SelectTrigger className="border-gray-300">
              <SelectValue placeholder="Chọn phòng ban" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả phòng ban</SelectItem>
              <SelectItem value="Kỹ thuật">Kỹ thuật</SelectItem>
              <SelectItem value="Marketing">Marketing</SelectItem>
              <SelectItem value="Kinh doanh">Kinh doanh</SelectItem>
              <SelectItem value="Hành chính">Hành chính</SelectItem>
            </SelectContent>
          </Select>

          {/* Period Filter */}
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="border-gray-300">
              <SelectValue placeholder="Chọn kỳ" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">Tuần này</SelectItem>
              <SelectItem value="month">Tháng này</SelectItem>
              <SelectItem value="quarter">Quý này</SelectItem>
              <SelectItem value="year">Năm này</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border border-gray-200">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead className="text-gray-700">Nhân viên</TableHead>
                <TableHead className="text-gray-700">Phòng ban</TableHead>
                <TableHead className="text-gray-700">Ngày bắt đầu</TableHead>
                <TableHead className="text-gray-700">Thời gian</TableHead>
                <TableHead className="text-gray-700">Người hướng dẫn</TableHead>
                <TableHead className="text-gray-700">Điểm</TableHead>
                <TableHead className="text-gray-700">Xếp loại</TableHead>
                <TableHead className="text-gray-700">Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInterns.map((intern) => (
                <TableRow key={intern.id} className="hover:bg-gray-50">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-blue-100 text-blue-700">
                          {intern.name.split(' ').slice(-1)[0].charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-gray-900">{intern.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-600">{intern.department}</TableCell>
                  <TableCell className="text-gray-600">{intern.startDate}</TableCell>
                  <TableCell className="text-gray-600">{intern.duration}</TableCell>
                  <TableCell className="text-gray-600">{intern.mentor}</TableCell>
                  <TableCell>
                    <span className={getScoreColor(intern.score)}>
                      {intern.score.toFixed(1)}
                    </span>
                  </TableCell>
                  <TableCell>{getStatusBadge(intern.status)}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        {filteredInterns.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            Không tìm thấy nhân viên học việc phù hợp
          </div>
        )}
      </CardContent>
    </Card>
  );
}