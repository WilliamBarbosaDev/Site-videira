import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, MapPin, PlayCircle, ChevronRight } from 'lucide-react';

const ministries = [
  { name: 'Videira Kids', image: 'https://yt3.googleusercontent.com/sOOjZaIQ7UR-NhYDlKM1IkRfRZT63atFrTjCk90uPiLeQm3PfezfI8fumgGpYX_oNxktgfEClg=s900-c-k-c0x00ffffff-no-rj' },
  { name: 'Radicais Livres', image: 'https://yt3.googleusercontent.com/bhBo4Ig88jogSG7RGn5ziT-M8SixMCBFAzwvGx3Z4idHG0rWMZ6PebKDAbYim1tFwth2G6zZ=s900-c-k-c0x00ffffff-no-rj' },
  { name: 'Casais', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRv6fpKvrWcD51F5w0dm3cZ9JovYPyK1nn-8BP982l336OSr62RLYCu8JkjWwYpyrovG-k&usqp=CAU' },
  { name: 'Empreendedores', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1OsRH8aB87K9DP191dDIyvuwVQ55v_1SPPw&s' },
  { name: 'Louvor', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80' },
  { name: 'Escola de Ministérios', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSO4Yt3SFrkXAMv0C6PVzQtHIyyM7Q4C2b-r530Vr5yg3riZ6YGcPeiRSjuwFxiQq2k5H4&usqp=CAU' },
  { name: 'Mulheres', image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80' },
  { name: 'Células', image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80' },
];

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* 1.1 Hero Banner */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background - Clean Gradient with Pattern */}
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-gray-50 via-white to-blue-50">
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#0054FF 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
          {/* Decorative blobs */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-purple-100/50 rounded-full blur-3xl"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-white border border-blue-100 text-blue-600 text-sm font-semibold tracking-wide uppercase mb-6 animate-fade-in-up shadow-sm">
            Bem-vindo à Videira
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight mb-6 leading-tight">
            Uma família <br />
            <span className="gradient-text">apaixonada por Jesus</span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-600 mb-10">
            Somos uma igreja em células com o propósito de edificar uma geração de vencedores em Manaus. Venha viver o extraordinário.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/quem-somos"
              className="w-full sm:w-auto px-8 py-4 gradient-bg text-white rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
            >
              Conhecer a Igreja
            </Link>
            <Link
              to="/fale-com-alquem"
              className="w-full sm:w-auto px-8 py-4 bg-white text-gray-900 border-2 border-gray-100 rounded-full font-bold text-lg hover:border-blue-200 hover:text-blue-600 transition-colors shadow-sm"
            >
              Falar com um Pastor
            </Link>
          </div>
        </div>
      </section>

      {/* 1.2 Sobre a Igreja (Resumo) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-72 h-72 bg-blue-100 rounded-full filter blur-3xl opacity-30"></div>
              <img 
                src="https://picsum.photos/800/600?random=1" 
                alt="Videira Manaus Congregation" 
                className="relative rounded-2xl shadow-2xl z-10"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl z-20 hidden md:block border border-gray-100">
                <p className="text-4xl font-bold gradient-text">20+</p>
                <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">Anos de História</p>
              </div>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Nossa missão é edificar uma igreja de vencedores</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                A Videira Manaus nasceu com o encargo de levar o evangelho do reino a cada casa. Acreditamos que cada membro é um ministro e cada casa uma extensão da igreja, levando amor, graça e a palavra de Deus a todos os bairros de Manaus.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Cremos na Bíblia como única regra de fé",
                  "Valorizamos o relacionamento em células",
                  "Investimos na próxima geração"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/quem-somos" className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                Conheça nossa história <ArrowRight size={20} className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 1.3 Próximos Cultos */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Junte-se a nós nos cultos</h2>
            <p className="mt-4 text-gray-600">Prepare-se para viver um tempo precioso de adoração e palavra.</p>
          </div>
          
          <div className="flex flex-col md:flex-row justify-center gap-8 max-w-4xl mx-auto">
            {[
              { day: 'Domingo', time: '17:00h', title: 'Culto de Celebração', desc: 'Tarde de avivamento' },
              { day: 'Domingo', time: '19:30h', title: 'Culto da Família', desc: 'Traga sua casa para a Casa de Deus', featured: true },
            ].map((culto, idx) => (
              <div key={idx} className={`relative flex-1 bg-white rounded-2xl p-8 border transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${culto.featured ? 'border-blue-200 shadow-lg ring-1 ring-blue-100' : 'border-gray-100 shadow-sm'}`}>
                {culto.featured && (
                  <span className="absolute top-0 right-0 bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-bl-xl rounded-tr-xl uppercase tracking-wider">
                    Destaque
                  </span>
                )}
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="text-blue-600" size={24} />
                  <h3 className="text-xl font-bold text-gray-900">{culto.day}</h3>
                </div>
                <p className="text-4xl font-bold text-gray-900 mb-2">{culto.time}</p>
                <p className="text-lg font-medium text-gray-800 mb-1">{culto.title}</p>
                <p className="text-gray-500 mb-6">{culto.desc}</p>
                <Link to="/agenda" className={`w-full block text-center py-3 rounded-lg font-medium transition-colors ${culto.featured ? 'gradient-bg text-white hover:opacity-90' : 'bg-gray-50 text-gray-900 hover:bg-gray-100'}`}>
                  Quero Participar
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 1.5 Ministérios (Grid) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <span className="text-blue-600 font-semibold tracking-wide uppercase text-sm">Ministérios</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Um lugar para todos</h2>
            </div>
            <Link to="/ministerios" className="hidden md:flex items-center text-gray-500 hover:text-blue-600 transition-colors font-medium">
              Ver todos os ministérios <ArrowRight size={20} className="ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {ministries.map((min, idx) => (
              <Link key={idx} to={`/ministerios`} className="group relative rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="aspect-[4/3] w-full overflow-hidden">
                   <img 
                     src={min.image} 
                     alt={min.name} 
                     className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-4">
                      <h3 className="text-white font-bold text-lg leading-tight">{min.name}</h3>
                      <span className="text-blue-300 text-xs font-medium uppercase mt-1 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                        Saiba mais <ChevronRight size={12} />
                      </span>
                   </div>
                </div>
              </Link>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Link to="/ministerios" className="inline-flex items-center text-blue-600 font-medium">
              Ver todos os ministérios <ArrowRight size={20} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* 1.6 Galeria */}
      <section className="py-0">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-1">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="aspect-square relative group overflow-hidden">
              <img 
                src={`https://picsum.photos/600/600?random=${i + 10}`} 
                alt="Church event" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-medium border border-white/50 px-4 py-2 rounded-full backdrop-blur-sm">Ver Galeria</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 1.7 Mensagens */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Mensagens Recentes</h2>
            <p className="mt-4 text-gray-600">Seja edificado pela palavra onde você estiver.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {[1, 2, 3].map((i) => (
               <div key={i} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                 <div className="relative aspect-video">
                   <img src={`https://picsum.photos/600/340?random=${i + 20}`} alt="Video Thumbnail" className="w-full h-full object-cover" />
                   <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
                     <PlayCircle className="text-white w-16 h-16 opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                   </div>
                 </div>
                 <div className="p-6">
                   <div className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-2">Série: Vencedores</div>
                   <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">O Poder da Fé - Parte {i}</h3>
                   <p className="text-gray-500 text-sm">Domingo, {10 + i} de Março • Pr. Aluízio</p>
                 </div>
               </div>
             ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/mensagens" className="inline-block px-8 py-3 bg-white border border-gray-300 rounded-full font-medium text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors">
              Ver todas as mensagens
            </Link>
          </div>
        </div>
      </section>

       {/* 1.8 Fale com Alguém (Destaque) */}
       <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="gradient-bg rounded-3xl p-10 md:p-16 text-center text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 relative z-10">Nós queremos ouvir você</h2>
            <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto relative z-10">
              Seja para um pedido de oração, aconselhamento pastoral ou apenas para saber mais sobre a igreja, nossa equipe está pronta para te atender.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
              <Link 
                to="/fale-com-alquem"
                className="bg-white text-blue-700 px-8 py-4 rounded-full font-bold shadow-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
              >
                <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="Whatsapp" className="w-5 h-5" />
                Falar com um Líder
              </Link>
              <Link 
                to="/contato"
                className="bg-transparent border-2 border-white/30 text-white px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-colors"
              >
                Enviar Mensagem
              </Link>
            </div>
          </div>
        </div>
       </section>
       
       {/* 1.4 Localização (Simplified) */}
       <section className="h-96 w-full relative">
         <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
           <div className="text-center p-8 bg-white/90 backdrop-blur-md rounded-xl shadow-lg m-4">
             <a 
               href="https://share.google/FXpNzxuBUO5QgDLMt" 
               target="_blank" 
               rel="noopener noreferrer"
               className="group"
             >
                <MapPin className="mx-auto text-red-500 w-10 h-10 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Videira Manaus</h3>
                <span className="text-blue-600 font-semibold group-hover:underline">
                  Ver Localização no Google Maps
                </span>
             </a>
           </div>
         </div>
       </section>

    </div>
  );
};

export default Home;