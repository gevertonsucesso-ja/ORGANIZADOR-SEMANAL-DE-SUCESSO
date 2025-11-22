import type { Item } from '../types';

export const initialData: Item[] = [
  {
    "id": "1763243648341",
    "type": "subject",
    "title": "CALIGRAFIA",
    "scheduleDays": ["segunda"],
    "time": "07:20",
    "links": [],
    "color": "#3b82f6",
    "createdAt": "2025-11-15T21:54:08.341Z"
  },
  {
    "id": "1763243855068",
    "type": "subject",
    "title": "Teoria Geral do PROCESSO",
    "scheduleDays": ["segunda"],
    "time": "08:20",
    "links": [],
    "color": "#10b981",
    "createdAt": "2025-11-15T21:57:35.069Z"
  },
  {
    "id": "1763254062928",
    "type": "subject",
    "title": "Teoria Geral do Direito Cívil",
    "scheduleDays": ["terca"],
    "time": "10:10",
    "links": [],
    "color": "#ef4444",
    "createdAt": "2025-11-16T00:47:42.929Z"
  },
  {
    "id": "1763254447792",
    "type": "subject",
    "title": "Fundamentos da Constituição",
    "scheduleDays": ["segunda"],
    "time": "14:00",
    "links": [],
    "color": "#f59e0b",
    "createdAt": "2025-11-16T00:54:07.796Z"
  },
   {
    "id": "4",
    "type": "subject",
    "title": "Planejamento Semanal",
    "scheduleDays": ["domingo"],
    "time": "20:00",
    "links": [],
    "color": "#8b5cf6",
    "createdAt": "2025-11-16T18:00:00.000Z"
  },
  {
    "id": "1",
    "type": "task",
    "title": "Resolver lista de exercícios de TGP",
    "content": "Fazer os exercícios da página 20 a 25.",
    "subjectId": "1763243855068",
    "subjectName": "Teoria Geral do PROCESSO",
    "dueDate": "2025-11-20",
    "completed": false,
    "createdAt": "2025-11-16T10:00:00.000Z"
  },
  {
    "id": "2",
    "type": "note",
    "title": "Resumo da Aula de Direito Civil",
    "content": "O professor falou sobre os princípios básicos do código civil e a importância da boa-fé objetiva.",
    "subjectId": "1763254062928",
    "subjectName": "Teoria Geral do Direito Cívil",
    "createdAt": "2025-11-16T11:00:00.000Z"
  },
   {
    "id": "3",
    "type": "reminder",
    "title": "Prova de Constituição",
    "content": "Estudar os artigos 1 a 5.",
    "subjectId": "1763254447792",
    "subjectName": "Fundamentos da Constituição",
    "dueDate": "2025-11-25",
    "createdAt": "2025-11-16T12:00:00.000Z"
  },
  {
    "id": "ql-1",
    "type": "quick-link",
    "quickLinkType": "course",
    "title": "Curso de React (Udemy)",
    "description": "Seu curso comprado sobre React",
    "url": "https://www.udemy.com",
    "icon": "⚛️",
    "createdAt": "2025-11-17T10:00:00.000Z"
  },
  {
    "id": "ql-2",
    "type": "quick-link",
    "quickLinkType": "site",
    "title": "Google Acadêmico",
    "description": "Pesquisa de artigos e publicações",
    "url": "https://scholar.google.com/",
    "icon": "🔬",
    "createdAt": "2025-11-17T11:00:00.000Z"
  }
];
