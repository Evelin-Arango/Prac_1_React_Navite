export function useThemeColor(
  props: { light?: string; dark?: string } = {},
  defaultColor?: string
) {
  // Simple implementation that prefers light mode by default.
  // Caller can pass both light and dark values.
  const isDark = false;
  if (isDark) return props.dark ?? defaultColor ?? 'black';
  return props.light ?? defaultColor ?? 'black';
}
