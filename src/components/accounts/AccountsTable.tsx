import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

import { CurrencyAvatar } from '@/components/ui/CurrencyAvatar';
import type { ColumnHeader } from '@/components/ui/ListSkeleton';
import { Money } from '@/components/ui/Money';
import { formatAccountLabel } from '@/lib/money';
import type { Account } from '@/lib/types';

export const accountsTableColumns: ColumnHeader[] = [
  { label: 'Account', width: '45%' },
  { label: 'Owner ID', width: '30%' },
  { label: 'Balance', width: '25%', align: 'right' },
];

export function AccountsTable({ accounts }: { accounts: Account[] }) {
  return (
    <Paper sx={{ display: { xs: 'none', md: 'block' }, overflow: 'hidden' }}>
      <Table aria-label="Accounts">
        <TableHead>
          <TableRow>
            {accountsTableColumns.map((column) => (
              <TableCell key={column.label} align={column.align} sx={{ width: column.width }}>
                {column.label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {accounts.map((account) => (
            <TableRow key={account.id} sx={{ '&:last-child td': { borderBottom: 0 } }}>
              <TableCell>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    fontWeight: 'fontWeightMedium',
                  }}
                >
                  <CurrencyAvatar currency={account.currency} />
                  {formatAccountLabel(account)}
                </Box>
              </TableCell>
              <TableCell sx={{ color: 'text.secondary' }}>{account.ownerId}</TableCell>
              <TableCell align="right" sx={{ fontWeight: 'fontWeightMedium' }}>
                <Money amount={account.balance} currency={account.currency} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}
