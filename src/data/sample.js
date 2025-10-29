import { v4 as uuid } from 'uuid';

const today = new Date();
const inMinutes = (m)=>{
  const d = new Date(today.getTime() + m*60000);
  return d.toISOString().slice(0,10);
};

export const sampleProjects = [
  {
    id: uuid(),
    name: 'Website Revamp',
    description: 'Marketing site redesign with new brand theme',
    tasks: [
      { id: uuid(), title: 'Create wireframes', status: 'todo', priority: 'high', dueDate: inMinutes(60) },
      { id: uuid(), title: 'Landing page copy', status: 'inprogress', priority: 'medium', dueDate: inMinutes(1440) },
      { id: uuid(), title: 'Hero illustration', status: 'todo', priority: 'low' },
      { id: uuid(), title: 'QA & Lighthouse audit', status: 'done', priority: 'medium' },
    ]
  },
  {
    id: uuid(),
    name: 'Mobile App MVP',
    description: 'Basic task app features for iOS & Android',
    tasks: [
      { id: uuid(), title: 'Auth screens', status: 'done', priority: 'high' },
      { id: uuid(), title: 'Sync engine', status: 'inprogress', priority: 'high', dueDate: inMinutes(120) },
      { id: uuid(), title: 'Push notifications', status: 'todo', priority: 'medium', dueDate: inMinutes(30) },
    ]
  }
];
