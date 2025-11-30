import React from 'react';
import { Play, Calendar, Share2 } from 'lucide-react';

const Messages: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
       <div className="gradient-bg py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl font-bold mb-4">Mensagens e Pregações</h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">Acesse nosso acervo de mensagens e seja edificado.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Featured Message */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-lg mb-12 flex flex-col lg:flex-row">
           <div className="lg:w-2/3 relative aspect-video bg-black">
             <img src="https://picsum.photos/800/450?random=50" alt="Featured" className="w-full h-full object-cover opacity-80" />
             <div className="absolute inset-0 flex items-center justify-center">
                <button className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform">
                  <Play size={32} fill="currentColor" />
                </button>
             </div>
           </div>
           <div className="lg:w-1/3 p-8 flex flex-col justify-center">
             <span className="text-blue-600 font-bold uppercase tracking-wider text-sm mb-2">Última Mensagem</span>
             <h2 className="text-3xl font-bold text-gray-900 mb-4">Vencendo Gigantes pela Fé</h2>
             <p className="text-gray-600 mb-6">Uma palavra poderosa sobre como enfrentar as adversidades da vida posicionado na palavra de Deus.</p>
             <div className="flex items-center gap-4 text-sm text-gray-500 mb-8">
               <span className="flex items-center gap-1"><Calendar size={16} /> 12 Mar 2024</span>
               <span>Pr. Aluízio Silva</span>
             </div>
             <button className="gradient-bg text-white py-3 rounded-lg font-bold shadow hover:opacity-90 transition-opacity">
               Assistir Agora
             </button>
           </div>
        </div>

        {/* Grid */}
        <h3 className="text-2xl font-bold text-gray-900 mb-6">Recentes</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
             <div key={i} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
               <div className="relative aspect-video group">
                 <img src={`https://picsum.photos/400/225?random=${i+50}`} className="w-full h-full object-cover" alt="Sermon" />
                 <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Play className="text-white w-12 h-12" fill="currentColor" />
                 </div>
               </div>
               <div className="p-5">
                 <h4 className="font-bold text-lg text-gray-900 mb-2 line-clamp-2">O Poder da Oração em Línguas - Parte {i}</h4>
                 <div className="flex justify-between items-center mt-4">
                   <span className="text-sm text-gray-500">Há {i} dias</span>
                   <button className="text-gray-400 hover:text-blue-600">
                     <Share2 size={18} />
                   </button>
                 </div>
               </div>
             </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
           <a href="https://youtube.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-red-600 font-bold hover:text-red-700">
             <Play size={20} /> Ver Canal no YouTube
           </a>
        </div>
      </div>
    </div>
  );
};

export default Messages;