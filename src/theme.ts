import { buttonClasses } from '@mui/material/Button';
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface TypeBackground {
    rail: string;
  }
  interface Palette {
    surface: { raised: string };
    errorText: string;
    controlBorder: string;
  }
  interface PaletteOptions {
    surface?: { raised: string };
    errorText?: string;
    controlBorder?: string;
  }
}

const colors = {
  rail: '#333E53',
  page: '#3C4459',
  paper: '#465066',
  raised: '#4C5264',
  divider: '#5A677F',
  controlBorder: '#979FAE',
  textPrimary: '#FFFFFF',
  textSecondary: '#C0C5D1',
  primary: '#A6E79C',
  onPrimary: '#1B2418',
  error: '#EF8C84',
  errorText: '#F8B4AE',
};

export const radius = {
  card: 16,
  input: 12,
  pill: 999,
};

export const layout = {
  sidebarWidth: 220,
  bottomNavHeight: 80,
  avatarSize: 40,
  contentMaxWidth: 1200,
  messageCardMaxWidth: 576,
  messageIconSize: 64,
  pageGutterY: 24,
  floatingGap: 16,
};

export const insetSurfaceClassName = 'Ledger-insetSurface';

const browserBaseFontSize = 16;

function rem(px: number) {
  return `${px / browserBaseFontSize}rem`;
}

export const focusRing = {
  outline: `2px solid ${colors.primary}`,
  outlineOffset: 2,
};

const baseTheme = createTheme({
  palette: {
    mode: 'dark',
    background: { default: colors.page, paper: colors.paper, rail: colors.rail },
    surface: { raised: colors.raised },
    divider: colors.divider,
    controlBorder: colors.controlBorder,
    text: { primary: colors.textPrimary, secondary: colors.textSecondary },
    primary: { main: colors.primary, contrastText: colors.onPrimary },
    error: { main: colors.error },
    errorText: colors.errorText,
  },
  shape: { borderRadius: radius.input },
  spacing: 8,
  typography: {
    fontFamily: 'var(--font-inter), system-ui, sans-serif',
    fontWeightMedium: 600,
    body1: { fontSize: rem(15) },
    body2: { fontSize: rem(13) },
    button: { fontSize: rem(15), fontWeight: 600, textTransform: 'none' },
    overline: {
      fontSize: rem(11),
      fontWeight: 600,
      letterSpacing: '0.08em',
      lineHeight: 1.6,
      textTransform: 'uppercase',
    },
  },
});

export const theme = createTheme(baseTheme, {
  typography: {
    h1: {
      fontSize: rem(28),
      fontWeight: 700,
      lineHeight: 1.2,
      [baseTheme.breakpoints.down('sm')]: { fontSize: rem(26) },
    },
    h2: { fontSize: rem(22), fontWeight: 700, lineHeight: 1.3 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { WebkitTapHighlightColor: 'transparent' },
        a: { color: baseTheme.palette.primary.main },
        ':focus-visible': focusRing,
      },
    },
    MuiButtonBase: {
      styleOverrides: {
        root: { '&.Mui-focusVisible': focusRing },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true, disableFocusRipple: true },
      styleOverrides: {
        root: {
          borderRadius: radius.pill,
          paddingInline: baseTheme.spacing(3),
          minHeight: 48,
          whiteSpace: 'nowrap',
        },
        outlined: {
          color: baseTheme.palette.text.primary,
          borderColor: baseTheme.palette.controlBorder,
        },
        contained: {
          [`&.${buttonClasses.loading}.${buttonClasses.disabled}`]: {
            backgroundColor: baseTheme.palette.primary.main,
            [`& .${buttonClasses.loadingIndicator}`]: {
              color: baseTheme.palette.primary.contrastText,
            },
          },
        },
      },
    },
    MuiIconButton: {
      defaultProps: { disableFocusRipple: true },
      styleOverrides: {
        root: {
          backgroundColor: baseTheme.palette.surface.raised,
          color: baseTheme.palette.text.primary,
        },
      },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: { backgroundImage: 'none', borderRadius: radius.card },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: { borderRadius: radius.card },
        paperFullScreen: {
          borderRadius: 0,
          backgroundColor: baseTheme.palette.background.default,
          [`& .MuiOutlinedInput-root, & .${insetSurfaceClassName}`]: {
            backgroundColor: baseTheme.palette.background.paper,
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: radius.input,
          backgroundColor: baseTheme.palette.background.default,
          '& .MuiOutlinedInput-notchedOutline': { borderColor: baseTheme.palette.controlBorder },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: baseTheme.palette.primary.main,
          },
          '&.Mui-error .MuiOutlinedInput-notchedOutline': {
            borderColor: baseTheme.palette.error.main,
            borderWidth: 2,
          },
        },
      },
    },
    MuiNativeSelect: {
      styleOverrides: {
        select: { textOverflow: 'ellipsis' },
      },
    },
    MuiFormLabel: {
      styleOverrides: {
        root: {
          ...baseTheme.typography.overline,
          color: baseTheme.palette.text.secondary,
          '&.Mui-focused, &.Mui-error': { color: baseTheme.palette.text.secondary },
        },
      },
    },
    MuiFormHelperText: {
      styleOverrides: {
        root: {
          marginInline: 0,
          fontSize: rem(13),
          color: baseTheme.palette.text.secondary,
          '&.Mui-error': { color: baseTheme.palette.errorText },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: { borderColor: baseTheme.palette.divider, fontSize: rem(15) },
        head: { ...baseTheme.typography.overline, color: baseTheme.palette.text.secondary },
      },
    },
    MuiSnackbarContent: {
      styleOverrides: {
        root: {
          backgroundColor: baseTheme.palette.primary.main,
          color: baseTheme.palette.primary.contrastText,
          borderRadius: radius.pill,
          fontSize: rem(15),
          fontWeight: 600,
        },
      },
    },
    MuiSkeleton: {
      defaultProps: { animation: 'wave' },
    },
  },
});
