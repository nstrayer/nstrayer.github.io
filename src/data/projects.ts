import projectsData from './projects.json';

export type Project = (typeof projectsData)[number];
export const PROJECTS = projectsData;

export function projectById(id: string) {
  const project = PROJECTS.find(entry => entry.id === id);
  if (!project) throw new Error(`Missing project: ${id}`);
  return project;
}
