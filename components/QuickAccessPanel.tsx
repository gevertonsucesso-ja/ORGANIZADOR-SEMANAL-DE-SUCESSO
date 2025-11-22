import React, { useState } from 'react';
import type { Item } from '../types';
import TrashIcon from './icons/TrashIcon';

interface QuickLinkCardProps {
  item: Item;
  onDelete?: (id: string) => void;
}

const QuickLinkCard: React.FC<QuickLinkCardProps> = ({ item, onDelete }) => {
  const typeStyles = {
    tv: 'border-blue-500 hover:bg-blue-50',
    course: 'border-green-500 hover:bg-green-50',
    site: 'border-purple-500 hover:bg-purple-50',
  };
  const isCustom = !!onDelete;

  return (
    <div className={`relative bg-white rounded-xl p-5 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col items-center border-l-4 ${typeStyles[item.quickLinkType || 'site']}`}>
      {isCustom && (
        <button onClick={() => onDelete(item.id)} className="absolute top-2 right-2 p-1 text-gray-400 hover:text-red-500">
          <TrashIcon className="w-4 h-4" />
        </button>
      )}
      <a 
        href={item.url} 
        target="_blank" 
        rel="noopener noreferrer" 
        className="flex flex-col items-center flex-grow w-full"
      >
        <div className="text-4xl mb-3">{item.icon}</div>
        <h3 className="font-bold text-gray-800">{item.title}</h3>
        <p className="text-sm text-gray-500 mt-1 flex-grow">{item.description}</p>
      </a>
    </div>
  );
};


interface AddLinkFormProps {
  type: 'course' | 'site';
  onAddLink: (item: Omit<Item, 'id' | 'createdAt'>) => void;
  onClose: () => void;
}

const AddLinkForm: React.FC<AddLinkFormProps> = ({ type, onAddLink, onClose }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [url, setUrl] = useState('');
  const [icon, setIcon] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !url) return;
    onAddLink({
      type: 'quick-link',
      quickLinkType: type,
      title,
      description,
      url,
      icon: icon || (type === 'course' ? '📚' : '🌐'),
    });
    onClose();
  };
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4" onClick={onClose}>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md animate-fade-in-up" onClick={e => e.stopPropagation()}>
        <h3 className="font-bold text-lg mb-4 text-gray-800">Adicionar Novo {type === 'course' ? 'Curso' : 'Site'}</h3>
        <div className="space-y-3">
          <input type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="Título" className="w-full p-2 border rounded" required/>
          <input type="text" value={description} onChange={e => setDescription(e.target.value)} placeholder="Descrição" className="w-full p-2 border rounded" />
          <input type="url" value={url} onChange={e => setUrl(e.target.value)} placeholder="URL (https://...)" className="w-full p-2 border rounded" required/>
          <input type="text" value={icon} onChange={e => setIcon(e.target.value)} placeholder="Ícone (emoji)" className="w-full p-2 border rounded" />
        </div>
        <div className="flex justify-end gap-3 mt-4">
          <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 rounded-md">Cancelar</button>
          <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md">Adicionar</button>
        </div>
      </form>
    </div>
  );
};


