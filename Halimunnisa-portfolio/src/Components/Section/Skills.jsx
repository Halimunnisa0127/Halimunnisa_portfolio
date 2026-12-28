import React, { useState } from "react";
import styled, { keyframes } from "styled-components";
import {
  Code2,
  LayoutGrid,
  Server,
  Database,
  Cloud,
  Wrench,
  Check,
} from "lucide-react";
import { skills } from "../../data/constants";

const ICON_MAP = {
  code: Code2,
  layout: LayoutGrid,
  server: Server,
  database: Database,
  cloud: Cloud,
  wrench: Wrench,
};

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

const Container = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  z-index: 1;
  align-items: center;
  padding: 80px 16px 60px;
  width: 100%;
  box-sizing: border-box;
`;

const Wrapper = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  width: 100%;
  max-width: 1180px;
  gap: 12px;
`;

const Title = styled.h2`
  font-size: 52px;
  text-align: center;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  margin-bottom: 6px;

  @media (max-width: 768px) {
    font-size: 32px;
  }
`;

const Desc = styled.p`
  font-size: 16px;
  text-align: center;
  max-width: 620px;
  color: ${({ theme }) => theme.text_secondary};
  line-height: 1.5;
  margin-bottom: 14px;

  @media (max-width: 768px) {
    font-size: 14px;
  }
`;

const FilterBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-bottom: 28px;
  width: 100%;
`;

const FilterPill = styled.button`
  padding: 7px 14px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 1px solid
    ${({ $active }) =>
      $active ? "rgba(34, 211, 238, 0.7)" : "rgba(255, 255, 255, 0.12)"};
  background: ${({ $active }) =>
    $active
      ? "linear-gradient(135deg, #854CE6, #22d3ee)"
      : "rgba(17, 25, 40, 0.78)"};
  color: ${({ $active, theme }) =>
    $active ? "#ffffff" : theme.text_secondary};
  box-shadow: ${({ $active }) =>
    $active ? "0 4px 16px rgba(133, 76, 230, 0.35)" : "none"};

  &:hover {
    color: #ffffff;
    border-color: ${({ $active }) =>
      $active ? "rgba(34, 211, 238, 0.9)" : "rgba(167, 119, 227, 0.55)"};
  }
`;

const Grid = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: ${({ $single }) =>
    $single ? "minmax(0, 440px)" : "repeat(3, minmax(0, 1fr))"};
  justify-content: center;
  gap: 20px;

  @media (max-width: 1024px) {
    grid-template-columns: ${({ $single }) =>
      $single ? "minmax(0, 440px)" : "repeat(2, minmax(0, 1fr))"};
  }

  @media (max-width: 680px) {
    grid-template-columns: 1fr;
  }
`;

const CategoryCard = styled.article`
  position: relative;
  border-radius: 16px;
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  height: 100%;
  box-sizing: border-box;
  background: rgba(17, 25, 40, 0.83);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.25),
    inset 0 0 0 1px rgba(255, 255, 255, 0.08);
  animation: ${rise} 0.35s ease;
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
    box-shadow: 0 16px 32px rgba(23, 92, 230, 0.2),
      inset 0 0 0 1px rgba(255, 255, 255, 0.12);

    &::before {
      opacity: 1;
    }
  }
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
`;

const IconWrap = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 9px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(
    135deg,
    rgba(133, 76, 230, 0.22),
    rgba(34, 211, 238, 0.14)
  );
  border: 1px solid rgba(167, 119, 227, 0.4);
  color: #22d3ee;
  flex-shrink: 0;
`;

const CodeLabel = styled.span`
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.08em;
  color: rgba(177, 178, 179, 0.68);
  text-transform: uppercase;
`;

const CategoryTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  margin-top: 10px;
`;

const CategoryDesc = styled.p`
  font-size: 12.5px;
  line-height: 1.4;
  color: ${({ theme }) => theme.text_secondary};
  margin: 4px 0 11px;
`;

const SkillStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  flex: 1;
`;

const SkillSubCard = styled.div`
  background: rgba(9, 9, 23, 0.56);
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 9px;
  padding: 8px 11px;
  transition: border-color 0.2s ease, background 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: rgba(167, 119, 227, 0.42);
    background: rgba(133, 76, 230, 0.09);
    transform: translateX(2px);
  }
`;

const SkillTopRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`;

const SkillName = styled.span`
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
`;

const SkillTag = styled.span`
  font-size: 10.5px;
  font-weight: 600;
  color: #22d3ee;
  background: rgba(34, 211, 238, 0.1);
  border: 1px solid rgba(34, 211, 238, 0.25);
  padding: 1px 7px;
  border-radius: 999px;
  white-space: nowrap;
  flex-shrink: 0;
`;

const SkillDetail = styled.p`
  font-size: 11.5px;
  line-height: 1.3;
  color: rgba(177, 178, 179, 0.78);
  margin-top: 2px;
`;

const CardFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-top: 12px;
  padding-top: 10px;
  border-top: 1px solid rgba(255, 255, 255, 0.07);
`;

const StatusLabel = styled.span`
  font-size: 12px;
  color: rgba(177, 178, 179, 0.65);
`;

const StatusValue = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  font-weight: 500;
  color: #22d3ee;
`;

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const visibleCategories =
    activeCategory === "all"
      ? skills
      : skills.filter((category) => category.id === activeCategory);

  return (
    <Container id="Skills">
      <Wrapper>
        <Title>Technical Skills</Title>
        <Desc>
          Production-tested technologies across frontend architecture, backend
          APIs, data caching, and cloud deployments.
        </Desc>

        <FilterBar role="tablist" aria-label="Filter technical skills by category">
          <FilterPill
            type="button"
            role="tab"
            aria-selected={activeCategory === "all"}
            $active={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
          >
            ALL
          </FilterPill>
          {skills.map((category) => (
            <FilterPill
              key={category.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === category.id}
              $active={activeCategory === category.id}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.filterLabel}
            </FilterPill>
          ))}
        </FilterBar>

        <Grid $single={visibleCategories.length === 1}>
          {visibleCategories.map((category) => {
            const IconComponent = ICON_MAP[category.icon] || Code2;
            return (
              <CategoryCard key={category.id}>
                <CardHeader>
                  <IconWrap aria-hidden="true">
                    <IconComponent size={16} />
                  </IconWrap>
                  <CodeLabel>{category.code}</CodeLabel>
                </CardHeader>

                <CategoryTitle>{category.title}</CategoryTitle>
                <CategoryDesc>{category.description}</CategoryDesc>

                <SkillStack>
                  {category.skills.map((item) => (
                    <SkillSubCard key={item.name}>
                      <SkillTopRow>
                        <SkillName>{item.name}</SkillName>
                        <SkillTag>{item.tag}</SkillTag>
                      </SkillTopRow>
                      <SkillDetail>{item.detail}</SkillDetail>
                    </SkillSubCard>
                  ))}
                </SkillStack>

                <CardFooter>
                  <StatusLabel>Status</StatusLabel>
                  <StatusValue>
                    <Check size={13} strokeWidth={2.5} aria-hidden="true" />
                    {category.status}
                  </StatusValue>
                </CardFooter>
              </CategoryCard>
            );
          })}
        </Grid>
      </Wrapper>
    </Container>
  );
};

export default Skills;
