export const API_BASE_URL = 'https://caminho-do-codigo.onrender.com/api';

interface CategoryGroup {
  name: string;
  items: string[];
}

export const CATEGORY_GROUPS: CategoryGroup[] = [
    { 
        name: 'Início', 
        items: ['Todos'] 
    },
    { 
        name: 'Front-end', 
        items: ['React', 'Angular'] 
    },
    {
        name: 'Back-end',
        items: ['Python']
    }
];
