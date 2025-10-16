import { useEffect } from 'react';
import DashboardContainer from './components/DashboardContainer.tsx';
import './App.css';

/**
 * Main App Component
 * MVVM Pattern: Connects view models with UI
 */

function App() {

  useEffect(() => {
    // Initialize app
    console.log('📊 Analytics Dashboard Initialized');
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>📊 Full-Stack Analytics Dashboard</h1>
        <p>Real-time insights and interactive visualization</p>
      </header>
      
      <main className="App-main">
        <DashboardContainer />
      </main>
      
      <footer className="App-footer">
        <p>Built with React + Node.js + Python | Design Patterns: MVVM, Observer, Strategy, Factory</p>
      </footer>
    </div>
  );
}

export default App;