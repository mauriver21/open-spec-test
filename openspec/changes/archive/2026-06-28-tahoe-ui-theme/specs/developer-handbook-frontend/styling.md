## 5. Advanced Theme Customization (MUI Component Overrides)

To create glassmorphic and high-fidelity macOS Tahoe styling overrides, use the custom `backdropFilter` properties and custom transition values:

```typescript
MuiCard: {
  styleOverrides: {
    root: {
      borderRadius: 12,
      backdropFilter: 'blur(20px)',
      backgroundColor: 'rgba(255, 255, 255, 0.4)', // Translucent fill
      transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)', // Smooth transitions
    },
  },
}
```
This ensures consistent glassmorphism effects across cards and overlay containers.
