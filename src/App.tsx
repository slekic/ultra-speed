import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import IncomingDocuments from './pages/IncomingDocuments';
import Materials from './pages/Materials';
import Products from './pages/Products';
import OutgoingDocuments from './pages/OutgoingDocuments';
import Archive from './pages/Archive';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard/*" element={
          <Layout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/incoming" element={<IncomingDocuments />} />
              <Route path="/materials" element={<Materials />} />
              <Route path="/products" element={<Products />} />
              <Route path="/outgoing" element={<OutgoingDocuments />} />
              <Route path="/archive" element={<Archive />} />
            </Routes>
          </Layout>
        } />
      </Routes>
    </Router>
  );
}

export default App;