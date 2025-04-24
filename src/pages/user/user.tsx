import { Pencil, Trash, User } from 'lucide-react';
import TableContainer from '../../components/molecules/table/TableContainer';
import { Button } from '../../components/ui/button';
import { TableCell, TableRow } from '../../components/ui/table';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../../components/ui/card';

function generateUserTableData(
  users: { id: number; name: string; email: string }[]
) {
  const headers = ['No', 'Name', 'Email', 'Actions'];
  const rows = users.map(user => (
    <TableRow key={user.id}>
      <TableCell className="px-4">{user.id}</TableCell>
      <TableCell className="px-4">{user.name}</TableCell>
      <TableCell className="px-4">{user.email}</TableCell>
      <TableCell className="px-4 flex gap-3">
        <Button size={'sm'} variant="outline" className="cursor-pointer">
          <Pencil color="blue" />
        </Button>
        <Button size={'sm'} variant="destructive" className="cursor-pointer">
          <Trash />
        </Button>
      </TableCell>
    </TableRow>
  ));
  return { headers, rows };
}

export default function UserPage() {
  const users = [
    { id: 1, name: 'John Doe', email: 'john.doe@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com' },
    { id: 3, name: 'Alice Johnson', email: 'alice.johnson@example.com' },
  ];

  const { headers, rows } = generateUserTableData(users);

  return (
    <>
      <div className="mx-auto flex flex-col gap-6">
        <section>
          <div className="flex flex-row items-center justify-between">
            <h1 className="text-2xl font-semibold text-gray-900">User</h1>
            <div className="flex gap-3">
              <Button size={'sm'} className="cursor-pointer">
                <User /> Create
              </Button>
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
              <CardTitle>List User</CardTitle>
              <CardDescription>
                This is a list of all users in the system.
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
