import React from 'react';
import { Instagram, Mail } from 'lucide-react';

const pastors = [
  {
    name: "Pr. Aluízio A. Silva",
    role: "Pastor Sênior (Fundador)",
    bio: "Fundador da Igreja Videira, tem dedicado sua vida ao ensino da palavra e edificação da igreja em células ao redor do mundo.",
    image: "https://picsum.photos/400/400?random=100"
  },
  {
    name: "Pr. Marcelo Almeida",
    role: "Pastor Presidente - Manaus",
    bio: "Lidera a Videira Manaus com paixão por almas e um coração pastoral voltado para o cuidado das famílias.",
    image: "https://picsum.photos/400/400?random=101"
  },
  {
    name: "Pra. Ana Paula",
    role: "Pastora de Mulheres",
    bio: "Coordena o ministério de mulheres, inspirando uma geração de mulheres virtuosas e cheias do Espírito.",
    image: "https://picsum.photos/400/400?random=102"
  },
  {
    name: "Pr. João Silva",
    role: "Pastor de Jovens (Radicais)",
    bio: "Lidera a juventude com dinamismo e foco em levantar uma geração radicalmente apaixonada por Jesus.",
    image: "https://picsum.photos/400/400?random=103"
  }
];

const Leadership: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="gradient-bg py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl font-bold mb-4">Nossa Liderança</h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">Homens e mulheres levantados por Deus para pastorear e guiar este rebanho.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pastors.map((pastor, idx) => (
            <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group">
              <div className="aspect-[3/4] overflow-hidden relative">
                <img 
                  src={pastor.image} 
                  alt={pastor.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                   <div className="flex gap-4 text-white">
                      <Instagram className="cursor-pointer hover:text-blue-400" />
                      <Mail className="cursor-pointer hover:text-blue-400" />
                   </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900">{pastor.name}</h3>
                <p className="text-blue-600 font-medium text-sm mb-4 uppercase tracking-wide">{pastor.role}</p>
                <p className="text-gray-500 text-sm leading-relaxed">{pastor.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Leadership;