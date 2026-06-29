import type { Meta, StoryObj } from '@storybook/react-vite';
import { ThemeProvider } from './index';
import { RootState } from '@/states';
import { useTheme, alpha } from '@mui/material/styles';
import { EboltIcon } from '@/assets/icons/EboltIcon';
import { SignInIcon } from '@/assets/icons/SignInIcon';
import { EmailIcon } from '@/assets/icons/EmailIcon';
import { LockIcon } from '@/assets/icons/LockIcon';
import { EyeIcon } from '@/assets/icons/EyeIcon';
import { EyeOffIcon } from '@/assets/icons/EyeOffIcon';
import { useSelector } from 'react-redux';
import {
  Box,
  Button,
  Card,
  CardContent,
  CardActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Typography,
  Alert,
  Checkbox,
  FormControlLabel,
  Stack,
  Divider,
  Grid,
  Radio,
  RadioGroup,
  Switch,
  ToggleButton,
  ToggleButtonGroup,
  Breadcrumbs,
  Link,
  Pagination,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Paper,
  Chip,
  List,
  ListItemButton,
  ListItemText,
  LinearProgress,
  CircularProgress,
} from '@mui/material';

const meta: Meta<typeof ThemeProvider> = {
  title: 'System/ThemeProvider',
  component: ThemeProvider,
};

export default meta;
type Story = StoryObj<typeof ThemeProvider>;

