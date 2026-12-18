// Each row describes one project and the interests it connects to.
export const interests = ['AI agents', 'Visualization', 'Statistics', 'Reporting'] as const;
export const connections: { id: string; project: string; topics: (typeof interests)[number][] }[] = [
  { id: 'braids', project: 'Braids', topics: ['AI agents', 'Visualization'] },
  { id: 'positron', project: 'Positron', topics: ['AI agents', 'Visualization'] },
  { id: 'phewas', project: 'PheWAS-ME', topics: ['Visualization', 'Statistics'] },
  { id: 'wildfires', project: 'Wildfires', topics: ['Visualization', 'Statistics', 'Reporting'] },
  { id: 'migration', project: 'Student migration', topics: ['Visualization', 'Reporting'] },
];
