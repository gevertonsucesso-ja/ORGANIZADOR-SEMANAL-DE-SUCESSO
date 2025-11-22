import React, { useState } from 'react';
import type { Item, Link } from '../types';
import TrashIcon from './icons/TrashIcon';
import ExternalLinkIcon from './icons/ExternalLinkIcon';

interface LinkManagerModalProps {
  subject: Item;
  onClose: () => void;
  onUpdateSubject: (subject: Item) => void;
}

const linkTypes = [
  "Teams", "Meet", "Zoom", "Classroom", "Vídeo Conferência", 
  "Aula Online", "Ebook", "Audiobook", "Podcast", "Outro"
];

const LinkManagerModal: React.FC<LinkManagerModalProps> = ({ subject, onClose, onUpdateSubject }) => {
  const [linkType, setLinkType] = useState(linkTypes[0]);
  const [linkUrl, setLinkUrl] = useState('');
  const [linkName, setLinkName] = useState('');

  const handleAddLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!linkUrl.trim()) return;

    const newLink: Link = {
      id: Date.now().toString(),
      type: linkType,
      url: linkUrl.trim(),
      name: linkName.trim() || undefined,
    };
    
    const updatedSubject = {
      ...subject,
      links: [...(subject.links || []), newLink],
    };

    onUpdateSubject(updatedSubject);
    setLinkUrl('');
    setLinkName('');
  };

  const handleDeleteLink = (linkId: string) => {
     const updatedSubject = {
      ...subject,
      links: (subject.links || []).filter(link => link.id !== linkId),
    };
    onUpdateSubject(updatedSubject);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 relative animate-fade-in-up" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 text-2xl font-bold">&times;</button>
        <h2 className="text-xl font-bold text-gray-800 mb-1">Gerenciar Links</h2>
        <p className="text-gray-600 mb-4 font-semibold" style={{ color: subject.color }}>{subject.title}</p>

        <div className="space-y-2 mb-4 max-h-48 overflow-y-auto pr-2">
          {(subject.links || []).length > 0 ? (
            (subject.links || []).map(link => (
              <div key={link.id} className="flex items-center gap-2 p-2 bg-gray-100 rounded-md">
                <div className="flex-grow flex items-center gap-2">
                    <span className="font-semibold text-gray-500 text-xs w-24 text-right flex-shrink-0">{link.type}</span>
                    <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline truncate text-sm flex items-center gap-1">
                      {link.name || link.url}
                      <ExternalLinkIcon className="w-4 h-4 flex-shrink-0" />
                    </a>
                </div>
                <button onClick={() => handleDeleteLink(link.id)} className="text-gray-400 hover:text-red-500 p-1">
                  <TrashIcon className="w-4 h-4" />
                </button>
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-400 text-center py-4">Nenhum link adicionado.</p>
          )}
        </div>

        <form onSubmit={handleAddLink} className="border-t pt-4">
          <h3 className="font-semibold text-gray-700 mb-2">Adicionar Novo Link</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
             <input
              type="text"
              value={linkName}
              onChange={e => setLinkName(e.target.value)}
              placeholder="Nome do Link (Opcional)"
              className="w-full p-2 border border-gray-300 rounded-md text-gray-800"
            />
             <select value={linkType} onChange={e => setLinkType(e.target.value)} className="w-full p-2 border border-gray-300 rounded-md bg-white text-gray-800">
                {linkTypes.map(type => <option key={type} value={type}>{type}</option>)}
            </select>
            <input
              type="url"
              value={linkUrl}
              onChange={e => setLinkUrl(e.target.value)}
              placeholder="https://..."
              className="w-full p-2 border border-gray-300 rounded-md text-gray-800 sm:col-span-2"
              required
            />
          </div>
          <button type="submit" className="mt-3 w-full bg-indigo-600 text-white px-4 py-2 rounded-md font-semibold hover:bg-indigo-700 transition">
            Adicionar Link
          </button>
        </form>
      </div>
    </div>
  );
};

export default LinkManagerModal;
