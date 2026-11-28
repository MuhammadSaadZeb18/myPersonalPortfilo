// A separate root layout keeps portfolio styles and navigation out of Studio.
export default function StudioLayout({ children }) {
  return <html lang="en"><body style={{ margin: 0 }}>{children}</body></html>;
}
