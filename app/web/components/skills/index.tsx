'use client';

import { SectionHeader } from '@/app/web/components/sectionHeader';
import './skills.scss';
import { techGroups } from '@/app/web/components/skills/support';

export const Skills = () => {
  return (
    <section id="skills" className="section-pad">
      <div className="section-container">
        <SectionHeader title="기술 스택" />

        <div
          className="border-glow"
          style={{
            background: 'var(--bg-card)',
            borderRadius: '8px',
            padding: '28px',
          }}
        >
          <div className={'tech-groups'}>
            {techGroups.map((group) => (
              <div key={group.category} className={'tech-group'}>
                <span className={'tech-group_label'}>{group.category}</span>
                <div className={'tech-tags'}>
                  {group.tags.map((tag) => (
                    <span key={tag} className="tech-badge">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
