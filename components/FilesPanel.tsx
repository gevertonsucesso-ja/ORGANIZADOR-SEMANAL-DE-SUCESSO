import React, { useState } from 'react';
import type { Item, StoredFile } from '../types';
import TrashIcon from './icons/TrashIcon';
import FileTextIcon from './icons/FileTextIcon';
import DownloadIcon from './icons/DownloadIcon';

interface FilesPanelProps {
    subjects: Item[];
    files: StoredFile[];
    onUpload: (file: File, subjectId: string) => void;
    onDelete: (id: number) => void;
}

const FilesPanel: React.FC<FilesPanelProps> = ({ subjects, files, onUpload, onDelete }) => {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [subjectId, setSubjectId] = useState('');
    const [error, setError] = useState('');

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setSelectedFile(e.target.files[0]);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedFile) {
            setError('Por favor, selecione um arquivo.');
            return;
        }
        if (!subjectId) {
            setError('Por favor, selecione uma disciplina.');
            return;
        }
        onUpload(selectedFile, subjectId);
        setSelectedFile(null);
        setSubjectId('');
        setError('');
        // Reset the file input
        const fileInput = document.getElementById('file-upload') as HTMLInputElement;
        if (fileInput) fileInput.value = '';
    };

    const formatBytes = (bytes: number, decimals = 2) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
    }
    
    const handleViewFile = (file: StoredFile) => {
        const url = URL.createObjectURL(file.file);
        window.open(url, '_blank');
        URL.revokeObjectURL(url);
    };

    const handleDownloadFile = (file: StoredFile) => {
        const url = URL.createObjectURL(file.file);
        const a = document.createElement('a');
        a.href = url;
        a.download = file.name;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };


    return (
        <div className="animate-fade-in">
             <form onSubmit={handleSubmit} className="p-6 bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 mb-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4">📂 Enviar Arquivo</h2>
                {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                    <input
                        id="file-upload"
                        type="file"
                        onChange={handleFileChange}
                        className="w-full text-sm text-gray-500
                                file:mr-4 file:py-2 file:px-4
                                file:rounded-full file:border-0
                                file:text-sm file:font-semibold
                                file:bg-indigo-50 file:text-indigo-700
                                hover:file:bg-indigo-100"
                    />
                     <select
                        value={subjectId}
                        onChange={e => setSubjectId(e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded-md text-gray-800 bg-white"
                        required
                    >
                        <option value="">Associar à disciplina</option>
                        {subjects.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
                    </select>
                </div>
                 <button type="submit" className="mt-4 w-full md:w-auto bg-indigo-600 text-white px-4 py-2 rounded-md font-semibold hover:bg-indigo-700 transition">
                    Salvar Arquivo
                </button>
            </form>
            
            <div className="space-y-3">
                {files.length > 0 ? files.map(file => (
                    <div key={file.id} className="p-3 rounded-lg bg-white/80 backdrop-blur-sm shadow-sm border flex items-center gap-4">
                        <FileTextIcon className="w-8 h-8 text-indigo-500 flex-shrink-0"/>
                        <div className="flex-grow">
                            <p className="font-semibold text-gray-800 truncate">{file.name}</p>
                            <div className="text-xs text-gray-500 flex items-center gap-3">
                                <span>{file.subjectName}</span>
                                <span className="font-mono">{formatBytes(file.size)}</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                           <button onClick={() => handleViewFile(file)} className="text-gray-500 hover:text-blue-600 p-1" title="Visualizar">
                                Ver
                            </button>
                             <button onClick={() => handleDownloadFile(file)} className="text-gray-500 hover:text-green-600 p-1" title="Baixar">
                                <DownloadIcon className="w-5 h-5"/>
                            </button>
                            <button onClick={() => onDelete(file.id!)} className="text-gray-400 hover:text-red-500 p-1" title="Excluir">
                                <TrashIcon className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                )) : (
                    <div className="text-center p-8 bg-white/70 rounded-xl text-gray-500">
                        Nenhum arquivo enviado ainda.
                    </div>
                )}
            </div>
        </div>
    );
};

export default FilesPanel;
