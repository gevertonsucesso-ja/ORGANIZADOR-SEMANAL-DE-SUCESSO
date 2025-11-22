import type { Item, StoredFile } from '../types';

const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = error => reject(error);
    });
};

const base64ToFile = (base64: string, name: string, type: string): File => {
    const byteCharacters = atob(base64.split(',')[1]);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type });
    return new File([blob], name, { type });
};


export const exportBackup = async (items: Item[], files: StoredFile[]): Promise<void> => {
    const filesForExport = await Promise.all(files.map(async (storedFile) => {
        const base64 = await fileToBase64(storedFile.file);
        return {
            name: storedFile.name,
            type: storedFile.type,
            size: storedFile.size,
            subjectId: storedFile.subjectId,
            subjectName: storedFile.subjectName,
            createdAt: storedFile.createdAt,
            base64: base64,
        };
    }));

    const backupData = {
        items: items,
        files: filesForExport,
    };

    const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `organizador-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
};

interface BackupData {
    items: Item[];
    files: {
        name: string;
        type: string;
        size: number;
        subjectId: string;
        subjectName: string;
        createdAt: string;
        base64: string;
    }[];
}

export const importBackup = (file: File): Promise<{ items: Item[], files: StoredFile[] }> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsText(file);
        reader.onload = () => {
            try {
                const data = JSON.parse(reader.result as string) as BackupData;
                
                if (!data.items || !data.files) {
                    throw new Error('Arquivo de backup inválido.');
                }
                
                const filesToStore: StoredFile[] = data.files.map(fileData => {
                    const fileObject = base64ToFile(fileData.base64, fileData.name, fileData.type);
                    return {
                        ...fileData,
                        file: fileObject
                    };
                });
                
                resolve({ items: data.items, files: filesToStore });

            } catch (error) {
                reject(error);
            }
        };
        reader.onerror = error => reject(error);
    });
};
