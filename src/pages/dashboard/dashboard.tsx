'use client';

import {
  BarChart3,
  Users,
  ShoppingCart,
  Package,
  ChevronDown,
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';
import { Badge } from '../../components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../../components/ui/dropdown-menu';

export default function DashboardPage() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>

        {/* Stats cards */}
        <div className="grid grid-cols-1 gap-6 mt-6 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Pengguna"
            value="2,543"
            description="+12.5% dari bulan lalu"
            icon={<Users className="w-6 h-6 text-blue-600" />}
          />
          <StatCard
            title="Pesanan Baru"
            value="123"
            description="+8.2% dari minggu lalu"
            icon={<ShoppingCart className="w-6 h-6 text-green-600" />}
          />
          <StatCard
            title="Produk"
            value="456"
            description="12 produk baru"
            icon={<Package className="w-6 h-6 text-purple-600" />}
          />
          <StatCard
            title="Pendapatan"
            value="Rp 12,5 jt"
            description="+15.3% dari bulan lalu"
            icon={<BarChart3 className="w-6 h-6 text-yellow-600" />}
          />
        </div>

        {/* Charts and tables */}
        <div className="grid grid-cols-1 gap-6 mt-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Aktivitas Terbaru</CardTitle>
              <CardDescription>
                Aktivitas pengguna dalam 7 hari terakhir
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80 flex items-center justify-center bg-gray-100 rounded-md">
                <div className="text-center">
                  <BarChart3 className="w-12 h-12 mx-auto text-gray-400" />
                  <p className="mt-2 text-sm text-gray-500">
                    Grafik Aktivitas Pengguna
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Produk Terlaris</CardTitle>
              <CardDescription>
                Produk dengan penjualan tertinggi
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80 flex items-center justify-center bg-gray-100 rounded-md">
                <div className="text-center">
                  <BarChart3 className="w-12 h-12 mx-auto text-gray-400" />
                  <p className="mt-2 text-sm text-gray-500">
                    Grafik Produk Terlaris
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent orders table */}
        <div className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Pesanan Terbaru</CardTitle>
              <CardDescription>Daftar pesanan yang baru masuk</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID Pesanan</TableHead>
                    <TableHead>Pelanggan</TableHead>
                    <TableHead>Tanggal</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orders.map(order => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">{order.id}</TableCell>
                      <TableCell>{order.customer}</TableCell>
                      <TableCell>{order.date}</TableCell>
                      <TableCell>{order.total}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            order.status === 'Selesai'
                              ? 'default'
                              : order.status === 'Diproses'
                              ? 'secondary'
                              : order.status === 'Dikirim'
                              ? 'outline'
                              : 'destructive'
                          }
                        >
                          {order.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <span>Aksi</span>
                              <ChevronDown className="w-4 h-4 ml-1" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>Lihat Detail</DropdownMenuItem>
                            <DropdownMenuItem>Edit Pesanan</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-red-600">
                              Batalkan
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        {/* Recent activity */}
        <div className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Aktivitas Terbaru</CardTitle>
              <CardDescription>
                Aktivitas sistem dalam 24 jam terakhir
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activities.map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 pb-4 border-b last:border-0"
                  >
                    <div className={`p-2 rounded-full ${activity.bgColor}`}>
                      {activity.icon}
                    </div>
                    <div>
                      <p className="font-medium">{activity.title}</p>
                      <p className="text-sm text-gray-500">
                        {activity.description}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, description, icon }) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500">{title}</p>
            <p className="text-2xl font-semibold mt-1">{value}</p>
            <p className="text-xs text-gray-500 mt-1">{description}</p>
          </div>
          <div className="p-3 bg-gray-100 rounded-full">{icon}</div>
        </div>
      </CardContent>
    </Card>
  );
}

const orders = [
  {
    id: 'ORD-001',
    customer: 'Budi Santoso',
    date: '24 Apr 2023',
    total: 'Rp 1.250.000',
    status: 'Selesai',
  },
  {
    id: 'ORD-002',
    customer: 'Siti Rahayu',
    date: '23 Apr 2023',
    total: 'Rp 850.000',
    status: 'Dikirim',
  },
  {
    id: 'ORD-003',
    customer: 'Ahmad Hidayat',
    date: '22 Apr 2023',
    total: 'Rp 2.100.000',
    status: 'Diproses',
  },
  {
    id: 'ORD-004',
    customer: 'Dewi Lestari',
    date: '21 Apr 2023',
    total: 'Rp 750.000',
    status: 'Dibatalkan',
  },
  {
    id: 'ORD-005',
    customer: 'Eko Prasetyo',
    date: '20 Apr 2023',
    total: 'Rp 1.500.000',
    status: 'Selesai',
  },
];

const activities = [
  {
    icon: <Users className="w-5 h-5 text-blue-600" />,
    title: 'Pengguna Baru Terdaftar',
    description: 'Siti Rahayu telah mendaftar sebagai pengguna baru',
    time: '2 jam yang lalu',
    bgColor: 'bg-blue-100',
  },
  {
    icon: <ShoppingCart className="w-5 h-5 text-green-600" />,
    title: 'Pesanan Baru',
    description: 'Ahmad Hidayat telah membuat pesanan baru',
    time: '4 jam yang lalu',
    bgColor: 'bg-green-100',
  },
  {
    icon: <Package className="w-5 h-5 text-purple-600" />,
    title: 'Produk Diperbarui',
    description: 'Admin telah memperbarui 5 produk',
    time: '6 jam yang lalu',
    bgColor: 'bg-purple-100',
  },
  {
    icon: <BarChart3 className="w-5 h-5 text-yellow-600" />,
    title: 'Laporan Bulanan',
    description: 'Laporan penjualan bulan April telah tersedia',
    time: '12 jam yang lalu',
    bgColor: 'bg-yellow-100',
  },
];
