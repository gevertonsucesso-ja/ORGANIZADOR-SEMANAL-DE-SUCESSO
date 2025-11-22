import React, { useState } from 'react';
import type { Item } from '../types';

interface ItemEditorModalProps {
  item: Item;
  onClose: () => void;
  onSave: (item: Item) => void;
}

const ItemEditorModal: React.FC<ItemEditorModalProps> = ({ item, onClose, onSave }) => {
  const [title, setTitle] = useState(item.title);
  const [content, setContent] = useState(item.content || '');
  
  const handleSave = () => {
    onSave({ ...item, title, content });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 relative animate-fade-in-up" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 text-2xl font-bold">&times;</button>
        <h2 className="text-xl font-bold text-gray-800 mb-4">Editar Item</h2>

        <div className="space-y-4">
          <div className="relative">
            <label className="text-sm font-medium text-gray-700">Título</label>
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="w-full p-2 mt-1 border border-gray-300 rounded-md text-gray-800"
            />
          </div>
          <div className="relative">
            <label className="text-sm font-medium text-gray-700">Conteúdo</label>
            <textarea
              value={content}
              onChange={e => setContent(e.target.value)}
              rows={6}
              className="w-full p-2 mt-1 border border-gray-300 rounded-md text-gray-800"
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 rounded-md font-semibold text-gray-700 hover:bg-gray-300">Cancelar</button>
          <button type="button" onClick={handleSave} className="px-4 py-2 bg-indigo-600 text-white rounded-md font-semibold hover:bg-indigo-700">Salvar</button>
        </div>
      </div>
    </div>
  );
};

export default ItemEditorModal;