import { Project } from './Project';
import type { SyntheticEvent } from 'react';

interface ProjectFormProps {
  project: Project;
  onSave: (project: Project) => void;
  onCancel: () => void;
}

function ProjectForm({ project, onSave, onCancel }: ProjectFormProps) {
  const handleSubmit = (event: SyntheticEvent) => {
    event.preventDefault();
    onSave(
      new Project({
        hotelName: project.hotelName,
        hotelDescription: project.hotelDescription,
      })
    );
  };
return (
    <form className="input-group vertical"
      onSubmit={handleSubmit}
    >
      <h3>{project.hotelName}</h3>
      <p>{project.hotelDescription}</p>
      <label htmlFor="pax">Pax</label>
      <input type="number" name="pax" placeholder="enter pax" />
      <label htmlFor="startDate">Start Date</label>
      <input type="date" name="startDate" placeholder="enter start date" />
      <label htmlFor="endDate">End Date</label>
      <input type="date" name="endDate" placeholder="enter end date" />
      <label htmlFor="pricePerNight">Price Per Night</label>
      <input type="number" name="pricePerNight" placeholder="enter price per night" />
      <label htmlFor="isPaid">Paid?</label>
      <input type="checkbox" name="isPaid" />
      <div className="input-group">
        <button className="primary bordered medium">Save</button>
        <span />
        <button type="button" className="bordered medium"
        onClick={onCancel}>
          cancel
        </button>
      </div>
    </form>
  );
}

export default ProjectForm;