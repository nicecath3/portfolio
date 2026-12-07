import { SectionHeader } from '../sectionHeader';
import './experience.scss';
import {
  experiences,
  experienceType,
} from '@/app/web/components/experience/support';
import { ExperienceCard } from '@/app/web/components/experience/experienceCard';

export const Experience = () => {
  return (
    <section id="experience" className="section-pad section-pad--alt">
      <div className="section-container">
        <SectionHeader title="경력" />
        <p className="experience-note">
          사내 보안 정책상 라이브 데모·저장소 링크는 제공하지 않으며, 실제
          화면 캡처로 결과물을 확인하실 수 있습니다.
        </p>
        <div className="experience-list">
          {experiences.map((exp: experienceType) => (
            <ExperienceCard key={exp.id} exp={exp} />
          ))}
        </div>
      </div>
    </section>
  );
};
