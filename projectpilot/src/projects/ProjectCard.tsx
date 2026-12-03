import { Project } from './Project';

function formatHotelDescription(hotelDescription: string): string {
  return hotelDescription.substring(0, 60) + '...';
}

interface ProjectCardProps {
  project: Project;
  onEdit: (project: Project) => void;
}

function ProjectCard(props: ProjectCardProps) {
  const { project,
    onEdit
   } = props;
  const handleEditClick = (projectBeingEdited: Project) => {
    onEdit(projectBeingEdited);
  };
  return (
    <div className="card">
      <img src={project.imageUrl} alt={project.hotelName} />
      <section className="section dark">
        <h5 className="strong">
          <strong>{project.hotelName}</strong>
        </h5>
        <p>{formatHotelDescription(project.hotelDescription)}</p>
        <p>Pax : {project.pax}</p>
        <p>Start : {project.startDate.toLocaleDateString()}</p>
        <p>End : {project.endDate.toLocaleDateString()}</p>
        <p>Per night : {project.pricePerNight.toLocaleString()}</p>
        <button className=" bordered"
          onClick={() => {
            handleEditClick(project);
          }}
          >
          <span className="icon-edit "></span>
          Edit
        </button>
      </section>
    </div>
  );
}

export default ProjectCard;