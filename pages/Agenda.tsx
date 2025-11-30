import React from 'react';
import { Calendar as CalendarIcon, MapPin, Clock } from 'lucide-react';

const events = [
  { day: '15', month: 'MAR', title: 'Encontro com Deus (Homens)', time: '19:00', loc: 'Chácara Videira' },
  { day: '22', month: 'MAR', title: 'Conferência Radicais Livres', time: '18:00', loc: 'Auditório Principal' },
  { day: '05', month: 'ABR', title: 'Batismo nas Águas', time: '09:00', loc: 'Sede' },
  { day: '12', month: 'ABR', title: 'Seminário de Vencedores', time: '14:00', loc: 'Auditório Kids' },
];

const Agenda: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      <div className="gradient-bg py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl font-bold mb-4">Agenda</h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">Fique por dentro de tudo que acontece na nossa igreja.</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
         <div className="space-y-6">
           {events.map((evt, i) => (
             <div key={i} className="flex flex-col md:flex-row bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow">
               <div className="bg-blue-50 w-full md:w-32 flex flex-col items-center justify-center p-6 border-r border-blue-100">
                 <span className="text-blue-600 font-bold text-3xl">{evt.day}</span>
                 <span className="text-blue-400 font-medium uppercase tracking-widest">{evt.month}</span>
               </div>
               <div className="p-6 md:p-8 flex-grow flex flex-col justify-center">
                 <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">{evt.title}</h3>
                 <div className="flex flex-col sm:flex-row gap-4 text-gray-500 mt-2">
                   <div className="flex items-center gap-2">
                     <Clock size={18} className="text-blue-500" />
                     <span>{evt.time}</span>
                   </div>
                   <div className="flex items-center gap-2">
                     <MapPin size={18} className="text-blue-500" />
                     <span>{evt.loc}</span>
                   </div>
                 </div>
               </div>
               <div className="p-6 flex items-center justify-center bg-gray-50 md:bg-white">
                 <button className="w-full md:w-auto px-6 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-800 hover:text-white hover:border-gray-800 transition-colors">
                   Inscrever-se
                 </button>
               </div>
             </div>
           ))}
         </div>
         
         <div className="mt-16 bg-gray-900 rounded-3xl p-10 text-center text-white">
           <CalendarIcon size={48} className="mx-auto mb-6 text-blue-400" />
           <h2 className="text-2xl font-bold mb-4">Não perca nenhum evento</h2>
           <p className="text-gray-400 mb-8">Siga nossas redes sociais para atualizações em tempo real.</p>
           <button className="gradient-bg px-8 py-3 rounded-full font-bold hover:opacity-90">Seguir no Instagram</button>
         </div>
      </div>
    </div>
  );
};

export default Agenda;