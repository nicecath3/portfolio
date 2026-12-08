import { projectType } from '@/app/web/components/project/support';

interface propsType {
  project: projectType;
}

export const ProjectCard = (props: propsType) => {
  const { project } = props;

  return (
    <div className="border-glow project_card">
      <h3 className="project_title">{project.title}</h3>

      <ul className="project_desc_list">
        {project.description.map((text, tIdx) => (
          <li className="project_desc" key={tIdx}>
            <span className="project_desc__check">✓</span>
            {text}
          </li>
        ))}
      </ul>

      <div className="tech-tags tech-tags--quiet project_tags">
        {project.stack.map((tech) => (
          <span key={tech} className="tech-badge">
            {tech}
          </span>
        ))}
      </div>

      <div className="project_links">
        {!!project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="project_link_github"
          >
            <span>⌥</span> GitHub
          </a>
        )}

        {!!project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="project_link_live"
          >
            <span>↗</span> Live
          </a>
        )}
      </div>
    </div>
  );
};
