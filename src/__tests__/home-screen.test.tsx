import { render, screen } from '@testing-library/react-native';

import '@/i18n';
import HomeScreen from '@/app/(tabs)/index';

describe('HomeScreen', () => {
  it('renders the translated title and welcome message', async () => {
    await render(<HomeScreen />);

    expect(screen.getByText('Home')).toBeOnTheScreen();
    expect(screen.getByText('Welcome to Expo Template')).toBeOnTheScreen();
  });
});
