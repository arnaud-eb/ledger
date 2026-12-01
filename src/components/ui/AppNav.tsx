'use client';

import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import Link from 'next/link';
import { useSelectedLayoutSegment } from 'next/navigation';

import { TransferIcon } from '@/components/ui/icons/TransferIcon';
import { WalletIcon } from '@/components/ui/icons/WalletIcon';
import { focusRing, layout, radius } from '@/theme';

const navItems = [
  { href: '/', segment: null, label: 'Accounts', Icon: WalletIcon },
  { href: '/transfers', segment: 'transfers', label: 'Transfers', Icon: TransferIcon },
] as const;

const NavLink = styled(Link)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  color: theme.palette.text.secondary,
  textDecoration: 'none',
  fontSize: theme.typography.body1.fontSize,
  '&[aria-current="page"]': {
    color: theme.palette.text.primary,
    fontWeight: theme.typography.fontWeightMedium,
  },
  [theme.breakpoints.up('md')]: {
    gap: theme.spacing(2),
    padding: theme.spacing(2, 2.5),
    borderRadius: theme.shape.borderRadius,
    '&[aria-current="page"]': { backgroundColor: theme.palette.surface.raised },
  },
  [theme.breakpoints.down('md')]: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    gap: theme.spacing(0.5),
    fontSize: theme.typography.body2.fontSize,
    '& .nav-icon': {
      padding: theme.spacing(0.5, 2.5),
      borderRadius: radius.pill,
    },
    '&[aria-current="page"] .nav-icon': { backgroundColor: theme.palette.surface.raised },
    '&:focus-visible': { outline: 'none' },
    '&:focus-visible .nav-icon': focusRing,
  },
}));

export function AppNav() {
  const activeSegment = useSelectedLayoutSegment();

  return (
    <Box
      component="nav"
      aria-label="Main"
      sx={{
        bgcolor: 'background.rail',
        zIndex: 'appBar',
        display: 'flex',
        position: { xs: 'fixed', md: 'sticky' },
        inset: { xs: 'auto 0 0 0', md: 'auto' },
        top: { md: 0 },
        height: { xs: layout.bottomNavHeight, md: '100dvh' },
        width: { md: layout.sidebarWidth },
        flexShrink: 0,
        flexDirection: { md: 'column' },
        gap: { md: 1 },
        p: { md: 2 },
      }}
    >
      {navItems.map(({ href, segment, label, Icon }) => (
        <NavLink
          key={href}
          href={href}
          aria-current={activeSegment === segment ? 'page' : undefined}
        >
          <Box component="span" className="nav-icon" sx={{ display: 'flex' }}>
            <Icon />
          </Box>
          {label}
        </NavLink>
      ))}
    </Box>
  );
}
