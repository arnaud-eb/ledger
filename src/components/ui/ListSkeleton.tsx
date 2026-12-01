import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Skeleton from '@mui/material/Skeleton';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import visuallyHidden from '@mui/utils/visuallyHidden';

import { layout } from '@/theme';

export type ColumnHeader = { label: string; width: string; align?: 'left' | 'right' };

const rowKeys = ['first', 'second', 'third'];

const avatarSkeleton = (
  <Skeleton
    variant="circular"
    width={layout.avatarSize}
    height={layout.avatarSize}
    sx={{ flexShrink: 0 }}
  />
);

type ListSkeletonProps = { label: string; columns: ColumnHeader[]; hasAvatar?: boolean };

export function ListSkeleton({ label, columns, hasAvatar = true }: ListSkeletonProps) {
  return (
    <Paper aria-busy="true" sx={{ overflow: 'hidden' }}>
      <Box role="status" sx={visuallyHidden}>
        {label}
      </Box>
      <Table aria-hidden sx={{ display: { xs: 'none', md: 'table' } }}>
        <TableHead>
          <TableRow>
            {columns.map((column) => (
              <TableCell key={column.label} align={column.align} sx={{ width: column.width }}>
                {column.label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rowKeys.map((rowKey) => (
            <TableRow key={rowKey} sx={{ '&:last-child td': { borderBottom: 0 } }}>
              {columns.map((column, index) => (
                <TableCell key={column.label}>
                  {index === 0 ? (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      {hasAvatar && avatarSkeleton}
                      <Skeleton width="50%" />
                    </Box>
                  ) : (
                    <Skeleton width="40%" sx={{ ml: column.align === 'right' ? 'auto' : 0 }} />
                  )}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Box aria-hidden sx={{ display: { md: 'none' }, px: { xs: 1.5, sm: 2 }, py: 1 }}>
        {rowKeys.map((rowKey) => (
          <Box
            key={rowKey}
            sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1.5, sm: 2 }, py: 1.5 }}
          >
            {hasAvatar && avatarSkeleton}
            <Box sx={{ flex: 1 }}>
              <Skeleton width="50%" />
              <Skeleton width="30%" />
            </Box>
            <Skeleton width="25%" />
          </Box>
        ))}
      </Box>
    </Paper>
  );
}
