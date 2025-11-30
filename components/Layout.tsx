import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Facebook, Instagram, Youtube, MapPin, Phone, Mail, MessageCircle } from 'lucide-react';

const NavLink = ({ to, children, mobile = false, onClick }: { to: string; children?: React.ReactNode; mobile?: boolean; onClick?: () => void }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  const baseClasses = mobile
    ? "block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200"
    : "px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200";
    
  const activeClasses = isActive
    ? "text-blue-700 bg-blue-50"
    : "text-gray-600 hover:text-blue-600 hover:bg-gray-50";

  return (
    <Link to={to} className={`${baseClasses} ${activeClasses}`} onClick={onClick}>
      {children}
    </Link>
  );
};

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // Adiciona comportamento de scroll suave e compensação para o header fixo
  useEffect(() => {
    document.documentElement.classList.add('scroll-smooth', 'scroll-pt-24');
    
    return () => {
      document.documentElement.classList.remove('scroll-smooth', 'scroll-pt-24');
    };
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              {/* Substitua o src abaixo pela URL da logo correta quando disponível */}
              <img 
                src="https://placehold.co/180x50/white/6610F2?text=VIDEIRA+MANAUS" 
                alt="Igreja Videira Manaus" 
                className="h-10 w-auto object-contain"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-1 lg:space-x-2">
              <NavLink to="/">Home</NavLink>
              <NavLink to="/quem-somos">Quem Somos</NavLink>
              <NavLink to="/ministerios">Ministérios</NavLink>
              <NavLink to="/celulas">Células</NavLink>
              <NavLink to="/mensagens">Mensagens</NavLink>
              <NavLink to="/agenda">Agenda</NavLink>
              <NavLink to="/doacoes">Doações</NavLink>
              <NavLink to="/contato">Contato</NavLink>
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex">
              <Link
                to="/fale-com-alquem"
                className="gradient-bg text-white px-5 py-2.5 rounded-full text-sm font-medium hover:shadow-lg hover:opacity-90 transition-all duration-300 transform hover:-translate-y-0.5"
              >
                Fale Conosco
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={toggleMenu}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              >
                <span className="sr-only">Open main menu</span>
                {isMenuOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-gray-100">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <NavLink to="/" mobile onClick={toggleMenu}>Home</NavLink>
              <NavLink to="/quem-somos" mobile onClick={toggleMenu}>Quem Somos</NavLink>
              <NavLink to="/lideranca" mobile onClick={toggleMenu}>Liderança</NavLink>
              <NavLink to="/ministerios" mobile onClick={toggleMenu}>Ministérios</NavLink>
              <NavLink to="/celulas" mobile onClick={toggleMenu}>Células</NavLink>
              <NavLink to="/mensagens" mobile onClick={toggleMenu}>Mensagens</NavLink>
              <NavLink to="/agenda" mobile onClick={toggleMenu}>Agenda</NavLink>
              <NavLink to="/doacoes" mobile onClick={toggleMenu}>Doações</NavLink>
              <NavLink to="/contato" mobile onClick={toggleMenu}>Contato</NavLink>
              <Link
                to="/fale-com-alquem"
                onClick={toggleMenu}
                className="gradient-bg block w-full text-center text-white px-4 py-3 rounded-md text-base font-medium mt-4 shadow-md"
              >
                Fale com alguém
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                 <div className="w-8 h-8 rounded gradient-bg flex items-center justify-center text-white">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="stroke-current stroke-2">
                    <path d="M12 2L2 7L12 12L22 7L12 2Z" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M2 17L12 22L22 17" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M2 12L12 17L22 12" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className="text-xl font-bold tracking-tight">VIDEIRA MANAUS</span>
              </div>
              <p className="text-gray-400 text-sm">
                Uma igreja em células com o propósito de edificar uma igreja de vencedores, onde cada crente é um ministro e cada casa uma extensão da igreja.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Facebook size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Instagram size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Youtube size={20} />
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase mb-4">Navegação</h3>
              <ul className="space-y-2">
                <li><Link to="/quem-somos" className="text-gray-400 hover:text-white transition-colors text-sm">Quem Somos</Link></li>
                <li><Link to="/ministerios" className="text-gray-400 hover:text-white transition-colors text-sm">Ministérios</Link></li>
                <li><Link to="/celulas" className="text-gray-400 hover:text-white transition-colors text-sm">Encontrar Célula</Link></li>
                <li><Link to="/mensagens" className="text-gray-400 hover:text-white transition-colors text-sm">Mensagens</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase mb-4">Cultos</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex justify-between border-b border-gray-800 pb-2">
                  <span>Domingo</span>
                  <span className="text-white">17h e 19:30h</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase mb-4">Contato</h3>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex items-start gap-3">
                  <MapPin className="shrink-0 text-blue-500" size={18} />
                  <a href="https://share.google/FXpNzxuBUO5QgDLMt" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    Ver Localização no Mapa
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="shrink-0 text-blue-500" size={18} />
                  <span>(92) 99999-9999</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="shrink-0 text-blue-500" size={18} />
                  <span>contato@videiramanaus.com.br</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
            <p>&copy; {new Date().getFullYear()} Igreja Videira Manaus. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Floating Button */}
      <a
        href="https://wa.me/5592999999999"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-4 py-3 rounded-full shadow-lg transition-all duration-300 hover:scale-105 group"
      >
        <span className="hidden md:block text-sm font-medium pr-1">Precisa de ajuda? Fale com um líder!</span>
        <MessageCircle size={24} className="fill-current" />
      </a>
    </div>
  );
};

export default Layout;