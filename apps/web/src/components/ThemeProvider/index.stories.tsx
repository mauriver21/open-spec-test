import type { Meta, StoryObj } from '@storybook/react';
import { ThemeProvider } from './index';
import { useTheme } from '@mui/material/styles';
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

export const ThemeShowcase: Story = {
  render: () => {
    return (
      <Box sx={{ p: 4, maxWidth: 800, mx: 'auto' }}>
        <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
          Theme Showcase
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
              Body 1: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum id lorem id ligula vulputate sodales.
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
          <Stack direction="row" spacing={2} useFlexGap sx={{ gap: 2, flexWrap: 'wrap' }}>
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
            <TextField label="Standard Input" variant="outlined" defaultValue="Hello World" fullWidth />
            <FormControl fullWidth>
              <InputLabel id="showcase-select-label">Select Option</InputLabel>
              <Select labelId="showcase-select-label" value={10} label="Select Option">
                <MenuItem value={10}>Ten</MenuItem>
                <MenuItem value={20}>Twenty</MenuItem>
                <MenuItem value={30}>Thirty</MenuItem>
              </Select>
            </FormControl>
            <FormControlLabel control={<Checkbox defaultChecked color="primary" />} label="Remember me" />
          </Stack>
        </Box>

        {/* 5. Alerts Section */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold' }}>
            5. Alerts & Feedback
          </Typography>
          <Stack spacing={2}>
            <Alert severity="success">This is a success alert — check it out!</Alert>
            <Alert severity="info">This is an info alert — check it out!</Alert>
            <Alert severity="warning">This is a warning alert — check it out!</Alert>
            <Alert severity="error">This is an error alert — check it out!</Alert>
          </Stack>
        </Box>
      </Box>
    );
  },
};

export const Win11Showcase: Story = {
  render: () => {
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';

    return (
      <Box sx={{ p: 4, bgcolor: 'background.default', minHeight: '100vh' }}>
        {/* Header section with Windows 11 logo */}
        <Stack direction="row" spacing={2} sx={{ mb: 4, alignItems: 'center' }}>
          {/* Windows 11 Logo (4 squares) */}
          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2px', width: 36, height: 36 }}>
            <Box sx={{ bgcolor: '#0078d4' }} />
            <Box sx={{ bgcolor: '#0078d4' }} />
            <Box sx={{ bgcolor: '#0078d4' }} />
            <Box sx={{ bgcolor: '#0078d4' }} />
          </Box>
          <Stack spacing={0.5}>
            <Typography variant="h4" sx={{ fontWeight: 700, fontFamily: 'Segoe UI, sans-serif' }}>
              Windows 11 UI Theme ({isDark ? 'Dark' : 'Light'})
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Comprehensive UI Component Showcase
            </Typography>
          </Stack>
        </Stack>

        <Grid container spacing={3}>
          {/* Left Column */}
          <Grid size={{ xs: 12, md: 3.5 }}>
            <Stack spacing={3}>
              {/* Buttons Section */}
              <Card variant="outlined" sx={{ borderRadius: 2 }}>
                <CardContent>
                  <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 2, fontWeight: 'bold' }}>
                    Buttons
                  </Typography>
                  <Stack spacing={2}>
                    <Box>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>Filled</Typography>
                      <Stack direction="row" spacing={1} sx={{ gap: 1, flexWrap: 'wrap' }}>
                        <Button variant="contained" color="primary" size="small">Primary</Button>
                        <Button variant="contained" color="secondary" size="small">Secondary</Button>
                        <Button variant="contained" color="success" size="small">Success</Button>
                        <Button variant="contained" color="error" size="small">Danger</Button>
                      </Stack>
                    </Box>
                    <Box>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>Outline</Typography>
                      <Stack direction="row" spacing={1} sx={{ gap: 1, flexWrap: 'wrap' }}>
                        <Button variant="outlined" color="primary" size="small">Primary</Button>
                        <Button variant="outlined" color="secondary" size="small">Secondary</Button>
                        <Button variant="outlined" color="success" size="small">Success</Button>
                        <Button variant="outlined" color="error" size="small">Danger</Button>
                      </Stack>
                    </Box>
                    <Box>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>Text</Typography>
                      <Stack direction="row" spacing={1} sx={{ gap: 1, flexWrap: 'wrap' }}>
                        <Button variant="text" color="primary" size="small">Primary</Button>
                        <Button variant="text" color="secondary" size="small">Secondary</Button>
                        <Button variant="text" color="success" size="small">Success</Button>
                        <Button variant="text" color="error" size="small">Danger</Button>
                      </Stack>
                    </Box>
                    <Box>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>Icon Buttons</Typography>
                      <Stack direction="row" spacing={1}>
                        <Button variant="outlined" sx={{ minWidth: 40, p: 1 }}>❤️</Button>
                        <Button variant="outlined" sx={{ minWidth: 40, p: 1 }}>✏️</Button>
                        <Button variant="outlined" sx={{ minWidth: 40, p: 1 }}>🗑️</Button>
                        <Button variant="outlined" sx={{ minWidth: 40, p: 1 }}>📥</Button>
                        <Button variant="outlined" sx={{ minWidth: 40, p: 1 }}>📤</Button>
                        <Button variant="outlined" sx={{ minWidth: 40, p: 1 }}>💬</Button>
                      </Stack>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>

              {/* Toggle & Selection */}
              <Card variant="outlined" sx={{ borderRadius: 2 }}>
                <CardContent>
                  <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 2, fontWeight: 'bold' }}>
                    Toggle & Selection
                  </Typography>
                  <Stack spacing={2}>
                    <Stack direction="row" spacing={4}>
                      <Box>
                        <Typography variant="caption" color="text.secondary">Checkbox</Typography>
                        <FormControlLabel control={<Checkbox defaultChecked size="small" />} label="Checked" />
                        <FormControlLabel control={<Checkbox size="small" />} label="Unchecked" sx={{ display: 'block', mt: 0.5 }} />
                      </Box>
                      <Box>
                        <Typography variant="caption" color="text.secondary">Radio Button</Typography>
                        <RadioGroup defaultValue="opt1">
                          <FormControlLabel value="opt1" control={<Radio size="small" />} label="Option 1" />
                          <FormControlLabel value="opt2" control={<Radio size="small" />} label="Option 2" />
                        </RadioGroup>
                      </Box>
                    </Stack>
                    <Stack direction="row" spacing={4}>
                      <Box>
                        <Typography variant="caption" color="text.secondary">Switch</Typography>
                        <FormControlLabel control={<Switch defaultChecked size="small" />} label="On" />
                        <FormControlLabel control={<Switch size="small" />} label="Off" sx={{ display: 'block', mt: 0.5 }} />
                      </Box>
                      <Box>
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>Toggle Button</Typography>
                        <ToggleButtonGroup value="left" exclusive size="small">
                          <ToggleButton value="left" sx={{ px: 2 }}>Left</ToggleButton>
                          <ToggleButton value="right" sx={{ px: 2 }}>Right</ToggleButton>
                        </ToggleButtonGroup>
                      </Box>
                    </Stack>
                  </Stack>
                </CardContent>
              </Card>

              {/* Navigation */}
              <Card variant="outlined" sx={{ borderRadius: 2 }}>
                <CardContent sx={{ p: 1 }}>
                  <Typography variant="subtitle2" color="text.secondary" sx={{ p: 2, pb: 1, fontWeight: 'bold' }}>
                    Navigation
                  </Typography>
                  <List component="nav" disablePadding>
                    <ListItemButton selected sx={{ borderRadius: 1, mx: 1, my: 0.5 }}>
                      <ListItemText primary="🏠 Home" />
                    </ListItemButton>
                    <ListItemButton sx={{ borderRadius: 1, mx: 1, my: 0.5 }}>
                      <ListItemText primary="📊 Dashboard" />
                    </ListItemButton>
                    <ListItemButton sx={{ borderRadius: 1, mx: 1, my: 0.5 }}>
                      <ListItemText primary="📂 Documents" />
                    </ListItemButton>
                    <ListItemButton sx={{ borderRadius: 1, mx: 1, my: 0.5 }}>
                      <ListItemText primary="📅 Calendar" />
                    </ListItemButton>
                    <ListItemButton sx={{ borderRadius: 1, mx: 1, my: 0.5 }}>
                      <ListItemText primary="⚙️ Settings" />
                    </ListItemButton>
                    <ListItemButton sx={{ borderRadius: 1, mx: 1, my: 0.5 }}>
                      <ListItemText primary="❓ Help & Support" />
                    </ListItemButton>
                  </List>
                </CardContent>
              </Card>
            </Stack>
          </Grid>

          {/* Center Column */}
          <Grid size={{ xs: 12, md: 4.25 }}>
            <Stack spacing={3}>
              {/* Text & Typography */}
              <Card variant="outlined" sx={{ borderRadius: 2 }}>
                <CardContent>
                  <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 2, fontWeight: 'bold' }}>
                    Text & Typography
                  </Typography>
                  <Stack spacing={1.5}>
                    <Typography variant="h3" sx={{ fontWeight: 300 }}>Display Large</Typography>
                    <Typography variant="h4" sx={{ fontWeight: 600 }}>Heading 1</Typography>
                    <Typography variant="h5" sx={{ fontWeight: 500 }}>Heading 2</Typography>
                    <Typography variant="h6" sx={{ fontWeight: 500 }}>Heading 3</Typography>
                    <Typography variant="subtitle1">Subtitle 1</Typography>
                    <Typography variant="subtitle2">Subtitle 2</Typography>
                    <Typography variant="body2" color="text.secondary">
                      This is body text. Windows 11 uses Segoe UI Variable for a clean and modern reading experience.
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      This is caption text.
                    </Typography>
                    <Link href="#" underline="hover" sx={{ fontSize: '0.875rem' }}>Link text</Link>
                  </Stack>
                </CardContent>
              </Card>

              {/* Breadcrumbs, Pagination, Tabs */}
              <Card variant="outlined" sx={{ borderRadius: 2 }}>
                <CardContent>
                  <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 2, fontWeight: 'bold' }}>
                    Breadcrumbs & Pagination
                  </Typography>
                  <Stack spacing={3}>
                    <Breadcrumbs>
                      <Link underline="hover" color="inherit" href="#">Home</Link>
                      <Link underline="hover" color="inherit" href="#">Library</Link>
                      <Link underline="hover" color="inherit" href="#">Documents</Link>
                      <Typography color="text.primary">File Name</Typography>
                    </Breadcrumbs>

                    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                      <Typography variant="caption" color="text.secondary">Pagination</Typography>
                      <Pagination count={5} size="small" color="primary" />
                    </Stack>

                    <Box>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>Tabs</Typography>
                      <Tabs value={0}>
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
              <Card variant="outlined" sx={{ borderRadius: 2 }}>
                <CardContent sx={{ p: 0 }}>
                  <Typography variant="subtitle2" color="text.secondary" sx={{ p: 2, pb: 1, fontWeight: 'bold' }}>
                    Data Table
                  </Typography>
                  <TableContainer>
                    <Table size="small">
                      <TableBody>
                        <TableRow>
                          <TableCell sx={{ fontWeight: 'bold' }}>Name</TableCell>
                          <TableCell sx={{ fontWeight: 'bold' }}>Role</TableCell>
                          <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>Jane Cooper</TableCell>
                          <TableCell>Product Designer</TableCell>
                          <TableCell><Chip label="Active" color="success" size="small" variant="outlined" /></TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>Cody Fisher</TableCell>
                          <TableCell>Frontend Developer</TableCell>
                          <TableCell><Chip label="Active" color="success" size="small" variant="outlined" /></TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>Esther Howard</TableCell>
                          <TableCell>UX Researcher</TableCell>
                          <TableCell><Chip label="Away" color="warning" size="small" variant="outlined" /></TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </TableContainer>
                </CardContent>
              </Card>

              {/* Context Menu */}
              <Card variant="outlined" sx={{ borderRadius: 2 }}>
                <CardContent sx={{ p: 1 }}>
                  <Typography variant="subtitle2" color="text.secondary" sx={{ px: 2, py: 1, fontWeight: 'bold' }}>
                    Context Menu
                  </Typography>
                  <Paper variant="outlined" sx={{ maxWidth: 200, borderRadius: 1.5, p: 0.5, bgcolor: 'background.paper' }}>
                    <List disablePadding>
                      <ListItemButton sx={{ py: 0.5, borderRadius: 1 }}><ListItemText primary="🔍 View" /></ListItemButton>
                      <ListItemButton sx={{ py: 0.5, borderRadius: 1 }}><ListItemText primary="🔀 Sort by" /></ListItemButton>
                      <ListItemButton sx={{ py: 0.5, borderRadius: 1 }}><ListItemText primary="🔄 Refresh" /></ListItemButton>
                      <Divider sx={{ my: 0.5 }} />
                      <ListItemButton sx={{ py: 0.5, borderRadius: 1 }}><ListItemText primary="✨ New" /></ListItemButton>
                      <ListItemButton sx={{ py: 0.5, borderRadius: 1 }}><ListItemText primary="⚙️ Properties" /></ListItemButton>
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
              <Card variant="outlined" sx={{ borderRadius: 2 }}>
                <CardContent>
                  <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 2, fontWeight: 'bold' }}>
                    Input Fields
                  </Typography>
                  <Stack spacing={2}>
                    <TextField label="Text Input" placeholder="Enter text here" size="small" fullWidth />
                    <TextField label="Password" type="password" defaultValue="password123" size="small" fullWidth />
                    <TextField label="Search" placeholder="Search something" size="small" fullWidth />
                    <TextField label="Disabled Input" disabled defaultValue="Disabled text" size="small" fullWidth />
                    <TextField label="Text Area" multiline rows={2} placeholder="Enter text here..." size="small" fullWidth />
                  </Stack>
                </CardContent>
              </Card>

              {/* Alerts */}
              <Card variant="outlined" sx={{ borderRadius: 2 }}>
                <CardContent>
                  <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 2, fontWeight: 'bold' }}>
                    Alerts
                  </Typography>
                  <Stack spacing={1.5}>
                    <Alert severity="info" variant="outlined">Information: This is an informational alert.</Alert>
                    <Alert severity="success" variant="outlined">Success: Your changes were saved successfully.</Alert>
                    <Alert severity="warning" variant="outlined">Warning: Please review the information.</Alert>
                    <Alert severity="error" variant="outlined">Error: Something went wrong.</Alert>
                  </Stack>
                </CardContent>
              </Card>

              {/* Progress */}
              <Card variant="outlined" sx={{ borderRadius: 2 }}>
                <CardContent>
                  <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 2, fontWeight: 'bold' }}>
                    Progress
                  </Typography>
                  <Stack spacing={2}>
                    <Box>
                      <Typography variant="caption" color="text.secondary">Linear Progress (65%)</Typography>
                      <LinearProgress variant="determinate" value={65} sx={{ height: 6, borderRadius: 3, mt: 0.5 }} />
                    </Box>
                    <Stack direction="row" spacing={4} sx={{ alignItems: 'center' }}>
                      <Box>
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5 }}>Circular Progress</Typography>
                        <CircularProgress variant="determinate" value={65} size={40} />
                      </Box>
                      <Box sx={{ flexGrow: 1 }}>
                        <Typography variant="caption" color="text.secondary">Indeterminate Progress</Typography>
                        <LinearProgress sx={{ height: 4, borderRadius: 2, mt: 0.5 }} />
                      </Box>
                    </Stack>
                  </Stack>
                </CardContent>
              </Card>

              {/* Cards Section */}
              <Card variant="outlined" sx={{ borderRadius: 2 }}>
                <CardContent>
                  <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 2, fontWeight: 'bold' }}>
                    Cards
                  </Typography>
                  <Stack direction="row" spacing={2}>
                    <Paper variant="outlined" sx={{ p: 1.5, flex: 1, borderRadius: 1.5 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>Card Title</Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', my: 1 }}>Supporting text description.</Typography>
                      <Link href="#" underline="hover" sx={{ fontSize: '0.875rem' }}>Learn more</Link>
                    </Paper>
                    <Paper variant="outlined" sx={{ p: 1.5, flex: 1, borderRadius: 1.5 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>Card Title</Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', my: 1 }}>Supporting text description.</Typography>
                      <Link href="#" underline="hover" sx={{ fontSize: '0.875rem' }}>Learn more</Link>
                    </Paper>
                  </Stack>
                </CardContent>
              </Card>

              {/* Dialog / Modal */}
              <Card variant="outlined" sx={{ borderRadius: 2 }}>
                <CardContent>
                  <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 2, fontWeight: 'bold' }}>
                    Dialog / Modal
                  </Typography>
                  <Paper variant="outlined" sx={{ borderRadius: 2, p: 2 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>Modal Title</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      This is a modal dialog. You can use it to focus user attention on important information.
                    </Typography>
                    <Stack direction="row" spacing={1} sx={{ justifyContent: 'flex-end' }}>
                      <Button size="small" variant="outlined">Cancel</Button>
                      <Button size="small" variant="contained">OK</Button>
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
