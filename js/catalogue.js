window.LEARNSPHERE_CATALOGUE = {
  programmes: [{ id: 'cambridge-igcse', name: 'Cambridge IGCSE', status: 'starter' }],
  levels: [
    { id: 'igcse-1', name: 'IGCSE 1', detail: 'First part of the IGCSE course' },
    { id: 'igcse-2', name: 'IGCSE 2', detail: 'Second part of the IGCSE course' }
  ],
  subjects: [
    { id: 'biology', name: 'Biology', icon: '⌁', status: 'starter', summary: 'Explore living systems through clear explanations and diagrams.' },
    { id: 'chemistry', name: 'Chemistry', icon: '◌', status: 'planned', summary: 'Subject pathway planned; starter lessons are not ready yet.' },
    { id: 'physics', name: 'Physics', icon: '⚛', status: 'planned', summary: 'Subject pathway planned; starter lessons are not ready yet.' },
    { id: 'mathematics', name: 'Mathematics', icon: '∑', status: 'planned', summary: 'Subject pathway planned; starter lessons are not ready yet.' },
    { id: 'computer-science', name: 'Computer Science', icon: '</>', status: 'planned', summary: 'Subject pathway planned; starter lessons are not ready yet.' },
    { id: 'economics', name: 'Economics', icon: '↗', status: 'planned', summary: 'Subject pathway planned; starter lessons are not ready yet.' },
    { id: 'commerce', name: 'Commerce', icon: '◈', status: 'planned', summary: 'Subject pathway planned; starter lessons are not ready yet.' },
    { id: 'english-language', name: 'English Language', icon: 'Aa', status: 'planned', summary: 'Subject pathway planned; starter lessons are not ready yet.' }
  ],
  chapters: [
    { id: 'cells', subjectId: 'biology', name: 'Cells and organisation', detail: 'Cell structures and what they do' },
    { id: 'plant-transport', subjectId: 'biology', name: 'Plant transport', detail: 'How water moves through a plant' }
  ],
  lessons: [
    { id: 'cell-structures', chapterId: 'cells', name: 'A cell as a working system', duration: '6 min', summary: 'Connect key cell structures to the jobs they perform.' },
    { id: 'water-through-plants', chapterId: 'plant-transport', name: 'How water travels through a plant', duration: '7 min', summary: 'Follow water from the roots to the leaves.' }
  ]
};
