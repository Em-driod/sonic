import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import Releases from './pages/Releases';
import Pricing from './pages/Pricing';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/dashboard" element={
          <Layout>
            <Dashboard />
          </Layout>
        } />
        <Route path="/releases" element={
          <Layout>
            <Releases />
          </Layout>
        } />
        {/* Add more routes as we create them */}
        <Route path="/analytics" element={
          <Layout>
            <div className="p-6">
              <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
              <p className="text-gray-600">Analytics page coming soon...</p>
            </div>
          </Layout>
        } />
        <Route path="/revenue" element={
          <Layout>
            <div className="p-6">
              <h1 className="text-2xl font-bold text-gray-900">Revenue</h1>
              <p className="text-gray-600">Revenue page coming soon...</p>
            </div>
          </Layout>
        } />
        <Route path="/settings" element={
          <Layout>
            <div className="p-6">
              <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
              <p className="text-gray-600">Settings page coming soon...</p>
            </div>
          </Layout>
        } />
      </Routes>
    </Router>
  );
}

export default App;
