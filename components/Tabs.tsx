import React from 'react';
import BookIcon from './icons/BookIcon';
import ClipboardIcon from './icons/ClipboardIcon';
import NoteIcon from './icons/NoteIcon';
import ReminderIcon from './icons/ReminderIcon';
import RocketIcon from './icons/RocketIcon';
import CreateIcon from './icons/CreateIcon';
import FileIcon from './icons/FileIcon';

interface TabsProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const tabsConfig = [
  { id: 'subjects', label: 'Disciplinas', icon: BookIcon },
  { id: 'tasks', label: 'Tarefas', icon: ClipboardIcon },
  { id: 'notes', label: 'Anotações', icon: NoteIcon },
  { id: 'reminders', label: 'Lembretes', icon: ReminderIcon },
  { id: 'files', label: 'Meus Arquivos', icon: FileIcon },
  { id: 'quick-access', label: 'Acesso Rápido', icon: RocketIcon },
  { id: 'create', label: 'Criar', icon: CreateIcon },
];

const Tabs: React.FC<TabsProps> = ({ activeTab, setActiveTab }) => {
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl p-2 shadow-md border border-gray-200/50">
      <nav className="flex flex-wrap items-center justify-center gap-2">
        {tabsConfig.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex-grow sm:flex-grow-0 flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg transition-colors duration-200 ${
              activeTab === id
                ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow'
                : 'text-gray-600 hover:bg-gray-200/70'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span>{label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default Tabs;