import React from "react";
import styled, { keyframes } from "styled-components";
import { Briefcase } from "lucide-react";

const rise = keyframes`
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const pulseDot = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(34, 211, 238, 0.7);
  }
  70% {
    box-shadow: 0 0 0 8px rgba(34, 211, 238, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(34, 211, 238, 0);
  }
`;

const ExperienceBlock = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  animation: ${rise} 0.45s ease;
`;

const RoleBannerPill = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
  padding: 8px 18px;
  border-radius: 999px;
  background: rgba(17, 25, 40, 0.83);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.24);
  font-size: 13px;
  color: ${({ theme }) => theme.text_secondary};
  text-align: center;

  @media (max-width: 640px) {
    font-size: 12px;
    padding: 8px 14px;
    border-radius: 14px;
  }
`;

const LiveDot = styled.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: #22d3ee;
  animation: ${pulseDot} 2s infinite;
  flex-shrink: 0;
`;

const RoleStrong = styled.span`
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
`;

const Separator = styled.span`
  color: rgba(177, 178, 179, 0.45);
`;

const DateHighlight = styled.span`
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 12px;
  font-weight: 600;
  color: #22d3ee;
`;

const Summary = styled.p`
  font-size: 14.5px;
  line-height: 1.6;
  text-align: center;
  max-width: 760px;
  color: ${({ theme }) => theme.text_secondary};
  margin: 0 0 6px;

  @media (max-width: 640px) {
    font-size: 13.5px;
  }
`;

const ProjectsGrid = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const ClientProjectCard = styled.article`
  position: relative;
  border-radius: 18px;
  padding: 22px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  height: 100%;
  box-sizing: border-box;
  background: rgba(17, 25, 40, 0.83);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.28),
    inset 0 0 0 1px rgba(255, 255, 255, 0.08);
  transition: transform 0.25s ease, box-shadow 0.25s ease;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    padding: 1px;
    border-radius: inherit;
    background: linear-gradient(
      135deg,
      rgba(110, 142, 251, 0.35),
      rgba(167, 119, 227, 0.35) 45%,
      rgba(34, 211, 238, 0.3)
    );
    -webkit-mask: linear-gradient(#000 0 0) content-box,
      linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none;
    transition: opacity 0.25s ease;
    opacity: 0.7;
  }

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 18px 34px rgba(23, 92, 230, 0.2),
      inset 0 0 0 1px rgba(255, 255, 255, 0.12);

    &::before {
      opacity: 1;
    }
  }

  @media (max-width: 640px) {
    padding: 18px;
  }
`;

const ProjectHeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 10px;
`;

const ProjectTitleGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
`;

const ClientEyebrow = styled.span`
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #22d3ee;
`;

const ProjectTitle = styled.h3`
  font-size: 19px;
  font-weight: 700;
  line-height: 1.3;
  color: ${({ theme }) => theme.text_primary};
  margin: 0;

  @media (max-width: 640px) {
    font-size: 17px;
  }
`;

const DatePill = styled.span`
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 11px;
  font-weight: 600;
  color: #22d3ee;
  background: rgba(34, 211, 238, 0.08);
  border: 1px solid rgba(34, 211, 238, 0.35);
  padding: 4px 11px;
  border-radius: 999px;
  white-space: nowrap;
  flex-shrink: 0;
`;

const HighlightsBox = styled.div`
  background: rgba(9, 9, 23, 0.56);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  padding: 16px 18px;
  flex: 1;

  @media (max-width: 640px) {
    padding: 14px;
  }
`;

const BulletList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 9px;
  margin: 0;
  padding: 0;
`;

const BulletItem = styled.li`
  position: relative;
  padding-left: 16px;
  font-size: 13.5px;
  line-height: 1.55;
  color: ${({ theme }) => theme.text_secondary};

  &::before {
    content: "";
    position: absolute;
    left: 0;
    top: 8px;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: linear-gradient(135deg, #a777e3, #22d3ee);
  }

  @media (max-width: 640px) {
    font-size: 12.5px;
  }
`;

const TechRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const TechPill = styled.span`
  font-size: 11.5px;
  font-weight: 500;
  color: #e9d5ff;
  background: rgba(133, 76, 230, 0.14);
  border: 1px solid rgba(133, 76, 230, 0.35);
  padding: 4px 10px;
  border-radius: 8px;
`;

const ExperienceCard = ({ experience }) => {
  return (
    <ExperienceBlock>
      <RoleBannerPill>
        {experience.isCurrent && <LiveDot aria-hidden="true" />}
        <Briefcase size={14} color="#a777e3" aria-hidden="true" />
        <RoleStrong>{experience.role}</RoleStrong>
        <Separator>·</Separator>
        <span>
          {experience.company}
          {experience.location ? `, ${experience.location}` : ""}
        </span>
        <Separator>·</Separator>
        <DateHighlight>{experience.date}</DateHighlight>
      </RoleBannerPill>

      {experience.summary && <Summary>{experience.summary}</Summary>}

      {experience.projects?.length > 0 && (
        <ProjectsGrid>
          {experience.projects.map((project) => (
            <ClientProjectCard key={project.title}>
              <ProjectHeaderRow>
                <ProjectTitleGroup>
                  <ClientEyebrow>
                    {experience.company}
                    {project.client ? ` · ${project.client}` : ""}
                  </ClientEyebrow>
                  <ProjectTitle>{project.title}</ProjectTitle>
                </ProjectTitleGroup>
                <DatePill>{experience.date}</DatePill>
              </ProjectHeaderRow>

              <HighlightsBox>
                <BulletList>
                  {project.highlights.map((point, idx) => (
                    <BulletItem key={idx}>{point}</BulletItem>
                  ))}
                </BulletList>
              </HighlightsBox>

              {project.tech?.length > 0 && (
                <TechRow>
                  {project.tech.map((item) => (
                    <TechPill key={item}>{item}</TechPill>
                  ))}
                </TechRow>
              )}
            </ClientProjectCard>
          ))}
        </ProjectsGrid>
      )}
    </ExperienceBlock>
  );
};

export default ExperienceCard;
