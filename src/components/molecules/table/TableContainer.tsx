import { tableContainerProps } from '../../../utils/props';
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from '../../ui/table';

export default function TableContainer({ data, header }: tableContainerProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          {header.map((item, index) => (
            <TableCell key={index} className="px-4 font-semibold">
              {item}
            </TableCell>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>{data}</TableBody>
    </Table>
  );
}
