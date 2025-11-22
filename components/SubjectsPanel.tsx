import React, { useState } from 'react';
import type { Item } from '../types';
import ChevronDownIcon from './icons/ChevronDownIcon';
import TrashIcon from './icons/TrashIcon';
import LinkManagerModal from './LinkManagerModal';
import LinkIcon from './icons/LinkIcon';

interface SubjectsPanelProps {
  subjects: Item[];
  onAddSubject: (item: Omit<Item, 'id' | 'createdAt'>) => void;
  onDeleteSubject: (id: string) => void;
  onUpdateSubject: (item: Item) => void;
}

const SubjectForm: React.FC<{ onAddSubject: (item: Omit<Item, 'id' | 'createdAt'>) => void }> = ({ onAddSubject }) => {
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('');
  const [scheduleDays, setScheduleDays] = useState<string[]>([]);
  const [color, setColor] = useState('#3b82f6');
  
  const daysOfWeek = [
    { value: 'segunda', label: 'Segunda' },
    { value: 'terca', label: 'Terça' },
    { value: 'quarta', label: 'Quarta' },
    { value: 'quinta', label: 'Quinta' },
    { value: 'sexta', label: 'Sexta' },
    { value: 'sabado', label: 'Sábado' },
    { value: 'domingo', label: 'Domingo' },
  ];

  const colors = ['#3b82f6', '#10b981', '#ef4444', '#f59e0b', '#8b5cf6', '#ec4899'];

  const handleDayChange = (day: string) => {
    setScheduleDays(prev => 
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddSubject({
      type: 'subject',
      title: title.trim(),
      time,
      scheduleDays,
      color,
      links: [],
    });
    setTitle('');
    setTime('');
    setScheduleDays([]);
    setColor('#3b82f6');
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 mb-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">➕ Nova Disciplina</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Nome da Disciplina"
          className="w-full p-2 border border-gray-300 rounded-md text-gray-800 md:col-span-2"
          required
        />
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md text-gray-800"
        />
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 md:col-span-3">
          {daysOfWeek.map(day => (
            <label key={day.value} className="flex items-center gap-2 cursor-pointer text-gray-700">
              <input
                type="checkbox"
                checked={scheduleDays.includes(day.value)}
                onChange={() => handleDayChange(day.value)}
                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              {day.label}
            </label>
          ))}
        </div>
         <div className="flex items-center gap-3 md:col-span-3">
           <span className="text-sm font-medium text-gray-700">Cor:</span>
          {colors.map(c => (
            <button
              key={c}
              type="button"
              onClick={() => setColor(c)}
              className={`w-8 h-8 rounded-full transition-transform duration-200 ${color === c ? 'ring-2 ring-offset-2 ring-indigo-500 scale-110' : ''}`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </div>
      <button type="submit" className="mt-4 w-full md:w-auto bg-indigo-600 text-white px-4 py-2 rounded-md font-semibold hover:bg-indigo-700 transition">
        Adicionar Disciplina
      </button>
    </form>
  );
};


const DayGroup: React.FC<{ day: string; subjects: Item[]; onDelete: (id: string) => void; onEditLinks: (subject: Item) => void; }> = ({ day, subjects, onDelete, onEditLinks }) => {
    const [isOpen, setIsOpen] = useState(true);
    const dayNames: { [key: string]: string } = {
        segunda: "Segunda-feira",
        terca: "Terça-feira",
        quarta: "Quarta-feira",
        quinta: "Quinta-feira",
        sexta: "Sexta-feira",
        sabado: "Sábado",
        domingo: "Domingo",
    };

    const sortedSubjects = [...subjects].sort((a,b) => (a.time || "").localeCompare(b.time || ""));

    return (
        <div className="bg-white/70 backdrop-blur-sm rounded-xl overflow-hidden shadow-md border border-gray-200/50">
            <button onClick={() => setIsOpen(!isOpen)} className="w-full flex justify-between items-center p-4 bg-white/50">
                <div className="text-left">
                    <h3 className="font-bold text-gray-800">{dayNames[day]}</h3>
                    <p className="text-sm text-gray-500">{subjects.length} disciplina(s)</p>
                </div>
                <ChevronDownIcon className={`w-6 h-6 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && (
                <div className="p-4 bg-gray-50/50 space-y-3">
                    {sortedSubjects.map(subject => (
                        <div key={subject.id} className="flex items-center gap-3 p-3 bg-white rounded-lg shadow-sm" style={{ borderLeft: `4px solid ${subject.color}`}}>
                            <div className="flex-grow flex items-center gap-3">
                                {subject.time && <span className="font-mono text-gray-500 text-sm bg-gray-100 px-2 py-1 rounded">{subject.time}</span>}
                                <span className="font-semibold text-gray-700">{subject.title}</span>
                            </div>
                            <button onClick={() => onEditLinks(subject)} className="p-1 text-gray-400 hover:text-indigo-500 transition-colors">
                                <LinkIcon className="w-5 h-5" />
                            </button>
                            <button onClick={() => onDelete(subject.id)} className="p-1 text-gray-400 hover:text-red-500 transition-colors">
                                <TrashIcon className="w-5 h-5" />
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};


const SubjectsPanel: React.FC<SubjectsPanelProps> = ({ subjects, onAddSubject, onDeleteSubject, onUpdateSubject }) => {
  const [editingSubject, setEditingSubject] = useState<Item | null>(null);
  const dayOrder = ["segunda", "terca", "quarta", "quinta", "sexta", "sabado", "domingo"];
  
  const groupedSubjects = subjects.reduce((acc, subject) => {
    (subject.scheduleDays || []).forEach(day => {
      if (!acc[day]) acc[day] = [];
      acc[day].push(subject);
    });
    return acc;
  }, {} as Record<string, Item[]>);
  
  const sortedDays = Object.keys(groupedSubjects).sort((a, b) => dayOrder.indexOf(a) - dayOrder.indexOf(b));

  return (
    <div className="animate-fade-in">
        <SubjectForm onAddSubject={onAddSubject} />
        {subjects.length > 0 ? (
            <div className="space-y-4">
                {sortedDays.map(day => (
                    <DayGroup key={day} day={day} subjects={groupedSubjects[day]} onDelete={onDeleteSubject} onEditLinks={setEditingSubject} />
                ))}
            </div>
        ) : (
            <div className="text-center p-8 bg-white/70 rounded-xl text-gray-500">
                Nenhuma disciplina criada ainda.
            </div>
        )}

        {editingSubject && (
            <LinkManagerModal 
                subject={editingSubject}
                onClose={() => setEditingSubject(null)}
                onUpdateSubject={onUpdateSubject}
            />
        )}
    </div>
  );
};

export default SubjectsPanel;