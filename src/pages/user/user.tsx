import { Pencil, Trash } from 'lucide-react';
import TableContainer from '../../components/molecules/table/TableContainer';
import { Button } from '../../components/ui/button';
import { TableCell, TableRow } from '../../components/ui/table';
import {
  Card,
  CardContent,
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
        <Button size={'sm'} variant="ghost" className="cursor-pointer">
          <Pencil color="blue" />
        </Button>
        <Button size={'sm'} variant="ghost" className="cursor-pointer">
          <Trash color="red" />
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
          <h1 className="text-2xl font-semibold text-gray-900">User</h1>
        </section>
        <section>
          <Card>
            <CardHeader>
              <CardTitle>List User</CardTitle>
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