const staticLinks = {
  tv: [
    { id: 'tv1', type: 'quick-link', quickLinkType: 'tv', title: 'Rádio e TV Justiça', description: 'Canal oficial da TV Justiça', url: 'https://radioetvjustica.jus.br/', icon: '📺' },
    { id: 'tv2', type: 'quick-link', quickLinkType: 'tv', title: 'TV Canção Nova', description: 'Programação católica 24h', url: 'https://www.youtube.com/watch?v=n2_SDBST93A', icon: '🕊️' },
    { id: 'tv3', type: 'quick-link', quickLinkType: 'tv', title: 'TV Cultura', description: 'Programação educativa', url: 'https://cultura.uol.com.br/aovivo/', icon: '🎭' },
  ],
  course: [
    { id: 'c1', type: 'quick-link', quickLinkType: 'course', title: 'Curso de Violão', description: 'Aprenda a tocar do zero', url: 'https://www.youtube.com/results?search_query=curso+violao+completo', icon: '🎸' },
    { id: 'c2', type: 'quick-link', quickLinkType: 'course', title: 'Educação Empreendedora', description: 'Sebrae para estudantes', url: 'https://sebrae.com.br/sites/PortalSebrae/educacaoempreendedora/estudantes', icon: '💼' },
  ],
  site: [
    { id: 's1', type: 'quick-link', quickLinkType: 'site', title: 'Site TV Justiça', description: 'Conselho Nacional de Justiça', url: 'https://www.cnj.jus.br/', icon: '⚖️' },
    { id: 's2', type: 'quick-link', quickLinkType: 'site', title: 'Revista O Milite', description: 'Acervo completo da revista', url: 'https://materiais.miliciadaimaculada.org.br/acervo-revista-o-milite', icon: '📖' },
  ]
};

interface QuickAccessPanelProps {
  quickLinks: Item[];
  onAddLink: (item: Omit<Item, 'id' | 'createdAt'>) => void;
  onDeleteLink: (id: string) => void;
}

const QuickAccessPanel: React.FC<QuickAccessPanelProps> = ({ quickLinks, onAddLink, onDeleteLink }) => {
  const [showCourseForm, setShowCourseForm] = useState(false);
  const [showSiteForm, setShowSiteForm] = useState(false);
  
  const userCourses = quickLinks.filter(ql => ql.quickLinkType === 'course');
  const userSites = quickLinks.filter(ql => ql.quickLinkType === 'site');

  return (
    <div className="space-y-8 animate-fade-in">
      <section className="content-card bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200/50">
        <h2 className="text-xl font-bold text-gray-800 mb-4">📺 Canais de TV</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {staticLinks.tv.map(item => <QuickLinkCard key={item.id} item={item as Item} />)}
        </div>
      </section>
      <section className="content-card bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200/50">
        <h2 className="text-xl font-bold text-gray-800 mb-4">🎓 Cursos Online</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {staticLinks.course.map(item => <QuickLinkCard key={item.id} item={item as Item} />)}
          {userCourses.map(item => <QuickLinkCard key={item.id} item={item} onDelete={onDeleteLink} />)}
          <button onClick={() => setShowCourseForm(true)} className="bg-gray-100 hover:bg-gray-200 border-2 border-dashed border-gray-300 rounded-xl p-5 text-center shadow-sm transition-all duration-300 flex flex-col items-center justify-center">
            <div className="text-4xl mb-3">➕</div>
            <h3 className="font-bold text-gray-600">Adicionar Novo Curso</h3>
          </button>
        </div>
      </section>
       <section className="content-card bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200/50">
        <h2 className="text-xl font-bold text-gray-800 mb-4">🌐 Sites Úteis</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {staticLinks.site.map(item => <QuickLinkCard key={item.id} item={item as Item} />)}
          {userSites.map(item => <QuickLinkCard key={item.id} item={item} onDelete={onDeleteLink} />)}
          <button onClick={() => setShowSiteForm(true)} className="bg-gray-100 hover:bg-gray-200 border-2 border-dashed border-gray-300 rounded-xl p-5 text-center shadow-sm transition-all duration-300 flex flex-col items-center justify-center">
            <div className="text-4xl mb-3">➕</div>
            <h3 className="font-bold text-gray-600">Adicionar Novo Site</h3>
          </button>
        </div>
      </section>
      {showCourseForm && <AddLinkForm type="course" onAddLink={onAddLink} onClose={() => setShowCourseForm(false)} />}
      {showSiteForm && <AddLinkForm type="site" onAddLink={onAddLink} onClose={() => setShowSiteForm(false)} />}
    </div>
  );
};

export default QuickAccessPanel;
