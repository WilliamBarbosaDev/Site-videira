import React from 'react';
import { Copy } from 'lucide-react';

const Donations: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      <div className="gradient-bg py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl font-bold mb-4">Dízimos e Ofertas</h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">"Cada um contribua segundo propôs no seu coração... porque Deus ama ao que dá com alegria." (2 Co 9:7)</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* PIX Section */}
          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-xl text-center">
             <span className="inline-block bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm font-bold mb-6">PIX</span>
             <h3 className="text-2xl font-bold text-gray-900 mb-6">Faça sua contribuição pelo PIX</h3>
             <div className="w-48 h-48 bg-gray-100 mx-auto mb-6 rounded-lg flex items-center justify-center">
               <span className="text-gray-400 text-sm">QR Code PIX</span>
             </div>
             <div className="bg-gray-50 p-4 rounded-lg mb-4 flex items-center justify-between border border-gray-200">
               <span className="text-gray-600 font-mono text-sm truncate mr-2">pix@videiramanaus.com.br</span>
               <button className="text-blue-600 hover:text-blue-800">
                 <Copy size={18} />
               </button>
             </div>
             <p className="text-sm text-gray-500">CNPJ: 00.000.000/0001-00<br/>Igreja Videira Manaus</p>
          </div>

          {/* Bank Transfer */}
          <div className="flex flex-col justify-center space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Transferência Bancária</h3>
              <p className="text-gray-600 mb-6">Utilize os dados abaixo para DOC ou TED.</p>
              
              <div className="space-y-4">
                <div className="p-5 border border-gray-200 rounded-xl">
                  <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Banco</p>
                  <p className="font-bold text-lg text-gray-900">Banco do Brasil (001)</p>
                </div>
                <div className="flex gap-4">
                  <div className="p-5 border border-gray-200 rounded-xl w-1/2">
                    <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Agência</p>
                    <p className="font-bold text-lg text-gray-900">1234-5</p>
                  </div>
                  <div className="p-5 border border-gray-200 rounded-xl w-1/2">
                    <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Conta Corrente</p>
                    <p className="font-bold text-lg text-gray-900">99999-X</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-blue-50 p-6 rounded-xl">
              <h4 className="font-bold text-blue-800 mb-2">Por que contribuímos?</h4>
              <p className="text-blue-700 text-sm">
                Acreditamos que a fidelidade nos dízimos e a generosidade nas ofertas são princípios bíblicos que abrem portas para o avanço do Reino e trazem proteção e provisão sobre nossas vidas.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Donations;