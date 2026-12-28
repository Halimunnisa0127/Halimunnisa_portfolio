import React from "react";
import styled from "styled-components";
import { experiences } from "../../data/constants";
import ExperienceCard from "../Card/ExperienceCard";

const Container = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  z-index: 1;
  align-items: center;
  padding: 64px 16px 40px;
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
  gap: 10px;
`;

const Eyebrow = styled.span`
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #22d3ee;
`;

const Title = styled.h2`
  font-size: 46px;
  text-align: center;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  margin-bottom: 6px;

  @media (max-width: 768px) {
    font-size: 32px;
  }
`;

const CardList = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 32px;
`;

const Experience = () => {
  return (
    <Container id="Experience">
      <Wrapper>
        <Eyebrow>· EXPERIENCE ·</Eyebrow>
        <Title>Professional Experience</Title>
        <CardList>
          {experiences.map((experience) => (
            <ExperienceCard key={experience.id} experience={experience} />
          ))}
        </CardList>
      </Wrapper>
    </Container>
  );
};

export default Experience;
