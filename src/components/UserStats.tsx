import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Users, UserCheck, Calendar } from 'lucide-react';
import { getRegisteredUsers } from '../api/auth';
import { LoadingSpinner } from './LoadingSpinner';

export function UserStats() {
  const { data: users, isLoading } = useQuery({
    queryKey: ['users'],
    queryFn: getRegisteredUsers,
  });

  if (isLoading) {
    return (
      <Card>
        <CardContent className="pt-6">
          <LoadingSpinner text="Đang tải thống kê..." />
        </CardContent>
      </Card>
    );
  }

  const totalUsers = users?.length || 0;
  const recentUsers = users?.filter(user => {
    const userDate = new Date(user.createdAt);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return userDate > weekAgo;
  }).length || 0;

  return (
    <div className="grid md:grid-cols-3 gap-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm">Tổng người dùng</CardTitle>
          <Users className="size-4 text-gray-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalUsers}</div>
          <p className="text-xs text-gray-500 mt-1">Đã đăng ký</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm">Người dùng mới</CardTitle>
          <UserCheck className="size-4 text-gray-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{recentUsers}</div>
          <p className="text-xs text-gray-500 mt-1">7 ngày qua</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm">Hoạt động</CardTitle>
          <Calendar className="size-4 text-gray-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">Cao</div>
          <p className="text-xs text-gray-500 mt-1">Mức độ tương tác</p>
        </CardContent>
      </Card>
    </div>
  );
}
