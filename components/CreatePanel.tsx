import React from 'react';

interface CreateLinkCardProps {
  title: string;
  description: string;
  url: string;
  icon: string;
  colorClass: string;
}

const CreateLinkCard: React.FC<CreateLinkCardProps> = ({ title, description, url, icon, colorClass }) => {
  return (
    <a 
      href={url} 
      target="_blank" 
      rel="noopener noreferrer" 
      className={`bg-white rounded-xl p-6 text-left shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex items-center gap-5 border-l-4 ${colorClass}`}
    >
      <div className="text-4xl">{icon}</div>
      <div>
        <h3 className="font-bold text-gray-800 text-lg">{title}</h3>
        <p className="text-sm text-gray-500 mt-1">{description}</p>
      </div>
    </a>
  );
};

const CreatePanel: React.FC = () => {
  const tools = [
    { title: "Novo Documento", description: "Criar um arquivo de texto no Google Docs", url: "https://docs.google.com/document/create", icon: "📄", colorClass: "border-blue-500 hover:bg-blue-50" },
    { title: "Nova Planilha", description: "Criar uma planilha no Google Sheets", url: "https://docs.google.com/spreadsheets/create", icon: "📊", colorClass: "border-green-500 hover:bg-green-50" },
    { title: "Nova Apresentação", description: "Criar slides no Google Slides", url: "https://docs.google.com/presentation/create", icon: "🖥️", colorClass: "border-amber-500 hover:bg-amber-50" },
    { title: "Mapa Mental", description: "Organize suas ideias visualmente", url: "https://www.mindmeister.com/", icon: "🧠", colorClass: "border-purple-500 hover:bg-purple-50" },
    { title: "Gerador de Citações ABNT", description: "Formate referências automaticamente", url: "https://www.normasabnt.org/citacao-abnt-NBR-10520/", icon: "✍️", colorClass: "border-red-500 hover:bg-red-50" },
    { title: "Acessar Google Drive", description: "Seus arquivos na nuvem", url: "https://drive.google.com/", icon: "☁️", colorClass: "border-gray-500 hover:bg-gray-50" },
  ];

  return (
    <div className="content-card bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200/50 animate-fade-in">
      <h2 className="text-xl font-bold text-gray-800 mb-4">🚀 Iniciar um Novo Trabalho</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tools.map(tool => <CreateLinkCard key={tool.title} {...tool} />)}
      </div>
    </div>
  );
};

export default CreatePanel;
