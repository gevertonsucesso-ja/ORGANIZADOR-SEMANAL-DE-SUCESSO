import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import Tabs from './components/Tabs';
import SubjectsPanel from './components/SubjectsPanel';
import TasksPanel from './components/TasksPanel';
import NotesPanel from './components/NotesPanel';
import RemindersPanel from './components/RemindersPanel';
import QuickAccessPanel from './components/QuickAccessPanel';
import CreatePanel from './components/CreatePanel';
import FilesPanel from './components/FilesPanel';
import ItemEditorModal from './components/ItemEditorModal';
import { initialData } from './data/schedule';
import type { Item, StoredFile } from './types';
import * as db from './services/db';
import { exportBackup, importBackup } from './services/backupService';

const App: React.FC = () => {
  const [allItems, setAllItems] = useState<Item[]>([]);
  const [activeTab, setActiveTab] = useState<string>('subjects');
  const [storedFiles, setStoredFiles] = useState<StoredFile[]>([]);
  const [editingItem, setEditingItem] = useState<Item | null>(null);

  useEffect(() => {
    try {
      const storedItems = localStorage.getItem('academic-dashboard-items');
      if (storedItems) {
        setAllItems(JSON.parse(storedItems));
      } else {
        setAllItems(initialData);
      }
    } catch (error) {
      console.error("Failed to load items from localStorage", error);
      setAllItems(initialData);
    }
    
    db.getFiles().then(setStoredFiles).catch(error => console.error("Failed to load files from DB", error));
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('academic-dashboard-items', JSON.stringify(allItems));
    } catch (error) {
      console.error("Failed to save items to localStorage", error);
    }
  }, [allItems]);
  
  const handleExportData = async () => {
    try {
        await exportBackup(allItems, storedFiles);
        alert('Projeto exportado com sucesso!');
    } catch (error) {
        console.error("Failed to export data", error);
        alert('Ocorreu um erro ao exportar o projeto.');
    }
  };

  const handleImportData = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!confirm('Atenção: Importar um projeto substituirá todos os dados atuais. Deseja continuar?')) {
        return;
    }

    try {
        const { items, files } = await importBackup(file);
        
        // Clear existing data
        await db.clearFiles();
        
        // Import new data
        await db.addMultipleFiles(files);
        const newDbFiles = await db.getFiles();

        setAllItems(items);
        setStoredFiles(newDbFiles);

        alert('Projeto importado com sucesso!');
    } catch (error) {
        console.error("Failed to import data", error);
        alert('Ocorreu um erro ao importar o projeto. Verifique se o arquivo está no formato correto.');
    }
  };

  const handleAddItem = (item: Omit<Item, 'id' | 'createdAt'>) => {
    const newItem: Item = {
      ...item,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setAllItems(prevItems => [...prevItems, newItem]);
  };
  
  const handleDeleteItem = (id: string) => {
    if(confirm('Tem certeza que deseja excluir este item?')) {
      setAllItems(prevItems => prevItems.filter(item => item.id !== id));
    }
  };

  const handleUpdateItem = (updatedItem: Item) => {
    setAllItems(prevItems =>
      prevItems.map(item =>
        item.id === updatedItem.id ? updatedItem : item
      )
    );
    setEditingItem(null);
  };

  const handleToggleComplete = (id: string) => {
    setAllItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const handleUploadFile = async (file: File, subjectId: string) => {
    const subjectName = allItems.find(i => i.id === subjectId)?.title || 'Sem disciplina';
    await db.addFile(file, subjectId, subjectName);
    const files = await db.getFiles();
    setStoredFiles(files);
  };

  const handleDeleteFile = async (id: number) => {
    if (confirm('Tem certeza que deseja excluir este arquivo?')) {
      await db.deleteFile(id);
      const files = await db.getFiles();
      setStoredFiles(files);
    }
  };
  
  const { subjects, tasks, notes, reminders, quickLinks } = useMemo(() => {
    const subjects = allItems.filter(item => item.type === 'subject');
    const tasks = allItems.filter(item => item.type === 'task');
    const notes = allItems.filter(item => item.type === 'note');
    const reminders = allItems.filter(item => item.type === 'reminder');
    const quickLinks = allItems.filter(item => item.type === 'quick-link');
    return { subjects, tasks, notes, reminders, quickLinks };
  }, [allItems]);

  const activeTasksCount = useMemo(() => tasks.filter(task => !task.completed).length, [tasks]);

  const renderActivePanel = () => {
    switch (activeTab) {
      case 'subjects':
        return <SubjectsPanel subjects={subjects} onAddSubject={handleAddItem} onDeleteSubject={handleDeleteItem} onUpdateSubject={handleUpdateItem} />;
      case 'tasks':
        return <TasksPanel subjects={subjects} tasks={tasks} onAddTask={handleAddItem} onDeleteTask={handleDeleteItem} onToggleComplete={handleToggleComplete} onEditTask={setEditingItem} />;
      case 'notes':
        return <NotesPanel subjects={subjects} notes={notes} onAddNote={handleAddItem} onDeleteNote={handleDeleteItem} onEditNote={setEditingItem} />;
      case 'reminders':
         return <RemindersPanel subjects={subjects} reminders={reminders} onAddReminder={handleAddItem} onDeleteReminder={handleDeleteItem} />;
      case 'quick-access':
        return <QuickAccessPanel quickLinks={quickLinks} onAddLink={handleAddItem} onDeleteLink={handleDeleteItem} />;
      case 'create':
        return <CreatePanel />;
      case 'files':
        return <FilesPanel subjects={subjects} files={storedFiles} onUpload={handleUploadFile} onDelete={handleDeleteFile} />;
      default:
        return null;
    }
  };

  return (
    <div className="app-container max-w-7xl mx-auto p-3 sm:p-5">
      <Header 
        taskCount={activeTasksCount}
        noteCount={notes.length}
        subjectCount={subjects.length}
        onExport={handleExportData}
        onImport={handleImportData}
      />
      <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="mt-6">
        {renderActivePanel()}
      </div>

      {editingItem && (
        <ItemEditorModal
          item={editingItem}
          onClose={() => setEditingItem(null)}
          onSave={handleUpdateItem}
        />
      )}
    </div>
  );
};

export default App;