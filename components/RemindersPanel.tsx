import React, { useState } from 'react';
import type { Item } from '../types';
import TrashIcon from './icons/TrashIcon';

interface RemindersPanelProps {
  reminders: Item[];
  subjects: Item[];
  onAddReminder: (item: Omit<Item, 'id' | 'createdAt'>) => void;
  onDeleteReminder: (id: string) => void;
}

const ReminderForm: React.FC<{ subjects: Item[], onAddReminder: (item: Omit<Item, 'id' | 'createdAt'>) => void }> = ({ subjects, onAddReminder }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [subjectId, setSubjectId] = useState('');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !subjectId || !dueDate) return;
    const subjectName = subjects.find(s => s.id === subjectId)?.title || '';
    onAddReminder({
      type: 'reminder',
      title,
      content,
      subjectId,
      subjectName,
      dueDate,
    });
    setTitle('');
    setContent('');
    setSubjectId('');
    setDueDate('');
  };

  return (
     <form onSubmit={handleSubmit} className="p-6 bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 mb-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">⏰ Novo Lembrete</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="relative">
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Título do Lembrete"
            className="w-full p-2 border border-gray-300 rounded-md text-gray-800"
            required
          />
        </div>
        <select
          value={subjectId}
          onChange={e => setSubjectId(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md text-gray-800 bg-white"
          required
        >
          <option value="">Selecione uma disciplina</option>
          {subjects.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
        </select>
        <div className="relative md:col-span-2">
          <textarea
            value={content}
            onChange={e => setContent(e.target.value)}
            placeholder="Observações (opcional)"
            className="w-full p-2 border border-gray-300 rounded-md text-gray-800"
            rows={3}
          />
        </div>
        <input
          type="date"
          value={dueDate}
          onChange={e => setDueDate(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md text-gray-800"
          required
        />
      </div>
      <button type="submit" className="mt-4 w-full md:w-auto bg-indigo-600 text-white px-4 py-2 rounded-md font-semibold hover:bg-indigo-700 transition">
        Criar Lembrete
      </button>
    </form>
  );
};

const RemindersPanel: React.FC<RemindersPanelProps> = ({ reminders, subjects, onAddReminder, onDeleteReminder }) => {
    const sortedReminders = [...reminders].sort((a,b) => new Date(a.dueDate || 0).getTime() - new Date(b.dueDate || 0).getTime());

    return (
        <div className="animate-fade-in">
            <ReminderForm subjects={subjects} onAddReminder={onAddReminder} />
            <div className="space-y-3">
            {sortedReminders.length > 0 ? sortedReminders.map(reminder => (
                <div key={reminder.id} className="p-4 rounded-lg bg-white/80 backdrop-blur-sm shadow-sm border flex items-start gap-4">
                    <div className="flex-grow">
                        <p className="font-semibold text-gray-800">{reminder.title}</p>
                        <p className="text-sm text-gray-500 whitespace-pre-wrap">{reminder.content}</p>
                         <div className="text-xs text-gray-400 mt-1 flex items-center gap-4">
                            <span>{reminder.subjectName}</span>
                            {reminder.dueDate && <span className="font-medium text-amber-600">📅 {new Date(reminder.dueDate).toLocaleDateString('pt-BR', { timeZone: 'UTC' })}</span>}
                        </div>
                    </div>
                     <button onClick={() => onDeleteReminder(reminder.id)} className="text-gray-400 hover:text-red-500 transition-colors flex-shrink-0">
                        <TrashIcon className="w-5 h-5" />
                    </button>
                </div>
            )) : (
                 <div className="text-center p-8 bg-white/70 rounded-xl text-gray-500">
                    Nenhum lembrete criado ainda.
                </div>
            )}
            </div>
        </div>
    );
};

export default RemindersPanel;