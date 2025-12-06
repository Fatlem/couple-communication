import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Header from './components/Header';
import Footer from './components/Footer';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import ChatRoom from './pages/ChatRoom';
import SharedNotes from './pages/SharedNotes';
import RelationshipTips from './pages/RelationshipTips';
import AboutUs from './pages/AboutUs';
import { PAGES } from './utils/constants';
import { storage } from './utils/storage';

function App() {
  const [currentPage, setCurrentPage] = useState(PAGES.LOGIN);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState('');

  useEffect(() => {
    const auth = storage.getAuth();
    if (auth.isAuthenticated && auth.currentUser) {
      setIsAuthenticated(true);
      setCurrentUser(auth.currentUser);
      setCurrentPage(PAGES.HOME);
    }
  }, []);

  const handleLogin = (username) => {
    setIsAuthenticated(true);
    setCurrentUser(username);
    storage.setAuth(true, username);
    setCurrentPage(PAGES.HOME);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser('');
    storage.clearAuth();
    setCurrentPage(PAGES.LOGIN);
  };

  return (
    <Layout>
      {isAuthenticated && (
        <Header 
          currentPage={currentPage} 
          setCurrentPage={setCurrentPage} 
          onLogout={handleLogout}
          currentUser={currentUser}
        />
      )}
      
      <main className="container mx-auto px-4 py-8">
        {!isAuthenticated && <LoginPage onLogin={handleLogin} />}
        {isAuthenticated && currentPage === PAGES.HOME && <HomePage setCurrentPage={setCurrentPage} />}
        {isAuthenticated && currentPage === PAGES.CHAT && <ChatRoom currentUser={currentUser} />}
        {isAuthenticated && currentPage === PAGES.NOTES && <SharedNotes currentUser={currentUser} />}
        {isAuthenticated && currentPage === PAGES.TIPS && <RelationshipTips />}
        {isAuthenticated && currentPage === PAGES.ABOUT && <AboutUs />}
      </main>
      
      {isAuthenticated && <Footer />}
    </Layout>
  );
}

export default App;