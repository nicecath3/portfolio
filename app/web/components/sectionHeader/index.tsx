import './sectionHeader.scss';

interface propsType {
  title: string;
}

export const SectionHeader = (props: propsType) => {
  const { title } = props;

  return (
    <div className="section_header">
      <span className="section_header_kicker">BOARD</span>
      <h2 className="section_title">{title}</h2>
      <div className="line-accent" />
    </div>
  );
};
