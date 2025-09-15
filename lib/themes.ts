// theme.ts
import { MD3LightTheme as DefaultTheme } from 'react-native-paper';

const theme: any = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#FF6F3C',           // Vibrant orange
    onPrimary: '#ffffff',
    secondary: '#FFC107',         // Warm yellow
    onSecondary: '#000000',
    background: '#FFFDF9',        // Creamy light background
    surface: '#ffffff',           // Card/tiles background
    onSurface: '#000000',         // Text/icons on surface
    outline: '#FF6F3C',           // Outline for inputs/buttons
    surfaceVariant: '#FFF3E0',    // Slight beige for variants
    onSurfaceVariant: '#4B4B4B',  // Softer dark gray text
    error: '#E53935',             // Red for errors
    onError: '#ffffff',
    notification: '#FF6F3C',      // Badge color (like the 39 notifications)
  },
  roundness: 12, // Rounded corners (matches the card style in screenshots)
};

export default theme;
