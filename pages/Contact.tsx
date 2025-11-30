import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="bg-white">
      <div className="gradient-bg py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl font-bold mb-4">Fale Conosco</h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">Estamos aqui para servir você. Entre em contato.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Form */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Envie uma mensagem</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nome</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="Seu nome" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Telefone</label>
                  <input type="tel" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="(92) 99999-9999" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
                <input type="email" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="seu@email.com" />
              </div>
              <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Assunto</label>
                 <select className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all">
                   <option>Quero visitar uma célula</option>
                   <option>Pedido de Oração</option>
                   <option>Secretaria</option>
                   <option>Outros</option>
                 </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Mensagem</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="Como podemos ajudar?"></textarea>
              </div>
              <button type="button" className="gradient-bg text-white px-8 py-3 rounded-lg font-bold hover:shadow-lg transition-all flex items-center gap-2">
                <Send size={18} /> Enviar Mensagem
              </button>
            </form>
          </div>

          {/* Info */}
          <div className="space-y-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Informações de Contato</h2>
            
            <div className="flex items-start gap-4">
              <div className="bg-blue-50 p-3 rounded-lg text-blue-600">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Localização</h3>
                <a 
                  href="https://share.google/FXpNzxuBUO5QgDLMt" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  Clique para ver no Google Maps
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-blue-50 p-3 rounded-lg text-blue-600">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Telefone / WhatsApp</h3>
                <p className="text-gray-600">(92) 99999-9999</p>
                <p className="text-sm text-gray-400">Seg a Sex, das 08h às 18h</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-blue-50 p-3 rounded-lg text-blue-600">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">E-mail</h3>
                <p className="text-gray-600">secretaria@videiramanaus.com.br</p>
              </div>
            </div>

            {/* Map Link Block */}
            <div className="mt-8 h-64 bg-gray-100 rounded-2xl w-full flex flex-col items-center justify-center text-gray-500 relative overflow-hidden group border border-gray-200">
               <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]"></div>
               <MapPin size={48} className="text-blue-500 mb-4 relative z-10" />
               <a 
                 href="https://share.google/FXpNzxuBUO5QgDLMt" 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="relative z-10 bg-white text-gray-900 px-6 py-3 rounded-full font-bold shadow-lg hover:bg-blue-50 hover:text-blue-600 transition-colors"
               >
                 Abrir no Google Maps
               </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;