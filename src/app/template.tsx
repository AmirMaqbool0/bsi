/**
 * Route content is intentionally not wrapped in a browser view transition.
 * Those snapshot transitions can briefly capture the fixed navbar during navigation,
 * making it appear to disappear and reappear.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return children;
}