export const BasicShowcase: Story = {
  render: () => {
    return (
      <Box sx={{ p: 4, maxWidth: 800, mx: 'auto' }}>
        <Typography
          variant="h3"
          component="h1"
          gutterBottom
          sx={{ fontWeight: 'bold' }}
        >
          Basic Showcase
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" gutterBottom>
          Preview how components adapt to the selected theme and mode.
        </Typography>

        <Divider sx={{ my: 3 }} />

        {/* 1. Typography Section */}
        <Box sx={{ mb: 5 }}>
          <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold' }}>
            1. Typography
          </Typography>
          <Stack spacing={1}>
            <Typography variant="h4">Heading 4</Typography>
            <Typography variant="h5">Heading 5</Typography>
            <Typography variant="h6">Heading 6</Typography>
            <Typography variant="body1">
              Body 1: Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Vestibulum id lorem id ligula vulputate sodales.
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Body 2 (Secondary): Supporting text that has lower visual weight.
            </Typography>
            <Typography variant="caption" color="primary">
              Caption (Primary colored): Small metadata or helper text.
            </Typography>
          </Stack>
        </Box>

        {/* 2. Buttons Section */}
        <Box sx={{ mb: 5 }}>
          <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold' }}>
            2. Buttons
          </Typography>
          <Stack
            direction="row"
            spacing={2}
            useFlexGap
            sx={{ gap: 2, flexWrap: 'wrap' }}
          >
            <Button variant="contained" color="primary">
              Primary Contained
            </Button>
            <Button variant="outlined" color="primary">
              Primary Outlined
            </Button>
            <Button variant="text" color="primary">
              Primary Text
            </Button>
            <Button variant="contained" color="secondary">
              Secondary Contained
            </Button>
            <Button variant="outlined" color="secondary">
              Secondary Outlined
            </Button>
            <Button variant="contained" color="error">
              Error Contained
            </Button>
          </Stack>
        </Box>

        {/* 3. Cards Section */}
        <Box sx={{ mb: 5 }}>
          <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold' }}>
            3. Cards
          </Typography>
          <Card variant="outlined" sx={{ borderRadius: 2 }}>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Word of the Day
              </Typography>
              <Typography variant="h5" component="div">
                be•nev•o•lent
              </Typography>
              <Typography sx={{ mb: 1.5 }} color="text.secondary">
                adjective
              </Typography>
              <Typography variant="body2">
                well meaning and kindly.
                <br />
                {'"a benevolent smile"'}
              </Typography>
            </CardContent>
            <CardActions>
              <Button size="small">Learn More</Button>
            </CardActions>
          </Card>
        </Box>

        {/* 4. Form Controls Section */}
        <Box sx={{ mb: 5 }}>
          <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold' }}>
            4. Form Controls
          </Typography>
          <Stack spacing={3} sx={{ maxWidth: 400 }}>
            <TextField
              label="Standard Input"
              variant="outlined"
              defaultValue="Hello World"
              fullWidth
            />
            <FormControl fullWidth>
              <InputLabel id="showcase-select-label">Select Option</InputLabel>
              <Select
                labelId="showcase-select-label"
                value={10}
                label="Select Option"
              >
                <MenuItem value={10}>Ten</MenuItem>
                <MenuItem value={20}>Twenty</MenuItem>
                <MenuItem value={30}>Thirty</MenuItem>
              </Select>
            </FormControl>
            <FormControlLabel
              control={<Checkbox defaultChecked color="primary" />}
              label="Remember me"
            />
          </Stack>
        </Box>

        {/* 5. Alerts Section */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold' }}>
            5. Alerts & Feedback
          </Typography>
          <Stack spacing={2}>
            <Alert severity="success">
              This is a success alert — check it out!
            </Alert>
            <Alert severity="info">This is an info alert — check it out!</Alert>
            <Alert severity="warning">
              This is a warning alert — check it out!
            </Alert>
            <Alert severity="error">
              This is an error alert — check it out!
            </Alert>
          </Stack>
        </Box>
      </Box>
    );
  },
};

export const ExtendedShowcase: Story = {
  render: () => {
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';
    const activeTheme = useSelector(
      (state: RootState) => state.appState?.theme || 'default'
    );

    const renderLogo = () => {
      if (activeTheme === 'win11') {
        return (
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '2px',
              width: 32,
              height: 32,
            }}
          >
            <Box sx={{ bgcolor: '#0078d4' }} />
            <Box sx={{ bgcolor: '#0078d4' }} />
            <Box sx={{ bgcolor: '#0078d4' }} />
            <Box sx={{ bgcolor: '#0078d4' }} />
          </Box>
        );
      }
      if (activeTheme === 'tahoe') {
        return (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 32,
              height: 32,
            }}
          >
            <Box
              sx={{
                width: 24,
                height: 24,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #007aff, #0a84ff)',
              }}
            />
          </Box>
        );
      }
      return <Box sx={{ fontSize: '1.5rem', lineHeight: 1 }}>🎨</Box>;
    };

    const themeNameLabel =
      activeTheme === 'win11'
        ? 'Windows 11'
        : activeTheme === 'tahoe'
          ? 'macOS Tahoe'
          : activeTheme === 'ocean'
            ? 'Ocean Teal'
            : activeTheme === 'sunset'
              ? 'Sunset Orange'
              : 'Default Blue';

    return (
      <Box
        sx={{
          p: 4,
          bgcolor: 'background.default',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {/* Header section with theme logo */}
        <Box sx={{ width: '100%', maxWidth: 1400, mb: 4 }}>
          <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
            {renderLogo()}
            <Stack spacing={0.5}>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 700,
                  fontFamily:
                    '-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif',
                  letterSpacing: '-0.01em',
                }}
              >
                {themeNameLabel} Theme ({isDark ? 'Dark' : 'Light'})
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Comprehensive UI Component Showcase
              </Typography>
            </Stack>
          </Stack>
        </Box>

        <Grid container spacing={3} sx={{ maxWidth: 1400, width: '100%' }}>
          {/* Left Column */}
          <Grid size={{ xs: 12, md: 3.5 }}>
            <Stack spacing={3}>
              {/* Buttons Section */}
              <Card variant="outlined">
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ mb: 2.5 }}>
                    <Typography
                      variant="subtitle1"
                      sx={{ fontWeight: 600, lineHeight: 1.2 }}
                    >
                      Buttons
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Standard clickable actions and icon buttons
                    </Typography>
                  </Box>
                  <Divider sx={{ my: 1.5, opacity: 0.6 }} />
                  <Stack spacing={2.5}>
                    <Box>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ display: 'block', mb: 1, fontWeight: 500 }}
                      >
                        Filled
                      </Typography>
                      <Stack
                        direction="row"
                        spacing={1}
                        sx={{ gap: 1, flexWrap: 'wrap' }}
                      >
                        <Button
                          variant="contained"
                          color="primary"
                          size="small"
                        >
                          Primary
                        </Button>
                        <Button
                          variant="contained"
                          color="secondary"
                          size="small"
                        >
                          Secondary
                        </Button>
                        <Button
                          variant="contained"
                          color="success"
                          size="small"
                        >
                          Success
                        </Button>
                        <Button variant="contained" color="error" size="small">
                          Danger
                        </Button>
                      </Stack>
                    </Box>
                    <Box>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ display: 'block', mb: 1, fontWeight: 500 }}
                      >
                        Outline
                      </Typography>
                      <Stack
                        direction="row"
                        spacing={1}
                        sx={{ gap: 1, flexWrap: 'wrap' }}
                      >
                        <Button variant="outlined" color="primary" size="small">
                          Primary
                        </Button>
                        <Button
                          variant="outlined"
                          color="secondary"
                          size="small"
                        >
                          Secondary
                        </Button>
                        <Button variant="outlined" color="success" size="small">
                          Success
                        </Button>
                        <Button variant="outlined" color="error" size="small">
                          Danger
                        </Button>
                      </Stack>
                    </Box>
                    <Box>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ display: 'block', mb: 1, fontWeight: 500 }}
                      >
                        Text
                      </Typography>
                      <Stack
                        direction="row"
                        spacing={1}
                        sx={{ gap: 1, flexWrap: 'wrap' }}
                      >
                        <Button variant="text" color="primary" size="small">
                          Primary
                        </Button>
                        <Button variant="text" color="secondary" size="small">
                          Secondary
                        </Button>
                        <Button variant="text" color="success" size="small">
                          Success
                        </Button>
                        <Button variant="text" color="error" size="small">
                          Danger
                        </Button>
                      </Stack>
                    </Box>
                    <Box>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ display: 'block', mb: 1, fontWeight: 500 }}
                      >
                        Icon Buttons
                      </Typography>
                      <Stack
                        direction="row"
                        spacing={1}
                        sx={{ gap: 1, flexWrap: 'wrap' }}
                      >
                        <Button
                          variant="outlined"
                          sx={{ minWidth: 36, height: 36, p: 0 }}
                        >
                          ❤️
                        </Button>
                        <Button
                          variant="outlined"
                          sx={{ minWidth: 36, height: 36, p: 0 }}
                        >
                          ✏️
                        </Button>
                        <Button
                          variant="outlined"
                          sx={{ minWidth: 36, height: 36, p: 0 }}
                        >
                          🗑️
                        </Button>
                        <Button
                          variant="outlined"
                          sx={{ minWidth: 36, height: 36, p: 0 }}
                        >
                          📥
                        </Button>
                        <Button
                          variant="outlined"
                          sx={{ minWidth: 36, height: 36, p: 0 }}
                        >
                          📤
                        </Button>
                        <Button
                          variant="outlined"
                          sx={{ minWidth: 36, height: 36, p: 0 }}
                        >
                          💬
                        </Button>
                      </Stack>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>

              {/* Toggle & Selection */}
              <Card variant="outlined">
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ mb: 2.5 }}>
                    <Typography
                      variant="subtitle1"
                      sx={{ fontWeight: 600, lineHeight: 1.2 }}
                    >
                      Toggle & Selection
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Checkboxes, radio buttons, and switch controls
                    </Typography>
                  </Box>
                  <Divider sx={{ my: 1.5, opacity: 0.6 }} />
                  <Stack spacing={2.5}>
                    <Stack direction="row" spacing={4}>
                      <Box sx={{ flex: 1 }}>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ display: 'block', mb: 1, fontWeight: 500 }}
                        >
                          Checkbox
                        </Typography>
                        <FormControlLabel
                          control={<Checkbox defaultChecked size="small" />}
                          label="Checked"
                        />
                        <FormControlLabel
                          control={<Checkbox size="small" />}
                          label="Unchecked"
                          sx={{ display: 'block', mt: 0.5 }}
                        />
                      </Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ display: 'block', mb: 1, fontWeight: 500 }}
                        >
                          Radio Button
                        </Typography>
                        <RadioGroup defaultValue="opt1">
                          <FormControlLabel
                            value="opt1"
                            control={<Radio size="small" />}
                            label="Option 1"
                          />
                          <FormControlLabel
                            value="opt2"
                            control={<Radio size="small" />}
                            label="Option 2"
                            sx={{ mt: 0.5 }}
                          />
                        </RadioGroup>
                      </Box>
                    </Stack>
                    <Stack direction="row" spacing={4}>
                      <Box sx={{ flex: 1 }}>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ display: 'block', mb: 1, fontWeight: 500 }}
                        >
                          Switch
                        </Typography>
                        <FormControlLabel
                          control={<Switch defaultChecked size="small" />}
                          label="On"
                        />
                        <FormControlLabel
                          control={<Switch size="small" />}
                          label="Off"
                          sx={{ display: 'block', mt: 0.5 }}
                        />
                      </Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ display: 'block', mb: 1, fontWeight: 500 }}
                        >
                          Toggle Button
                        </Typography>
                        <ToggleButtonGroup
                          value="left"
                          exclusive
                          size="small"
                          sx={{ width: '100%' }}
                        >
                          <ToggleButton value="left" sx={{ flex: 1, py: 0.5 }}>
                            Left
                          </ToggleButton>
                          <ToggleButton value="right" sx={{ flex: 1, py: 0.5 }}>
                            Right
                          </ToggleButton>
                        </ToggleButtonGroup>
                      </Box>
                    </Stack>
                  </Stack>
                </CardContent>
              </Card>

              {/* Navigation */}
              <Card variant="outlined">
                <CardContent sx={{ p: 2 }}>
                  <Box sx={{ px: 2, pt: 1, mb: 1.5 }}>
                    <Typography
                      variant="subtitle1"
                      sx={{ fontWeight: 600, lineHeight: 1.2 }}
                    >
                      Navigation
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Vertical sidebar navigation list
                    </Typography>
                  </Box>
                  <Divider sx={{ mx: 2, my: 1.5, opacity: 0.6 }} />
                  <List component="nav" disablePadding sx={{ py: 0.5 }}>
                    {[
                      { icon: '🏠', text: 'Home', selected: true },
                      { icon: '📊', text: 'Dashboard' },
                      { icon: '📂', text: 'Documents' },
                      { icon: '📅', text: 'Calendar' },
                      { icon: '⚙️', text: 'Settings' },
                      { icon: '❓', text: 'Help & Support' },
                    ].map((item) => (
                      <ListItemButton
                        key={item.text}
                        selected={item.selected}
                        disableRipple
                        sx={{
                          py: 1,
                          px: 2,
                          gap: 1.5,
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: '1.1rem',
                            display: 'flex',
                            alignItems: 'center',
                          }}
                        >
                          {item.icon}
                        </Typography>
                        <ListItemText
                          primary={
                            <Typography
                              sx={{
                                fontSize: '0.875rem',
                                fontWeight: item.selected ? 500 : 400,
                              }}
                            >
                              {item.text}
                            </Typography>
                          }
                        />
                      </ListItemButton>
                    ))}
                  </List>
                </CardContent>
              </Card>
            </Stack>
          </Grid>

          {/* Center Column */}
          <Grid size={{ xs: 12, md: 4.25 }}>
            <Stack spacing={3}>
              {/* Text & Typography */}
              <Card variant="outlined">
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ mb: 2.5 }}>
                    <Typography
                      variant="subtitle1"
                      sx={{ fontWeight: 600, lineHeight: 1.2 }}
                    >
                      Text & Typography
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Typography system and font alignments
                    </Typography>
                  </Box>
                  <Divider sx={{ my: 1.5, opacity: 0.6 }} />
                  <Stack spacing={1.5}>
                    <Typography
                      variant="h3"
                      sx={{
                        fontWeight: 300,
                        fontFamily:
                          'Segoe UI, -apple-system, Roboto, sans-serif',
                      }}
                    >
                      Display Large
                    </Typography>
                    <Typography
                      variant="h4"
                      sx={{
                        fontWeight: 600,
                        fontFamily:
                          'Segoe UI, -apple-system, Roboto, sans-serif',
                      }}
                    >
                      Heading 1
                    </Typography>
                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: 500,
                        fontFamily:
                          'Segoe UI, -apple-system, Roboto, sans-serif',
                      }}
                    >
                      Heading 2
                    </Typography>
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 500,
                        fontFamily:
                          'Segoe UI, -apple-system, Roboto, sans-serif',
                      }}
                    >
                      Heading 3
                    </Typography>
                    <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                      Subtitle 1
                    </Typography>
                    <Typography
                      variant="subtitle2"
                      sx={{ fontWeight: 500, color: 'text.secondary' }}
                    >
                      Subtitle 2
                    </Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ lineHeight: 1.6 }}
                    >
                      This is body text. Windows 11 uses Segoe UI Variable for a
                      clean, modern, and highly legible reading experience.
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      This is caption text.
                    </Typography>
                    <Box sx={{ mt: 1 }}>
                      <Link
                        href="#"
                        underline="hover"
                        sx={{ fontSize: '0.875rem', fontWeight: 500 }}
                      >
                        Link text →
                      </Link>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>

              {/* Breadcrumbs, Pagination, Tabs */}
              <Card variant="outlined">
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ mb: 2.5 }}>
                    <Typography
                      variant="subtitle1"
                      sx={{ fontWeight: 600, lineHeight: 1.2 }}
                    >
                      Breadcrumbs & Pagination
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Hierarchical links and pagination controls
                    </Typography>
                  </Box>
                  <Divider sx={{ my: 1.5, opacity: 0.6 }} />
                  <Stack spacing={3}>
                    <Breadcrumbs>
                      <Link
                        underline="hover"
                        color="inherit"
                        href="#"
                        sx={{ fontSize: '0.875rem' }}
                      >
                        Home
                      </Link>
                      <Link
                        underline="hover"
                        color="inherit"
                        href="#"
                        sx={{ fontSize: '0.875rem' }}
                      >
                        Library
                      </Link>
                      <Link
                        underline="hover"
                        color="inherit"
                        href="#"
                        sx={{ fontSize: '0.875rem' }}
                      >
                        Documents
                      </Link>
                      <Typography
                        color="text.primary"
                        sx={{ fontSize: '0.875rem', fontWeight: 500 }}
                      >
                        File Name
                      </Typography>
                    </Breadcrumbs>

                    <Stack
                      direction="row"
                      spacing={2}
                      sx={{ alignItems: 'center' }}
                    >
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ fontWeight: 500 }}
                      >
                        Page Selection
                      </Typography>
                      <Pagination count={5} size="small" color="primary" />
                    </Stack>

                    <Box>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ display: 'block', mb: 1.5, fontWeight: 500 }}
                      >
                        Tabs
                      </Typography>
                      <Tabs
                        value={0}
                        sx={{
                          minHeight: 36,
                          '& .MuiTab-root': {
                            py: 1,
                            minHeight: 36,
                            fontSize: '0.875rem',
                            textTransform: 'none',
                          },
                        }}
                      >
                        <Tab label="Overview" />
                        <Tab label="Details" />
                        <Tab label="Settings" />
                        <Tab label="Activity" />
                      </Tabs>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>

              {/* Data Table */}
              <Card variant="outlined">
                <CardContent sx={{ p: 0 }}>
                  <Box sx={{ p: 3, pb: 2 }}>
                    <Typography
                      variant="subtitle1"
                      sx={{ fontWeight: 600, lineHeight: 1.2 }}
                    >
                      Data Table
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Tabular listing and structured items
                    </Typography>
                  </Box>
                  <Divider sx={{ mx: 3, mb: 1, opacity: 0.6 }} />
                  <TableContainer>
                    <Table size="small">
                      <TableBody>
                        <TableRow>
                          <TableCell sx={{ fontWeight: 600, py: 1.5, px: 3 }}>
                            Name
                          </TableCell>
                          <TableCell sx={{ fontWeight: 600, py: 1.5, px: 3 }}>
                            Role
                          </TableCell>
                          <TableCell sx={{ fontWeight: 600, py: 1.5, px: 3 }}>
                            Status
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell sx={{ py: 1.5, px: 3 }}>
                            Jane Cooper
                          </TableCell>
                          <TableCell sx={{ py: 1.5, px: 3 }}>
                            Product Designer
                          </TableCell>
                          <TableCell sx={{ py: 1.5, px: 3 }}>
                            <Chip
                              label="Active"
                              color="success"
                              size="small"
                              variant="outlined"
                              sx={{ borderRadius: 1 }}
                            />
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell sx={{ py: 1.5, px: 3 }}>
                            Cody Fisher
                          </TableCell>
                          <TableCell sx={{ py: 1.5, px: 3 }}>
                            Frontend Developer
                          </TableCell>
                          <TableCell sx={{ py: 1.5, px: 3 }}>
                            <Chip
                              label="Active"
                              color="success"
                              size="small"
                              variant="outlined"
                              sx={{ borderRadius: 1 }}
                            />
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell sx={{ py: 1.5, px: 3 }}>
                            Esther Howard
                          </TableCell>
                          <TableCell sx={{ py: 1.5, px: 3 }}>
                            UX Researcher
                          </TableCell>
                          <TableCell sx={{ py: 1.5, px: 3 }}>
                            <Chip
                              label="Away"
                              color="warning"
                              size="small"
                              variant="outlined"
                              sx={{ borderRadius: 1 }}
                            />
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </TableContainer>
                </CardContent>
              </Card>

              {/* Context Menu */}
              <Card variant="outlined">
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ mb: 2.5 }}>
                    <Typography
                      variant="subtitle1"
                      sx={{ fontWeight: 600, lineHeight: 1.2 }}
                    >
                      Context Menu
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Popovers and right-click style submenus
                    </Typography>
                  </Box>
                  <Divider sx={{ my: 1.5, opacity: 0.6 }} />
                  <Paper
                    variant="outlined"
                    sx={{
                      maxWidth: 220,
                      borderRadius: 1.5,
                      p: 0.5,
                      bgcolor: 'background.paper',
                      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
                    }}
                  >
                    <List disablePadding>
                      <ListItemButton sx={{ py: 0.75, borderRadius: 1 }}>
                        <ListItemText
                          primary={
                            <Typography sx={{ fontSize: '0.875rem' }}>
                              🔍 View
                            </Typography>
                          }
                        />
                      </ListItemButton>
                      <ListItemButton sx={{ py: 0.75, borderRadius: 1 }}>
                        <ListItemText
                          primary={
                            <Typography sx={{ fontSize: '0.875rem' }}>
                              🔀 Sort by
                            </Typography>
                          }
                        />
                      </ListItemButton>
                      <ListItemButton sx={{ py: 0.75, borderRadius: 1 }}>
                        <ListItemText
                          primary={
                            <Typography sx={{ fontSize: '0.875rem' }}>
                              🔄 Refresh
                            </Typography>
                          }
                        />
                      </ListItemButton>
                      <Divider sx={{ my: 0.5 }} />
                      <ListItemButton sx={{ py: 0.75, borderRadius: 1 }}>
                        <ListItemText
                          primary={
                            <Typography sx={{ fontSize: '0.875rem' }}>
                              ✨ New
                            </Typography>
                          }
                        />
                      </ListItemButton>
                      <ListItemButton sx={{ py: 0.75, borderRadius: 1 }}>
                        <ListItemText
                          primary={
                            <Typography sx={{ fontSize: '0.875rem' }}>
                              ⚙️ Properties
                            </Typography>
                          }
                        />
                      </ListItemButton>
                    </List>
                  </Paper>
                </CardContent>
              </Card>
            </Stack>
          </Grid>

          {/* Right Column */}
          <Grid size={{ xs: 12, md: 4.25 }}>
            <Stack spacing={3}>
              {/* Input Fields */}
              <Card variant="outlined">
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ mb: 2.5 }}>
                    <Typography
                      variant="subtitle1"
                      sx={{ fontWeight: 600, lineHeight: 1.2 }}
                    >
                      Input Fields
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Text entries, password states, and descriptions
                    </Typography>
                  </Box>
                  <Divider sx={{ my: 1.5, opacity: 0.6 }} />
                  <Stack spacing={2.5}>
                    <TextField
                      label="Text Input"
                      placeholder="Enter text here"
                      size="small"
                      fullWidth
                    />
                    <TextField
                      label="Password"
                      type="password"
                      defaultValue="password123"
                      size="small"
                      fullWidth
                    />
                    <TextField
                      label="Search"
                      placeholder="Search something"
                      size="small"
                      fullWidth
                    />
                    <TextField
                      label="Disabled Input"
                      disabled
                      defaultValue="Disabled text"
                      size="small"
                      fullWidth
                    />
                    <TextField
                      label="Text Area"
                      multiline
                      rows={2.5}
                      placeholder="Enter text here..."
                      size="small"
                      fullWidth
                    />
                  </Stack>
                </CardContent>
              </Card>

              {/* Alerts */}
              <Card variant="outlined">
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ mb: 2.5 }}>
                    <Typography
                      variant="subtitle1"
                      sx={{ fontWeight: 600, lineHeight: 1.2 }}
                    >
                      Alerts
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Translucent system alerts and notifications
                    </Typography>
                  </Box>
                  <Divider sx={{ my: 1.5, opacity: 0.6 }} />
                  <Stack spacing={2}>
                    <Alert severity="info" variant="outlined">
                      Information: This is an informational alert.
                    </Alert>
                    <Alert severity="success" variant="outlined">
                      Success: Your changes were saved successfully.
                    </Alert>
                    <Alert severity="warning" variant="outlined">
                      Warning: Please review the information.
                    </Alert>
                    <Alert severity="error" variant="outlined">
                      Error: Something went wrong.
                    </Alert>
                  </Stack>
                </CardContent>
              </Card>

              {/* Progress */}
              <Card variant="outlined">
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ mb: 2.5 }}>
                    <Typography
                      variant="subtitle1"
                      sx={{ fontWeight: 600, lineHeight: 1.2 }}
                    >
                      Progress
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Linear and circular status indicators
                    </Typography>
                  </Box>
                  <Divider sx={{ my: 1.5, opacity: 0.6 }} />
                  <Stack spacing={3}>
                    <Box>
                      <Stack
                        direction="row"
                        sx={{ mb: 1, justifyContent: 'space-between' }}
                      >
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ fontWeight: 500 }}
                        >
                          Linear Progress
                        </Typography>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ ml: 'auto', fontWeight: 500 }}
                        >
                          65%
                        </Typography>
                      </Stack>
                      <LinearProgress
                        variant="determinate"
                        value={65}
                        sx={{ height: 4, borderRadius: 2 }}
                      />
                    </Box>
                    <Stack
                      direction="row"
                      spacing={4}
                      sx={{ alignItems: 'center' }}
                    >
                      <Box>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ display: 'block', mb: 1, fontWeight: 500 }}
                        >
                          Circular Progress
                        </Typography>
                        <CircularProgress
                          variant="determinate"
                          value={65}
                          size={36}
                          thickness={4.5}
                        />
                      </Box>
                      <Box sx={{ flexGrow: 1 }}>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ display: 'block', mb: 1, fontWeight: 500 }}
                        >
                          Indeterminate Status
                        </Typography>
                        <LinearProgress sx={{ height: 3, borderRadius: 1.5 }} />
                      </Box>
                    </Stack>
                  </Stack>
                </CardContent>
              </Card>

              {/* Cards Section */}
              <Card variant="outlined">
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ mb: 2.5 }}>
                    <Typography
                      variant="subtitle1"
                      sx={{ fontWeight: 600, lineHeight: 1.2 }}
                    >
                      Card Components
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Nested content block wrappers
                    </Typography>
                  </Box>
                  <Divider sx={{ my: 1.5, opacity: 0.6 }} />
                  <Stack direction="row" spacing={2}>
                    <Paper
                      variant="outlined"
                      sx={{
                        p: 2,
                        flex: 1,
                        borderRadius: 1.5,
                        boxShadow: 'none',
                      }}
                    >
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        Card Title
                      </Typography>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ display: 'block', my: 1, lineHeight: 1.4 }}
                      >
                        Supporting text description for layout details.
                      </Typography>
                      <Link
                        href="#"
                        underline="hover"
                        sx={{ fontSize: '0.8125rem', fontWeight: 500 }}
                      >
                        Learn more →
                      </Link>
                    </Paper>
                    <Paper
                      variant="outlined"
                      sx={{
                        p: 2,
                        flex: 1,
                        borderRadius: 1.5,
                        boxShadow: 'none',
                      }}
                    >
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        Card Title
                      </Typography>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ display: 'block', my: 1, lineHeight: 1.4 }}
                      >
                        Supporting text description for layout details.
                      </Typography>
                      <Link
                        href="#"
                        underline="hover"
                        sx={{ fontSize: '0.8125rem', fontWeight: 500 }}
                      >
                        Learn more →
                      </Link>
                    </Paper>
                  </Stack>
                </CardContent>
              </Card>

              {/* Dialog / Modal */}
              <Card variant="outlined">
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ mb: 2.5 }}>
                    <Typography
                      variant="subtitle1"
                      sx={{ fontWeight: 600, lineHeight: 1.2 }}
                    >
                      Dialog / Modal
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Fluent layout dialog overlays
                    </Typography>
                  </Box>
                  <Divider sx={{ my: 1.5, opacity: 0.6 }} />
                  <Paper
                    variant="outlined"
                    sx={{
                      borderRadius: 2,
                      p: 2.5,
                      bgcolor: isDark ? 'rgba(45, 45, 45, 0.4)' : '#ffffff',
                      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
                    }}
                  >
                    <Typography
                      variant="subtitle1"
                      sx={{ fontWeight: 600, mb: 1 }}
                    >
                      Confirm Action
                    </Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mb: 3, lineHeight: 1.5 }}
                    >
                      This is a Windows 11 Fluent style message box dialog. To
                      verify your intent, please select OK to proceed.
                    </Typography>
                    <Stack
                      direction="row"
                      spacing={1.5}
                      sx={{ justifyContent: 'flex-end' }}
                    >
                      <Button
                        size="small"
                        variant="outlined"
                        color="secondary"
                        sx={{ px: 2 }}
                      >
                        Cancel
                      </Button>
                      <Button
                        size="small"
                        variant="contained"
                        color="primary"
                        sx={{ px: 2.5 }}
                      >
                        OK
                      </Button>
                    </Stack>
                  </Paper>
                </CardContent>
              </Card>
            </Stack>
          </Grid>
        </Grid>
      </Box>
    );
  },
};

