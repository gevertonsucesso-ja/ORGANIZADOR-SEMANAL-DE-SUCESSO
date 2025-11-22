import React, { useState } from 'react';
import type { Item } from '../types';
import TrashIcon from './icons/TrashIcon';
import EditIcon from './icons/EditIcon';

interface TasksPanelProps {
  tasks: Item[];
  subjects: Item[];
  onAddTask: (item: Omit<Item, 'id' | 'createdAt'>) => void;
  onDeleteTask: (id: string) => void;
  onToggleComplete: (id: string) => void;
  onEditTask: (item: Item) => void;
}

const TaskForm: React.FC<{ subjects: Item[], onAddTask: (item: Omit<Item, 'id' | 'createdAt'>) => void }> = ({ subjects, onAddTask }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [subjectId, setSubjectId] = useState('');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !subjectId) return;
    const subjectName = subjects.find(s => s.id === subjectId)?.title || '';
    onAddTask({
      type: 'task',
      title,
      content,
      subjectId,
      subjectName,
      dueDate,
      completed: false,
    });
    setTitle('');
    setContent('');
    setSubjectId('');
    setDueDate('');
  };

  return (
     <form onSubmit={handleSubmit} className="p-6 bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 mb-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">➕ Nova Tarefa</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="relative">
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Título da Tarefa"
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
            placeholder="Descrição (opcional)"
            className="w-full p-2 border border-gray-300 rounded-md text-gray-800"
            rows={3}
          />
        </div>
        <input
          type="date"
          value={dueDate}
          onChange={e => setDueDate(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md text-gray-800"
        />
      </div>
      <button type="submit" className="mt-4 w-full md:w-auto bg-indigo-600 text-white px-4 py-2 rounded-md font-semibold hover:bg-indigo-700 transition">
        Adicionar Tarefa
      </button>
    </form>
  );
};

const TasksPanel: React.FC<TasksPanelProps> = ({ tasks, subjects, onAddTask, onDeleteTask, onToggleComplete, onEditTask }) => {
    const sortedTasks = [...tasks].sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return (
        <div className="animate-fade-in">
            <TaskForm subjects={subjects} onAddTask={onAddTask} />
            <div className="space-y-3">
            {sortedTasks.length > 0 ? sortedTasks.map(task => (
                <div key={task.id} className={`p-4 rounded-lg flex items-center gap-4 bg-white/80 backdrop-blur-sm shadow-sm border transition-opacity ${task.completed ? 'opacity-60' : 'opacity-100'}`}>
                    <input 
                        type="checkbox" 
                        checked={task.completed} 
                        onChange={() => onToggleComplete(task.id)}
                        className="h-5 w-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer flex-shrink-0"
                    />
                    <div className="flex-grow">
                        <p className={`font-semibold text-gray-800 ${task.completed ? 'line-through' : ''}`}>{task.title}</p>
                        <p className="text-sm text-gray-500 whitespace-pre-wrap">{task.content}</p>
                        <div className="text-xs text-gray-400 mt-1 flex items-center gap-4">
                            <span>{task.subjectName}</span>
                            {task.dueDate && <span>📅 {new Date(task.dueDate).toLocaleDateString('pt-BR', { timeZone: 'UTC' })}</span>}
                        </div>
                    </div>
                    <button onClick={() => onEditTask(task)} className="text-gray-400 hover:text-blue-500 transition-colors flex-shrink-0">
                        <EditIcon className="w-5 h-5" />
                    </button>
                    <button onClick={() => onDeleteTask(task.id)} className="text-gray-400 hover:text-red-500 transition-colors flex-shrink-0">
                        <TrashIcon className="w-5 h-5" />
                    </button>
                </div>
            )) : (
                <div className="text-center p-8 bg-white/70 rounded-xl text-gray-500">
                    Nenhuma tarefa criada ainda.
                </div>
            )}
            </div>
        </div>
    );
};

export default TasksPanel;