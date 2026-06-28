import type { Meta, StoryObj } from '@storybook/react';
import { ThemeProvider } from './index';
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
