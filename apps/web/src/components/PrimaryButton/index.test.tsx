import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { PrimaryButton } from './index';

describe('PrimaryButton', () => {
  it('renders with the correct label', () => {
    render(<PrimaryButton label="Submit" />);
    expect(screen.getByRole('button', { name: 'Submit' })).toBeInTheDocument();
  });

  it('calls onClick handler when clicked', async () => {
    const handleClick = vi.fn();
    render(<PrimaryButton label="Click" onClick={handleClick} />);
    const button = screen.getByRole('button', { name: 'Click' });
    await userEvent.click(button);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
