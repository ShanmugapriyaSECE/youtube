import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Watch from './pages/Watch';
import Feed from './pages/Feed';

// A wrapper to handle sidebar toggling based on route if we want
const Layout = ({ children }) => {
  const location = useLocation();
  const isWatchPage = location.pathname.includes('/watch');
  
  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        {!isWatchPage && <Sidebar />}
        <div className="flex-1 overflow-y-auto w-full">
          {children}
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/watch/:id" element={<Watch />} />
          <Route path="/shorts" element={<Feed />} />
          <Route path="/subscriptions" element={<Feed />} />
          <Route path="/history" element={<Feed />} />
          <Route path="/your-videos" element={<Feed />} />
          <Route path="/watch-later" element={<Feed />} />
          <Route path="/liked-videos" element={<Feed />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
