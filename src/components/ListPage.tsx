import { Button } from './ui/button';
import { ArrowLeftIcon, Pencil, Plus, Trash2, Upload } from 'lucide-react';
import React from 'react';
import { interns } from '../data/interns';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Input } from './ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';

type ListPageProps = {
  onBack: () => void;
};

export function ListPage({ onBack }: ListPageProps) {
  const [searchQuery, setSearchQuery] = React.useState<string>('');
  const [selectedDepartment, setSelectedDepartment] = React.useState<string>('all');
  const [addOpen, setAddOpen] = React.useState<boolean>(false);
  const [editOpen, setEditOpen] = React.useState<boolean>(false);
  const [list, setList] = React.useState(interns);
  const [selectedId, setSelectedId] = React.useState<number | null>(null);
  const [formName, setFormName] = React.useState('');
  const [formDepartment, setFormDepartment] = React.useState('Kỹ thuật');
  const [formMentor, setFormMentor] = React.useState('');
  const [formStartDate, setFormStartDate] = React.useState('');
  const [formDuration, setFormDuration] = React.useState('');
  const [errors, setErrors] = React.useState<{ name?: string; startDate?: string; duration?: string }>({});
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);

  function handleImportClick() {
    fileInputRef.current?.click();
  }

  function openEditForSelected() {
    if (selectedId == null) return;
    const current = list.find((i) => i.id === selectedId);
    if (!current) return;
    setFormName(current.name);
    setFormDepartment(current.department);
    setFormMentor(current.mentor);
    const parts = current.startDate.includes('/') ? current.startDate.split('/') : [];
    const iso =
      parts.length === 3
        ? `${parts[2]}-${parts[1].padStart(2, '0')}-${parts[0].padStart(2, '0')}`
        : current.startDate;
    setFormStartDate(iso);
    setFormDuration(current.duration);
    setErrors({});
    setEditOpen(true);
  }

  function handleEditSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors: { name?: string; startDate?: string; duration?: string } = {};
    if (!formName.trim()) nextErrors.name = 'Vui lòng nhập họ tên';
    if (!formStartDate) nextErrors.startDate = 'Vui lòng chọn ngày bắt đầu';
    if (!formDuration.trim()) nextErrors.duration = 'Vui lòng nhập thời gian';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || selectedId == null) return;

    setList((prev) =>
      prev.map((i) =>
        i.id === selectedId
          ? {
              ...i,
              name: formName,
              department: formDepartment,
              mentor: formMentor,
              startDate: formStartDate.includes('-')
                ? formStartDate.split('-').reverse().join('/')
                : formStartDate,
              duration: formDuration,
            }
          : i,
      ),
    );
    setEditOpen(false);
  }

  function handleFileSelected(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    // Placeholder: parse file here later
    // Reset input so same file can be selected again
    event.currentTarget.value = '';
  }

  const filteredInterns = React.useMemo(() => {
    return list.filter((i) => {
      const matchesDepartment = selectedDepartment === 'all' || i.department === selectedDepartment;
      const matchesSearch =
        searchQuery === '' ||
        i.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        i.mentor.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesDepartment && matchesSearch;
    });
  }, [searchQuery, selectedDepartment, list]);

  function handleAddSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors: { name?: string; startDate?: string; duration?: string } = {};
    if (!formName.trim()) nextErrors.name = 'Vui lòng nhập họ tên';
    if (!formStartDate) nextErrors.startDate = 'Vui lòng chọn ngày bắt đầu';
    if (!formDuration.trim()) nextErrors.duration = 'Vui lòng nhập thời gian';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    const newId = list.length ? Math.max(...list.map(i => i.id)) + 1 : 1;
    const newItem = {
      id: newId,
      name: formName || 'Chưa đặt tên',
      department: formDepartment,
      startDate: formStartDate || '',
      duration: formDuration || '',
      score: 0,
      status: 'other',
      mentor: formMentor || '',
    };
    setList(prev => [newItem, ...prev]);
    setAddOpen(false);
    setFormName('');
    setFormDepartment('Kỹ thuật');
    setFormMentor('');
    setFormStartDate('');
    setFormDuration('');
    setErrors({});
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-[1400px] mx-auto space-y-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200 flex items-center justify-between">
          <div>
            <h1 className="text-gray-900">Danh sách</h1>
          </div>
          <Button
            variant="outline"
            onClick={onBack}
            className="gap-2 transition-transform hover:shadow-sm active:scale-95 active:translate-y-px"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            Quay lại
          </Button>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <Card className="border-gray-200">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-gray-900">Danh sách học viên</CardTitle>
              <div className="flex items-center gap-1">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".xlsx,.xls,.csv"
                  onChange={handleFileSelected}
                  className="hidden sr-only"
                  style={{ display: 'none' }}
                />
                <Button variant="outline" size="sm" className="h-8 gap-1 transition-transform hover:shadow-sm active:scale-95 active:bg-gray-200" title="Import Excel" onClick={handleImportClick}>
                  <Upload className="h-4 w-4" />
                  Import
                </Button>
                <Dialog open={addOpen} onOpenChange={setAddOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm" className={`h-8 gap-1 transition-transform hover:shadow-sm active:scale-95 active:bg-gray-200 ${addOpen ? 'bg-gray-100 border-gray-300' : ''}`} title="Thêm mới" onClick={() => setAddOpen(true)}>
                      <Plus className="h-4 w-4" />
                      Thêm
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Thêm học viên</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleAddSubmit} className="space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs text-gray-600 mb-1">Họ tên</label>
                          <Input
                            value={formName}
                            onChange={(e) => setFormName(e.target.value)}
                            placeholder="Nhập họ tên"
                          className={`h-9 text-sm ${errors.name ? 'border-red-300 focus-visible:ring-red-400' : ''}`}
                          />
                        {errors.name && <p className="text-red-600 text-xs mt-1">{errors.name}</p>}
                        </div>
                        <div>
                          <label className="block text-xs text-gray-600 mb-1">Phòng ban</label>
                          <Select value={formDepartment} onValueChange={setFormDepartment}>
                            <SelectTrigger className="h-9 text-sm">
                              <SelectValue placeholder="Chọn phòng ban" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Kỹ thuật">Kỹ thuật</SelectItem>
                              <SelectItem value="Marketing">Marketing</SelectItem>
                              <SelectItem value="Kinh doanh">Kinh doanh</SelectItem>
                              <SelectItem value="Hành chính">Hành chính</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <label className="block text-xs text-gray-600 mb-1">Người hướng dẫn</label>
                          <Input
                            value={formMentor}
                            onChange={(e) => setFormMentor(e.target.value)}
                            placeholder="Nhập người hướng dẫn"
                            className="h-9 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-600 mb-1">Ngày bắt đầu</label>
                          <Input
                          type="date"
                            value={formStartDate}
                            onChange={(e) => setFormStartDate(e.target.value)}
                          className={`h-9 text-sm ${errors.startDate ? 'border-red-300 focus-visible:ring-red-400' : ''}`}
                          />
                        {errors.startDate && <p className="text-red-600 text-xs mt-1">{errors.startDate}</p>}
                        </div>
                        <div>
                          <label className="block text-xs text-gray-600 mb-1">Thời gian</label>
                          <Input
                            value={formDuration}
                            onChange={(e) => setFormDuration(e.target.value)}
                            placeholder="VD: 3 tháng"
                          className={`h-9 text-sm ${errors.duration ? 'border-red-300 focus-visible:ring-red-400' : ''}`}
                          />
                        {errors.duration && <p className="text-red-600 text-xs mt-1">{errors.duration}</p>}
                        </div>
                      </div>
                      <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => setAddOpen(false)}>
                          Hủy
                        </Button>
                      <Button type="submit">Lưu</Button>
                      </DialogFooter>
                    </form>
                  </DialogContent>
                </Dialog>
                <Dialog open={editOpen} onOpenChange={setEditOpen}>
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className={`h-8 gap-1 transition-transform hover:shadow-sm active:scale-95 active:bg-gray-200 ${selectedId!=null ? '' : 'opacity-50 cursor-not-allowed'}`}
                      title="Sửa"
                      onClick={openEditForSelected}
                      disabled={selectedId==null}
                    >
                      <Pencil className="h-4 w-4" />
                      Sửa
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Sửa học viên</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleEditSubmit} className="space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs text-gray-600 mb-1">Họ tên</label>
                          <Input
                            value={formName}
                            onChange={(e) => setFormName(e.target.value)}
                            className={`h-9 text-sm ${errors.name ? 'border-red-300 focus-visible:ring-red-400' : ''}`}
                          />
                          {errors.name && <p className="text-red-600 text-xs mt-1">{errors.name}</p>}
                        </div>
                        <div>
                          <label className="block text-xs text-gray-600 mb-1">Phòng ban</label>
                          <Select value={formDepartment} onValueChange={setFormDepartment}>
                            <SelectTrigger className="h-9 text-sm">
                              <SelectValue placeholder="Chọn phòng ban" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Kỹ thuật">Kỹ thuật</SelectItem>
                              <SelectItem value="Marketing">Marketing</SelectItem>
                              <SelectItem value="Kinh doanh">Kinh doanh</SelectItem>
                              <SelectItem value="Hành chính">Hành chính</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <label className="block text-xs text-gray-600 mb-1">Người hướng dẫn</label>
                          <Input
                            value={formMentor}
                            onChange={(e) => setFormMentor(e.target.value)}
                            className="h-9 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-600 mb-1">Ngày bắt đầu</label>
                          <Input
                            type="date"
                            value={formStartDate}
                            onChange={(e) => setFormStartDate(e.target.value)}
                            className={`h-9 text-sm ${errors.startDate ? 'border-red-300 focus-visible:ring-red-400' : ''}`}
                          />
                          {errors.startDate && <p className="text-red-600 text-xs mt-1">{errors.startDate}</p>}
                        </div>
                        <div>
                          <label className="block text-xs text-gray-600 mb-1">Thời gian</label>
                          <Input
                            value={formDuration}
                            onChange={(e) => setFormDuration(e.target.value)}
                            className={`h-9 text-sm ${errors.duration ? 'border-red-300 focus-visible:ring-red-400' : ''}`}
                          />
                          {errors.duration && <p className="text-red-600 text-xs mt-1">{errors.duration}</p>}
                        </div>
                      </div>
                      <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => setEditOpen(false)}>
                          Hủy
                        </Button>
                        <Button type="submit">Lưu</Button>
                      </DialogFooter>
                    </form>
                  </DialogContent>
                </Dialog>
                <Button variant="destructive" size="sm" className="h-8 gap-1 transition-transform hover:shadow-sm active:scale-95 active:bg-red-700" title="Xóa">
                  <Trash2 className="h-4 w-4" />
                  Xóa
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap items-center gap-1 mb-2">
                <div className="w-full sm:w-72 md:w-80">
                  <Input
                    type="text"
                    placeholder="Tìm kiếm theo tên hoặc người hướng dẫn..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="border-gray-300 h-8 text-xs"
                  />
                </div>
                <div className="w-full sm:w-56">
                  <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                    <SelectTrigger className="border-gray-300 h-8 text-xs px-2 w-full">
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
                </div>
              </div>
              <div className="rounded-md border border-gray-200">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50">
                      <TableHead className="text-gray-700">Họ tên</TableHead>
                      <TableHead className="text-gray-700">Phòng ban</TableHead>
                      <TableHead className="text-gray-700">Người hướng dẫn</TableHead>
                      <TableHead className="text-gray-700">Ngày bắt đầu</TableHead>
                      <TableHead className="text-gray-700">Thời gian</TableHead>
                      {/* Removed: Điểm, Xếp loại, Thao tác per-row */}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredInterns.map((i) => (
                      <TableRow
                        key={i.id}
                        className={`hover:bg-gray-50 cursor-pointer ${selectedId===i.id ? 'bg-blue-50 ring-1 ring-blue-200' : ''}`}
                        onClick={() => setSelectedId(i.id)}
                      >
                        <TableCell>
                          <div className={`flex items-center gap-3 ${selectedId===i.id ? 'font-medium text-gray-900' : ''}`}>
                            <Avatar className="h-8 w-8">
                              <AvatarFallback className="bg-blue-100 text-blue-700">
                                {i.name.split(' ').slice(-1)[0].charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                            <span className="text-gray-900">{i.name}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-gray-600">{i.department}</TableCell>
                        <TableCell className="text-gray-600">{i.mentor}</TableCell>
                        <TableCell className="text-gray-600">{i.startDate}</TableCell>
                        <TableCell className="text-gray-600">{i.duration}</TableCell>
                        {/* Removed: per-row action cells */}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              {filteredInterns.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  Không tìm thấy học viên phù hợp
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}


