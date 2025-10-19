import { useColorScheme as rnUseColorScheme } from 'react-native';

export function useColorScheme(): 'light' | 'dark' {
  const scheme = rnUseColorScheme();
  return scheme === 'dark' ? 'dark' : 'light';
}
