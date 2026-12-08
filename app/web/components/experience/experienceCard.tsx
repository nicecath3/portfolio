'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  experienceProject,
  experienceType,
} from '@/app/web/components/experience/support';
import { Lightbox } from '@/app/web/components/experience/lightbox';

interface propsType {
  exp: experienceType;
}

const statSplitRegex = /(\d+(?:[.,]\d+)?%)/g;
const statTestRegex = /^\d+(?:[.,]\d+)?%$/;

const renderWithStats = (text: string) => {
  return text.split(statSplitRegex).map((part, idx) =>
    statTestRegex.test(part) ? (
      <span key={idx} className="stat-chip">
        {part}
      </span>
    ) : (
      part
    ),
  );
};

const THUMB_PREVIEW_COUNT = 4;

export const ExperienceCard = (props: propsType) => {
  const { exp } = props;
  const projects = experienceProject.filter((f) => f.id === exp.id);
  const [lightbox, setLightbox] = useState<{
    images: string[];
    title: string;
    index: number;
  } | null>(null);

  return (
    <div className="experience-card border-glow">
      <div className="experience-card__meta">
        <span className="experience-card__type">{exp.type}</span>
      </div>

      <div className="experience-card__body">
        <div className="experience-card__header">
          <h3 className="experience-card__company">{exp.company}</h3>
          <span className="experience-card__period">{exp.period}</span>
        </div>

        <div className="experience-card__projects">
          {projects.map((project, pIdx) => {
            const hasShots = !!project.screenshots?.length;

            return (
              <div className="experience-ticket" key={pIdx}>
                <h4 className="experience-ticket__name">{project.name}</h4>

                <ul className="experience-ticket__tasks">
                  {project.tasks.map((task) => (
                    <li key={task} className="experience-ticket__task">
                      <span className="experience-ticket__check">✓</span>
                      <span>{renderWithStats(task)}</span>
                    </li>
                  ))}
                </ul>

                <div className="tech-tags tech-tags--quiet experience-ticket__tags">
                  {project.stack.map((tech) => (
                    <span key={tech} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>

                {hasShots && (
                  <div className="experience-ticket__shots">
                    {project.screenshots!
                      .slice(0, THUMB_PREVIEW_COUNT)
                      .map((src, sIdx) => {
                        const remaining =
                          project.screenshots!.length - THUMB_PREVIEW_COUNT;
                        const isLastVisible =
                          sIdx === THUMB_PREVIEW_COUNT - 1 && remaining > 0;

                        return (
                          <button
                            type="button"
                            key={src}
                            className="experience-ticket__shot"
                            aria-label={
                              isLastVisible
                                ? `${project.name} 화면 캡처 ${remaining}장 더보기`
                                : undefined
                            }
                            onClick={() =>
                              setLightbox({
                                images: project.screenshots!,
                                title: project.name,
                                index: sIdx,
                              })
                            }
                          >
                            <Image
                              src={src}
                              alt={`${project.name} 화면 캡처`}
                              fill
                              sizes="(max-width: 640px) 25vw, 150px"
                              loading={pIdx === 0 && sIdx === 0 ? 'eager' : 'lazy'}
                            />
                            {isLastVisible && (
                              <span className="experience-ticket__shot-more">
                                +{remaining}
                              </span>
                            )}
                          </button>
                        );
                      })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {lightbox && (
        <Lightbox
          images={lightbox.images}
          index={lightbox.index}
          title={lightbox.title}
          onClose={() => setLightbox(null)}
          onNavigate={(nextIndex) =>
            setLightbox((prev) => (prev ? { ...prev, index: nextIndex } : prev))
          }
        />
      )}
    </div>
  );
};
