export default function PageContent({ children }) {
  return (
    <main style={{ flex: 1, width: '100%', display: 'block' }}>
      {children}
    </main>
  );
}
