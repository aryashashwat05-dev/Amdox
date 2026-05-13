// Simple utility function for combining Tailwind classes
export function cn(...inputs: string[]) {
  return inputs.filter(Boolean).join(' ');
}
