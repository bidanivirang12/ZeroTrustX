import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Home from './pages/Home';
import Demo from './pages/Demo';
import Dashboard from './components/Dashboard';
import FraudInspector from './components/FraudInspector';
import TrustScoreWidget from './components/TrustScoreWidget';
import AgentMonitor from './components/AgentMonitor';

const App: React.FC = () => {
  return (
    <Router>
      <div style={appContainer}>
        <header style={navbar}>
          <div style={logo}>ZeroTrustX</div>
          <nav style={navLinks}>
            <a href="/" style={navLink}>Home</a>
            <a href="/dashboard" style={navLink}>Dashboard</a>
            <a href="/demo" style={navLink}>Demo</a>
          </nav>
        </header>

        <Switch>
          <Route path="/" exact component={Home} />
          <Route path="/demo" component={Demo} />
          <Route path="/dashboard" component={Dashboard} />
        </Switch>

        <footer style={footer}>
          <p>© {new Date().getFullYear()} ZeroTrustX - FinTech Security Suite</p>
        </footer>
      </div>
    </Router>
  );
};

const appContainer: React.CSSProperties = { minHeight: '100vh', display: 'flex', flexDirection: 'column' };
const navbar: React.CSSProperties = { background: 'linear-gradient(90deg, #0b173b, #112a65)', padding: '16px 48px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: '#fff', position: 'sticky', top: 0, zIndex: 1000 };
const logo: React.CSSProperties = { fontSize: '1.6rem', fontWeight: 'bold', letterSpacing: '0.09em' };
const navLinks: React.CSSProperties = { display: 'flex', gap: '20px' };
const navLink: React.CSSProperties = { color: '#fff', textDecoration: 'none', fontWeight: 600 };
const footer: React.CSSProperties = { marginTop: 'auto', padding: '16px', textAlign: 'center', backgroundColor: '#0b173b', color: '#b8c6ff' };

export default App;