import { MOCK_PROJECTS } from './MockProjects';
import ProjectList from './ProjectList';
import { Project } from './Project';

function ProjectsPage() {
  const saveProject = (project: Project) => {
    //console.log('Saving project: ', project);
    console.log('Hello from ProjectsPage, saving project: ', project);
  };

  return (
   <>
      <h1>Hotels</h1>
      <ProjectList
        onSave={saveProject}
        projects={MOCK_PROJECTS} />
   </>
  );
}

export default ProjectsPage;