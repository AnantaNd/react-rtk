import { EllipsisVertical, Trash } from 'lucide-react';
import { Button } from '../../components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../../components/ui/card';
import TableContainer from '../../components/molecules/table/TableContainer';
import { TableCell, TableRow } from '../../components/ui/table';
import { Badge } from '../../components/ui/badge';

const headers = ['Date', 'Name', 'Role', 'Activity', 'Status Code', ''];

const dummyData = [
  {
    date: '2023-10-01',
    name: 'John Doe',
    role: 'Admin',
    activity: 'Login',
    statusCode: 200,
    description: 'Successful login',
  },
  {
    date: '2023-10-02',
    name: 'Jane Smith',
    role: 'User',
    activity: 'File Upload',
    statusCode: 201,
    description: 'Uploaded a document',
  },
  {
    date: '2023-10-03',
    name: 'Alice Johnson',
    role: 'Moderator',
    activity: 'Delete Post',
    statusCode: 403,
    description: 'Unauthorized action',
  },
  {
    date: '2023-10-03',
    name: 'Jhon Doe',
    role: 'Admin',
    activity: 'Get User',
    statusCode: 401,
    description: 'Unauthorized action',
  },
];

function generateActivityLogTableData(
  logs: {
    date: string;
    name: string;
    role: string;
    activity: string;
    statusCode: number;
    description: string;
  }[]
) {
  const rows = logs.map((log, index) => (
    <TableRow key={index}>
      <TableCell className="px-4">{log.date}</TableCell>
      <TableCell className="px-4">{log.name}</TableCell>
      <TableCell className="px-4">{log.role}</TableCell>
      <TableCell className="px-4">{log.activity}</TableCell>
      <TableCell className="px-4">
        <Badge variant={'outline'}>{log.statusCode}</Badge>
      </TableCell>
      <TableCell className="px-4">
        <Button size={'sm'} variant="ghost" className="cursor-pointer">
          <EllipsisVertical />
        </Button>
      </TableCell>
    </TableRow>
  ));
  return { headers, rows };
}

export default function ActivityLogPage() {
  const { headers, rows } = generateActivityLogTableData(dummyData);

  return (
    <>
      <div className="mx-auto flex flex-col gap-6">
        <section>
          <div className="flex flex-row items-center justify-between">
            <h1 className="text-2xl font-semibold text-gray-900">
              Activity Logs
            </h1>
            <div className="flex gap-3">
              <Button
                size={'sm'}
                className="cursor-pointer"
                variant="destructive"
              >
                <Trash />
                <span> Delete Batch</span>
              </Button>
            </div>
          </div>
        </section>
        <section>
          <Card>
            <CardHeader>
              <CardTitle>Activity Log Users</CardTitle>
              <CardDescription>
                This is a list of activity history users in the system.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <TableContainer header={headers} data={rows} />
            </CardContent>
          </Card>
        </section>
      </div>
    </>
  );
}
