import React from 'react';
import { useParams } from 'react-router-dom';

const ministriesData = [
  { 
    id: 'kids', 
    name: 'Videira Kids', 
    desc: 'Cuidando da próxima geração com amor e palavra.', 
    image: 'https://yt3.googleusercontent.com/sOOjZaIQ7UR-NhYDlKM1IkRfRZT63atFrTjCk90uPiLeQm3PfezfI8fumgGpYX_oNxktgfEClg=s900-c-k-c0x00ffffff-no-rj' 
  },
  { 
    id: 'jovens', 
    name: 'Radicais Livres', 
    desc: 'Jovens apaixonados por Jesus vivendo em santidade.', 
    image: 'https://yt3.googleusercontent.com/bhBo4Ig88jogSG7RGn5ziT-M8SixMCBFAzwvGx3Z4idHG0rWMZ6PebKDAbYim1tFwth2G6zZ=s900-c-k-c0x00ffffff-no-rj' 
  },
  { 
    id: 'louvor', 
    name: 'Adoração', 
    desc: 'Levando a igreja a uma experiência profunda com Deus.', 
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80' 
  },
  { 
    id: 'casais', 
    name: 'Casais de Êxito', 
    desc: 'Fortalecendo famílias segundo o coração de Deus.', 
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRv6fpKvrWcD51F5w0dm3cZ9JovYPyK1nn-8BP982l336OSr62RLYCu8JkjWwYpyrovG-k&usqp=CAU' 
  },
  { 
    id: 'empreendedores', 
    name: 'Empreendedores', 
    desc: 'Levantando homens e mulheres de negócios para o Reino.', 
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1OsRH8aB87K9DP191dDIyvuwVQ55v_1SPPw&s' 
  },
  { 
    id: 'escola-ministerios', 
    name: 'Escola de Ministérios', 
    desc: 'Capacitando os santos para o desempenho do seu ministério.', 
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSO4Yt3SFrkXAMv0C6PVzQtHIyyM7Q4C2b-r530Vr5yg3riZ6YGcPeiRSjuwFxiQq2k5H4&usqp=CAU' 
  },
  { 
    id: 'mulheres', 
    name: 'Mulheres que Vencem', 
    desc: 'Mulheres posicionadas em Deus.', 
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80' 
  },
  { 
    id: 'celulas', 
    name: 'Células', 
    desc: 'A igreja nas casas. Onde a vida acontece.', 
    image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80' 
  },
  { 
    id: 'consolidacao', 
    name: 'Consolidação', 
    desc: 'Cuidando dos novos convertidos com amor.', 
    image: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80' 
  }
];

const Ministries: React.FC = () => {
  const { id } = useParams();

  // If ID is present, show Detail View
  if (id) {
    const ministry = ministriesData.find(m => m.id === id);
    if (!ministry) return <div className="p-20 text-center">Ministério não encontrado.</div>;

    return (
      <div>
        {/* Banner with Background Image */}
        <div className="relative h-96 w-full">
           <img src={ministry.image} alt={ministry.name} className="w-full h-full object-cover" />
           <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent flex items-end">
             <div className="max-w-7xl mx-auto px-4 w-full pb-12">
               <h1 className="text-5xl font-bold text-white mb-2 shadow-sm">{ministry.name}</h1>
               <p className="text-xl text-gray-200">{ministry.desc}</p>
             </div>
           </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-16">
          <h3 className="text-2xl font-bold mb-4">Sobre o ministério</h3>
          <p className="text-gray-600 mb-8 leading-relaxed text-lg">
            Aqui na Videira Manaus, acreditamos que todo membro é um ministro. O ministério {ministry.name} desempenha um papel fundamental na vida da igreja, proporcionando cuidado, crescimento e comunhão. Temos reuniões semanais, eventos especiais e oportunidades constantes de voluntariado.
          </p>
          <button className="gradient-bg text-white px-8 py-3 rounded-full font-bold hover:shadow-lg transition-all transform hover:-translate-y-1">
            Quero Servir neste Ministério
          </button>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
             <img src={`https://picsum.photos/600/400?random=${id}`} className="rounded-xl shadow-md w-full h-64 object-cover" alt="Ministry activity" />
             <img src={`https://picsum.photos/600/400?random=${id}2`} className="rounded-xl shadow-md w-full h-64 object-cover" alt="Ministry gathering" />
          </div>
        </div>
      </div>
    );
  }

  // List View
  return (
    <div className="bg-white min-h-screen">
       <div className="gradient-bg py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl font-bold mb-4">Ministérios</h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">Descubra onde você pode servir e ser edificado.</p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ministriesData.map((m) => (
            <a href={`#/ministerios/${m.id}`} key={m.id} className="group border border-gray-100 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:border-blue-100 bg-white flex flex-col">
              <div className="aspect-[16/9] overflow-hidden">
                <img src={m.image} alt={m.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{m.name}</h3>
                <p className="text-gray-500 mb-6 flex-grow">{m.desc}</p>
                <span className="font-semibold text-blue-600 flex items-center">
                  Conhecer mais <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Ministries;