import React, { useState } from 'react';
import type { Item } from '../types';
import TrashIcon from './icons/TrashIcon';
import EditIcon from './icons/EditIcon';


interface NotesPanelProps {
  notes: Item[];
  subjects: Item[];
  onAddNote: (item: Omit<Item, 'id' | 'createdAt'>) => void;
  onDeleteNote: (id: string) => void;
  onEditNote: (item: Item) => void;
}

const NoteForm: React.FC<{ subjects: Item[], onAddNote: (item: Omit<Item, 'id' | 'createdAt'>) => void }> = ({ subjects, onAddNote }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [subjectId, setSubjectId] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim() || !subjectId) return;
    const subjectName = subjects.find(s => s.id === subjectId)?.title || '';
    onAddNote({
      type: 'note',
      title,
      content,
      subjectId,
      subjectName,
    });
    setTitle('');
    setContent('');
    setSubjectId('');
  };
  
  return (
    <form onSubmit={handleSubmit} className="p-6 bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 mb-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">📝 Nova Anotação</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="relative">
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Título da Anotação"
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
            placeholder="Conteúdo da anotação..."
            className="w-full p-2 border border-gray-300 rounded-md text-gray-800"
            rows={4}
            required
          />
        </div>
      </div>
      <button type="submit" className="mt-4 w-full md:w-auto bg-indigo-600 text-white px-4 py-2 rounded-md font-semibold hover:bg-indigo-700 transition">
        Salvar Anotação
      </button>
    </form>
  );
};

const NotesPanel: React.FC<NotesPanelProps> = ({ notes, subjects, onAddNote, onDeleteNote, onEditNote }) => {
    const sortedNotes = [...notes].sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return (
        <div className="animate-fade-in">
            <NoteForm subjects={subjects} onAddNote={onAddNote} />
            <div className="space-y-3">
            {sortedNotes.length > 0 ? sortedNotes.map(note => (
                <div key={note.id} className="p-4 rounded-lg bg-white/80 backdrop-blur-sm shadow-sm border flex items-start gap-4">
                    <div className="flex-grow">
                        <h3 className="font-bold text-gray-800">{note.title}</h3>
                        <p className="text-sm text-gray-600 whitespace-pre-wrap">{note.content}</p>
                        <p className="text-xs text-gray-400 mt-2">{note.subjectName}</p>
                    </div>
                    <button onClick={() => onEditNote(note)} className="text-gray-400 hover:text-blue-500 transition-colors flex-shrink-0">
                        <EditIcon className="w-5 h-5" />
                    </button>
                    <button onClick={() => onDeleteNote(note.id)} className="text-gray-400 hover:text-red-500 transition-colors flex-shrink-0">
                        <TrashIcon className="w-5 h-5" />
                    </button>
                </div>
            )) : (
                 <div className="text-center p-8 bg-white/70 rounded-xl text-gray-500">
                    Nenhuma anotação criada ainda.
                </div>
            )}
            </div>
        </div>
    );
};

export default NotesPanel;