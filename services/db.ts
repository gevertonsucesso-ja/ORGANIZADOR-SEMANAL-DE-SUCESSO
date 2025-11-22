import { openDB, DBSchema } from 'idb';
import type { StoredFile } from '../types';

const DB_NAME = 'academic-files-db';
const STORE_NAME = 'files';
const DB_VERSION = 1;

interface MyDB extends DBSchema {
  [STORE_NAME]: {
    key: number;
    value: StoredFile;
    indexes: { 'subjectId': string };
  };
}

const dbPromise = openDB<MyDB>(DB_NAME, DB_VERSION, {
  upgrade(db) {
    const store = db.createObjectStore(STORE_NAME, {
      keyPath: 'id',
      autoIncrement: true,
    });
    store.createIndex('subjectId', 'subjectId');
  },
});

export async function addFile(file: File, subjectId: string, subjectName: string): Promise<void> {
  const db = await dbPromise;
  const newFile: StoredFile = {
    name: file.name,
    type: file.type,
    size: file.size,
    subjectId,
    subjectName,
    file,
    createdAt: new Date().toISOString(),
  };
  await db.add(STORE_NAME, newFile);
}

export async function addMultipleFiles(files: StoredFile[]): Promise<void> {
    const db = await dbPromise;
    const tx = db.transaction(STORE_NAME, 'readwrite');
    await Promise.all(files.map(file => tx.store.add(file)));
    await tx.done;
}

export async function getFiles(): Promise<StoredFile[]> {
  const db = await dbPromise;
  return db.getAll(STORE_NAME);
}

export async function deleteFile(id: number): Promise<void> {
  const db = await dbPromise;
  await db.delete(STORE_NAME, id);
}

export async function clearFiles(): Promise<void> {
    const db = await dbPromise;
    await db.clear(STORE_NAME);
}