import React, { useState } from 'react';
import { MapPin, Search } from 'lucide-react';

const Cells: React.FC = () => {
  const [filter, setFilter] = useState('Todas');

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="gradient-bg py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl font-bold mb-4">Encontre uma Célula</h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">A célula é o lugar onde nos reunimos para comunhão, oração e edificação. Existe uma perto de você!</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 -mt-8">
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex items-center gap-4 w-full md:w-auto">
             <div className="bg-blue-100 p-3 rounded-full text-blue-600">
               <MapPin size={24} />
             </div>
             <div>
               <h3 className="font-bold text-gray-900">Filtrar por Região</h3>
               <p className="text-sm text-gray-500">Selecione sua zona em Manaus</p>
             </div>
          </div>
          <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
            {['Todas', 'Zona Norte', 'Zona Sul', 'Zona Leste', 'Zona Oeste'].map(zone => (
              <button
                key={zone}
                onClick={() => setFilter(zone)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  filter === zone 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {zone}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
         {/* Map Placeholder */}
         <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden h-96 relative mb-12 flex items-center justify-center">
            <div className="text-center p-6">
              <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-400">Mapa Interativo das Células</h3>
              <p className="text-gray-400">Integração com Google Maps API</p>
            </div>
            {/* Simulate Map Background */}
            <div className="absolute inset-0 bg-gray-100 -z-10 opacity-50" style={{backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)', backgroundSize: '20px 20px'}}></div>
         </div>

         {/* List Results */}
         <h3 className="text-2xl font-bold text-gray-900 mb-6">Células Disponíveis {filter !== 'Todas' && `em ${filter}`}</h3>
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-white p-6 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-bold text-lg text-gray-900">Célula Vencedores {i}</h4>
                    <p className="text-sm text-gray-500">Líder: João & Maria</p>
                  </div>
                  <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded">Quinta 19:30</span>
                </div>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-sm text-gray-600 gap-2">
                    <MapPin size={16} className="text-blue-500" />
                    <span>Rua das Flores, {100 + i} - Alvorada</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600 gap-2">
                    <Search size={16} className="text-blue-500" />
                    <span>Perfil: Jovens / Misto</span>
                  </div>
                </div>
                <button className="w-full py-2 border border-blue-600 text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-colors">
                  Entrar em Contato
                </button>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
};

export default Cells;