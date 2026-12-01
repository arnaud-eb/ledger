import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

import { TransferAmount } from '@/components/transfers/TransferAmount';
import type { ColumnHeader } from '@/components/ui/ListSkeleton';
import { formatDateTime, formatTransferRoute } from '@/lib/format';
import type { Transfer } from '@/lib/types';

export const transfersTableColumns: ColumnHeader[] = [
  { label: 'Transfer', width: '50%' },
  { label: 'Date', width: '25%' },
  { label: 'Amount', width: '25%', align: 'right' },
];

export function TransfersTable({ transfers }: { transfers: Transfer[] }) {
  return (
    <Paper sx={{ display: { xs: 'none', md: 'block' }, overflow: 'hidden' }}>
      <Table aria-label="Transfers">
        <TableHead>
          <TableRow>
            {transfersTableColumns.map((column) => (
              <TableCell key={column.label} align={column.align} sx={{ width: column.width }}>
                {column.label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {transfers.map((transfer) => (
            <TableRow key={transfer.id} sx={{ '&:last-child td': { borderBottom: 0 } }}>
              <TableCell sx={{ fontWeight: 'fontWeightMedium' }}>
                {formatTransferRoute(transfer)}
              </TableCell>
              <TableCell sx={{ color: 'text.secondary' }}>
                <time dateTime={transfer.createdAt}>{formatDateTime(transfer.createdAt)}</time>
              </TableCell>
              <TableCell align="right">
                <TransferAmount transfer={transfer} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}
