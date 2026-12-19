import React from "react";
import styled, { keyframes } from "styled-components";
import { Briefcase, MapPin, Calendar, Layers } from "lucide-react";

const rise = keyframes`
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.99);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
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

const Card = styled.article`
  width: 100%;
  position: relative;
  border-radius: 18px;
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  box-sizing: border-box;
  background: radial-gradient(
      120% 120% at 0% 0%,
      rgba(255, 255, 255, 0.12),
      rgba(255, 255, 255, 0.05) 40%,
      rgba(255, 255, 255, 0.02) 70%
    ),
    rgba(17, 25, 40, 0.82);
  backdrop-filter: blur(14px) saturate(140%);
  -webkit-backdrop-filter: blur(14px) saturate(140%);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.28),
    inset 0 0 0 1px rgba(255, 255, 255, 0.08);
  animation: ${rise} 0.5s ease;
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 18px 36px rgba(23, 92, 230, 0.2),
      inset 0 0 0 1px rgba(255, 255, 255, 0.12);
  }

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    padding: 1px;
    border-radius: inherit;
    background: linear-gradient(
      135deg,
      #6e8efb,
      #a777e3 30%,
      #22d3ee 65%,
      #60a5fa
    );
    -webkit-mask: linear-gradient(#000 0 0) content-box,
      linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none;
  }

  @media (max-width: 768px) {
    padding: 20px;
    gap: 16px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transition: none;
  }
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 16px;
`;

const RoleGroup = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 16px;
`;

const IconBadge = styled.div`
  width: 52px;
  height: 52px;
  border-radius: 14px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(
    135deg,
    rgba(133, 76, 230, 0.25),
    rgba(34, 211, 238, 0.18)
  );
  border: 1px solid rgba(167, 119, 227, 0.45);
  color: ${({ theme }) => theme.text_primary};

  @media (max-width: 768px) {
    width: 44px;
    height: 44px;
  }
`;

const RoleDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const RoleTitle = styled.h3`
  font-size: 22px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  line-height: 1.3;

  @media (max-width: 768px) {
    font-size: 18px;
  }
`;

const CompanyRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 15px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_secondary};

  @media (max-width: 768px) {
    font-size: 13px;
    gap: 8px;
  }
`;

const CompanyName = styled.span`
  color: #c4b5fd;
  font-weight: 600;
`;

const MetaItem = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
`;

const DateBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 14px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  background: rgba(133, 76, 230, 0.18);
  border: 1px solid rgba(133, 76, 230, 0.45);
  white-space: nowrap;

  @media (max-width: 768px) {
    font-size: 12px;
    padding: 6px 12px;
  }
`;

const LiveDot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #22d3ee;
  animation: ${pulseDot} 2s infinite;
`;

const Summary = styled.p`
  font-size: 15px;
  line-height: 1.6;
  color: ${({ theme }) => theme.text_secondary};

  @media (max-width: 768px) {
    font-size: 13px;
  }
`;

const TagList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const Tag = styled.span`
  font-size: 12px;
  font-weight: 500;
  color: #e9d5ff;
  background: rgba(133, 76, 230, 0.14);
  border: 1px solid rgba(133, 76, 230, 0.35);
  padding: 4px 10px;
  border-radius: 999px;
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const ClientProjectCard = styled.div`
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 14px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: border-color 0.25s ease, background 0.25s ease;

  &:hover {
    border-color: rgba(167, 119, 227, 0.45);
    background: rgba(255, 255, 255, 0.045);
  }

  @media (max-width: 768px) {
    padding: 16px;
  }
`;

const ProjectHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const ProjectTitleRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
`;

const ProjectTitle = styled.h4`
  font-size: 17px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  display: flex;
  align-items: center;
  gap: 8px;

  @media (max-width: 768px) {
    font-size: 15px;
  }
`;

const ClientPill = styled.span`
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.3px;
  color: #fff;
  padding: 4px 10px;
  border-radius: 999px;
  background: linear-gradient(
    135deg,
    rgba(110, 142, 251, 0.85),
    rgba(167, 119, 227, 0.85)
  );
`;

const TechTag = styled.span`
  font-size: 11px;
  font-weight: 500;
  color: #bae6fd;
  background: rgba(34, 211, 238, 0.1);
  border: 1px solid rgba(34, 211, 238, 0.25);
  padding: 3px 9px;
  border-radius: 999px;
`;

const BulletList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 2px;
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
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: linear-gradient(135deg, #854ce6, #22d3ee);
  }

  @media (max-width: 768px) {
    font-size: 12.5px;
  }
`;

const ExperienceCard = ({ experience }) => {
  return (
    <Card>
      <Header>
        <RoleGroup>
          <IconBadge aria-hidden="true">
            <Briefcase size={24} />
          </IconBadge>
          <RoleDetails>
            <RoleTitle>{experience.role}</RoleTitle>
            <CompanyRow>
              <CompanyName>{experience.company}</CompanyName>
              {experience.location && (
                <MetaItem>
                  <MapPin size={14} />
                  {experience.location}
                </MetaItem>
              )}
            </CompanyRow>
          </RoleDetails>
        </RoleGroup>

        <DateBadge>
          {experience.isCurrent && <LiveDot aria-hidden="true" />}
          <Calendar size={14} />
          {experience.date}
        </DateBadge>
      </Header>

      {experience.summary && <Summary>{experience.summary}</Summary>}

      {experience.skills?.length > 0 && (
        <TagList>
          {experience.skills.map((skill) => (
            <Tag key={skill}>{skill}</Tag>
          ))}
        </TagList>
      )}

      {experience.projects?.length > 0 && (
        <ProjectsGrid>
          {experience.projects.map((project) => (
            <ClientProjectCard key={project.title}>
              <ProjectHeader>
                <ProjectTitleRow>
                  <ProjectTitle>
                    <Layers size={16} color="#a777e3" />
                    {project.title}
                  </ProjectTitle>
                  {project.client && <ClientPill>{project.client}</ClientPill>}
                </ProjectTitleRow>

                {project.tech?.length > 0 && (
                  <TagList>
                    {project.tech.map((item) => (
                      <TechTag key={item}>{item}</TechTag>
                    ))}
                  </TagList>
                )}
              </ProjectHeader>

              <BulletList>
                {project.highlights.map((point, idx) => (
                  <BulletItem key={idx}>{point}</BulletItem>
                ))}
              </BulletList>
            </ClientProjectCard>
          ))}
        </ProjectsGrid>
      )}
    </Card>
  );
};

export default ExperienceCard;
