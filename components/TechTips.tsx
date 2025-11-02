import React from 'react';
import { LightbulbIcon } from './icons/LightbulbIcon';

const tips = [
  {
    title: "Construa um Portfólio Sólido",
    text: "Crie projetos pessoais que demonstrem suas habilidades. Um bom portfólio vale mais que mil palavras em um currículo."
  },
  {
    title: "Aprenda Git e GitHub",
    text: "O controle de versão é essencial. Domine o básico de Git e mantenha seus projetos no GitHub para colaborar e mostrar seu trabalho."
  },
  {
    title: "Participe da Comunidade",
    text: "Engaje-se em fóruns, grupos de Discord e eventos. Networking é crucial para aprender, encontrar oportunidades e se manter motivado."
  },
  {
    title: "Nunca Pare de Aprender",
    text: "A tecnologia muda rapidamente. Mantenha a curiosidade, siga blogs, faça cursos e esteja sempre atualizado com as novas tendências."
  },
  {
    title: "Desenvolva suas Soft Skills",
    text: "Comunicação, trabalho em equipe e resolução de problemas são tão importantes quanto o código. Boas habilidades interpessoais te levarão longe."
  }
];

const TechTips: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {tips.map((tip, index) => (
        <div key={index} className="bg-white p-5 rounded-lg border border-gray-200/80 hover:border-pink-300 transition-colors duration-300 shadow-sm hover:shadow-md hover:shadow-pink-500/10">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-pink-100 p-2 rounded-full">
              <LightbulbIcon className="w-6 h-6 text-pink-500" />
            </div>
            <h3 className="font-bold text-lg text-gray-700">{tip.title}</h3>
          </div>
          <p className="text-gray-600 text-sm">{tip.text}</p>
        </div>
      ))}
    </div>
  );
};

export default TechTips;