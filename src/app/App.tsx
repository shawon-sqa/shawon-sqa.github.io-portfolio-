import '../styles/legacy.css';

export function App() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        textAlign: 'center',
        gap: '12px',
      }}
    >
      <span className="tag">REACT + VITE + TYPESCRIPT READY</span>
      <h1>Md Shawon Ahmed — Migration Workspace</h1>
      <p style={{ color: '#94A3B8', maxWidth: '600px', lineHeight: 1.7 }}>
        React + Vite + TypeScript setup is initialized on branch{' '}
        <code>refactor/react-migration</code>. All 9 original HTML pages,
        styles, scripts, and assets remain intact for gradual migration.
      </p>
    </main>
  );
}

export default App;