export const IconShowcase: Story = {
  render: () => {
    const icons = [
      { name: 'EboltIcon', component: EboltIcon },
      { name: 'SignInIcon', component: SignInIcon },
      { name: 'EmailIcon', component: EmailIcon },
      { name: 'LockIcon', component: LockIcon },
      { name: 'EyeIcon', component: EyeIcon },
      { name: 'EyeOffIcon', component: EyeOffIcon },
    ];

    return (
      <Box sx={{ p: 4, maxWidth: 800, mx: 'auto' }}>
        <Typography
          variant="h3"
          component="h1"
          gutterBottom
          sx={{ fontWeight: 'bold' }}
        >
          Icon Showcase
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" gutterBottom>
          A catalog of custom React SVG components rendered with active theme
          colors.
        </Typography>

        <Divider sx={{ my: 3 }} />

        <Grid container spacing={3}>
          {icons.map(({ name, component: Icon }) => (
            <Grid size={{ xs: 6, sm: 4, md: 3 }} key={name}>
              <Card
                variant="outlined"
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  p: 3,
                  borderRadius: 2,
                  textAlign: 'center',
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    bgcolor: (theme) => alpha(theme.palette.primary.main, 0.1),
                    color: 'primary.main',
                    mb: 2,
                  }}
                >
                  <Icon width={24} height={24} />
                </Box>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {name}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    );
  },
};
