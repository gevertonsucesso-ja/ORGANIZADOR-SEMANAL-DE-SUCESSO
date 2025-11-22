import React, { useState, useEffect, useRef } from 'react';
import CalendarIcon from './icons/CalendarIcon';
import SaveIcon from './icons/SaveIcon';

interface HeaderProps {
  taskCount: number;
  noteCount: number;
  subjectCount: number;
  onExport: () => void;
  onImport: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const Clock = () => {
  const [time, setTime] = useState(new Date());
  
  useEffect(() => {
    const timerId = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timerId);
  }, []);

  return (
    <div className="font-mono text-xl text-indigo-600 bg-white px-3 py-2 rounded-full shadow-md">
      {time.toLocaleTimeString('pt-BR')}
    </div>
  );
};

const BackupMenu: React.FC<{ onExport: () => void; onImport: (event: React.ChangeEvent<HTMLInputElement>) => void }> = ({ onExport, onImport }) => {
  const [isOpen, setIsOpen] = useState(false);
  const importInputRef = useRef<HTMLInputElement>(null);

  const handleImportClick = () => {
    importInputRef.current?.click();
  };
  
  return (
    <div className="relative">
       <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex-shrink-0 bg-white p-3 rounded-full shadow-md hover:bg-gray-100 transition-colors"
        title="Salvar / Carregar Projeto"
      >
        <SaveIcon className="w-6 h-6 text-indigo-600" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl z-20 animate-fade-in-up py-1">
          <button 
            onClick={onExport} 
            className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
          >
            Exportar Projeto
          </button>
          <button 
            onClick={handleImportClick}
            className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
          >
            Importar Projeto
          </button>
          <input 
            type="file" 
            ref={importInputRef}
            className="hidden"
            accept=".json"
            onChange={onImport}
          />
        </div>
      )}
    </div>
  );
};


const Header: React.FC<HeaderProps> = ({ taskCount, noteCount, subjectCount, onExport, onImport }) => {
  return (
    <header className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 sm:p-8 mb-6 shadow-lg border border-gray-200/50">
      <div className="flex flex-col sm:flex-row items-center gap-6">
        <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-4xl shadow-md">
          🎓
        </div>
        <div className="text-center sm:text-left flex-grow">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
            ORGANIZADOR DE SUCESSO SEMANAL
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            O SEU SUCESSO COMEÇA AQUI!
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Clock />
          <a 
            href="https://calendar.google.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 bg-white p-3 rounded-full shadow-md hover:bg-gray-100 transition-colors"
            title="Abrir Calendário"
          >
            <CalendarIcon className="w-6 h-6 text-indigo-600" />
          </a>
          <BackupMenu onExport={onExport} onImport={onImport} />
        </div>
      </div>
      <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-4 text-white">
        <div className="stat-card bg-gradient-to-br from-indigo-500 to-purple-500 p-4 rounded-xl shadow-sm text-center">
          <div className="text-3xl font-bold">{taskCount}</div>
          <div className="text-sm opacity-90">Tarefas Ativas</div>
        </div>
        <div className="stat-card bg-gradient-to-br from-purple-500 to-pink-500 p-4 rounded-xl shadow-sm text-center">
          <div className="text-3xl font-bold">{noteCount}</div>
          <div className="text-sm opacity-90">Anotações</div>
        </div>
        <div className="stat-card bg-gradient-to-br from-pink-500 to-orange-500 p-4 rounded-xl shadow-sm text-center col-span-2 sm:col-span-1">
          <div className="text-3xl font-bold">{subjectCount}</div>
          <div className="text-sm opacity-90">Disciplinas</div>
        </div>
      </div>
    </header>
  );
};

export default Header;