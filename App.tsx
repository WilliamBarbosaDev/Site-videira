import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Leadership from './pages/Leadership';
import Ministries from './pages/Ministries';
import Cells from './pages/Cells';
import Messages from './pages/Messages';
import Agenda from './pages/Agenda';
import Donations from './pages/Donations';
import Contact from './pages/Contact';
import TalkToSomeone from './pages/TalkToSomeone';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/quem-somos" element={<About />} />
          <Route path="/lideranca" element={<Leadership />} />
          <Route path="/ministerios" element={<Ministries />} />
          <Route path="/ministerios/:id" element={<Ministries />} />
          <Route path="/celulas" element={<Cells />} />
          <Route path="/mensagens" element={<Messages />} />
          <Route path="/agenda" element={<Agenda />} />
          <Route path="/doacoes" element={<Donations />} />
          <Route path="/contato" element={<Contact />} />
          <Route path="/fale-com-alquem" element={<TalkToSomeone />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;