import React from 'react';

const About: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="gradient-bg py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl font-bold mb-4">Quem Somos</h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">Conheça nossa história, valores e o que nos move como igreja.</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-lg mx-auto text-gray-600">
          <p className="lead text-xl text-gray-800 font-medium mb-8">
            A Igreja Videira em Manaus é parte de uma família de igrejas que tem a visão de estabelecer o Reino de Deus através de células e do discipulado.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Nossa História</h2>
          <p>
            Fundada com o propósito de levar o evangelho genuíno a cada lar de Manaus, a Videira tem crescido pela graça de Deus. Começamos com um pequeno grupo de famílias apaixonadas por Jesus e hoje somos milhares de irmãos reunidos em centenas de células espalhadas por toda a cidade.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Visão</h2>
          <p className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-600 italic">
            "Edificar uma igreja de vencedores, onde cada crente é um ministro e cada casa uma extensão da igreja, conquistando assim a nossa geração para Cristo."
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Missão</h2>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <span className="font-bold text-blue-600">1.</span>
              <span>Exaltar a Deus através de uma adoração extravagante e vida de santidade.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-blue-600">2.</span>
              <span>Edificar os santos para o desempenho do seu ministério.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-blue-600">3.</span>
              <span>Evangelizar o mundo, começando por Manaus, através da multiplicação de células.</span>
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Valores</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose">
            {[
              "Autoridade da Bíblia",
              "Dependência do Espírito Santo",
              "Valorização da Família",
              "Liderança Servidora",
              "Excelência",
              "Comunhão (Koinonia)"
            ].map((v, i) => (
              <div key={i} className="flex items-center p-4 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 rounded-full bg-blue-500 mr-3"></div>
                <span className="font-medium text-gray-900">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;