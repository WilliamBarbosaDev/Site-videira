import React from 'react';
import { MessageCircle, Heart, User, MessagesSquare } from 'lucide-react';

const TalkToSomeone: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-20 px-4">
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="gradient-bg p-10 md:p-16 text-center text-white">
          <h1 className="text-3xl md:text-5xl font-bold mb-6">Como podemos te ajudar hoje?</h1>
          <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto">
            Não importa o que você esteja passando, nós queremos caminhar com você. Escolha uma das opções abaixo para falar conosco.
          </p>
        </div>
        
        <div className="p-10 md:p-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a href="https://wa.me/5592999999999" target="_blank" rel="noopener noreferrer" className="group flex items-center p-6 border border-gray-100 rounded-2xl hover:border-blue-200 hover:bg-blue-50 transition-all duration-300">
              <div className="bg-green-100 text-green-600 p-4 rounded-full mr-5 group-hover:scale-110 transition-transform">
                <MessageCircle size={32} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-700">Falar com um Líder</h3>
                <p className="text-gray-500 text-sm mt-1">Atendimento rápido via WhatsApp para dúvidas e oração.</p>
              </div>
            </a>

            <button className="group flex items-center p-6 border border-gray-100 rounded-2xl hover:border-pink-200 hover:bg-pink-50 transition-all duration-300">
              <div className="bg-pink-100 text-pink-600 p-4 rounded-full mr-5 group-hover:scale-110 transition-transform">
                <Heart size={32} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-pink-700">Pedido de Oração</h3>
                <p className="text-gray-500 text-sm mt-1">Envie seu pedido e nossa equipe de intercessão orará por você.</p>
              </div>
            </button>

            <button className="group flex items-center p-6 border border-gray-100 rounded-2xl hover:border-indigo-200 hover:bg-indigo-50 transition-all duration-300">
              <div className="bg-indigo-100 text-indigo-600 p-4 rounded-full mr-5 group-hover:scale-110 transition-transform">
                <User size={32} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-indigo-700">Pastor Responsável</h3>
                <p className="text-gray-500 text-sm mt-1">Agende um aconselhamento pastoral presencial.</p>
              </div>
            </button>

            <button className="group flex items-center p-6 border border-gray-100 rounded-2xl hover:border-purple-200 hover:bg-purple-50 transition-all duration-300">
              <div className="bg-purple-100 text-purple-600 p-4 rounded-full mr-5 group-hover:scale-110 transition-transform">
                <MessagesSquare size={32} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-purple-700">Recepção / Secretaria</h3>
                <p className="text-gray-500 text-sm mt-1">Informações sobre cultos, eventos e funcionamento.</p>
              </div>
            </button>
          </div>
          
          <div className="mt-12 text-center border-t border-gray-100 pt-8">
            <p className="text-gray-500">Prefere enviar um e-mail?</p>
            <a href="mailto:contato@videiramanaus.com.br" className="text-blue-600 font-bold hover:underline mt-2 inline-block">contato@videiramanaus.com.br</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TalkToSomeone;