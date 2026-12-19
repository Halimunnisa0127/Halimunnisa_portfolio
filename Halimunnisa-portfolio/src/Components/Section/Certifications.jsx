import React from "react";
import styled, { keyframes } from "styled-components";
import { Award, Calendar, Building2 } from "lucide-react";
import { certifications } from "../../data/constants";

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
  padding: 60px 16px 40px;
  width: 100%;
  box-sizing: border-box;
`;

const Wrapper = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: column;
  width: 100%;
  max-width: 1100px;
  gap: 12px;
`;

const Title = styled.h2`
  font-size: 52px;
  text-align: center;
  font-weight: 600;
  margin-top: 20px;
  color: ${({ theme }) => theme.text_primary};
  @media (max-width: 768px) {
    margin-top: 12px;
    font-size: 32px;
  }
`;

const Desc = styled.p`
  font-size: 18px;
  text-align: center;
  max-width: 620px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_secondary};
  margin-bottom: 32px;
  @media (max-width: 768px) {
    font-size: 16px;
    margin-bottom: 24px;
  }
`;

const Grid = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const CertCard = styled.article`
  position: relative;
  border-radius: 16px;
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  background: rgba(17, 25, 40, 0.83);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.25),
    inset 0 0 0 1px rgba(255, 255, 255, 0.08);
  animation: ${rise} 0.45s ease;
  transition: transform 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 16px 32px rgba(23, 92, 230, 0.2),
      inset 0 0 0 1px rgba(255, 255, 255, 0.12);
  }

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    padding: 1px;
    border-radius: inherit;
    background: linear-gradient(135deg, #6e8efb, #a777e3 45%, #22d3ee);
    -webkit-mask: linear-gradient(#000 0 0) content-box,
      linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none;
  }
`;

const TopRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
`;

const IconWrap = styled.div`
  width: 42px;
  height: 42px;
  border-radius: 12px;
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
  flex-shrink: 0;
`;

const CategoryPill = styled.span`
  font-size: 11px;
  font-weight: 600;
  color: #e9d5ff;
  background: rgba(133, 76, 230, 0.18);
  border: 1px solid rgba(133, 76, 230, 0.4);
  padding: 4px 10px;
  border-radius: 999px;
`;

const CertTitle = styled.h3`
  font-size: 17px;
  font-weight: 600;
  line-height: 1.4;
  color: ${({ theme }) => theme.text_primary};
`;

const MetaList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
  color: ${({ theme }) => theme.text_secondary};
`;

const MetaRow = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
`;

const Highlights = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 7px;
  margin-top: 2px;
`;

const HighlightItem = styled.li`
  position: relative;
  padding-left: 14px;
  font-size: 13px;
  line-height: 1.5;
  color: ${({ theme }) => theme.text_secondary};

  &::before {
    content: "";
    position: absolute;
    left: 0;
    top: 7px;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: linear-gradient(135deg, #854ce6, #22d3ee);
  }
`;

const Certifications = () => {
  return (
    <Container id="Certifications">
      <Wrapper>
        <Title>Certifications</Title>
        <Desc>
          Continuous learning and verified credentials in full-stack
          development, cloud DevOps, and generative AI.
        </Desc>
        <Grid>
          {certifications.map((cert) => (
            <CertCard key={cert.id}>
              <TopRow>
                <IconWrap aria-hidden="true">
                  <Award size={20} />
                </IconWrap>
                {cert.category && <CategoryPill>{cert.category}</CategoryPill>}
              </TopRow>

              <CertTitle>{cert.title}</CertTitle>

              <MetaList>
                <MetaRow>
                  <Building2 size={14} color="#c4b5fd" />
                  <span>{cert.issuer}</span>
                </MetaRow>
                <MetaRow>
                  <Calendar size={14} color="#22d3ee" />
                  <span>{cert.date}</span>
                </MetaRow>
              </MetaList>

              {cert.highlights?.length > 0 && (
                <Highlights>
                  {cert.highlights.map((item, idx) => (
                    <HighlightItem key={idx}>{item}</HighlightItem>
                  ))}
                </Highlights>
              )}
            </CertCard>
          ))}
        </Grid>
      </Wrapper>
    </Container>
  );
};

export default Certifications;
