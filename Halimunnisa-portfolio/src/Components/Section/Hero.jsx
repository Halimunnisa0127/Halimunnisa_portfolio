import React from "react";
import styled, { keyframes } from "styled-components";
import { motion } from "framer-motion";
import {
  Briefcase,
  Code2,
  FolderGit2,
  GraduationCap,
  MapPin,
  Download,
  ArrowDownRight,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Bio, projects } from "../../data/constants";
import HeroBgAnimation from "../HeroBgAnimation";
import { headContainerAnimation } from "../../utils/motion";

const float = keyframes`
  0% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
  100% {
    transform: translateY(0px);
  }
`;

const HeroContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
  padding: 36px 24px 80px;
  z-index: 1;
  min-height: calc(100vh - 80px);
  overflow: hidden;

  @media (max-width: 960px) {
    padding: 32px 16px 76px;
  }

  @media (max-width: 640px) {
    padding: 28px 16px 72px;
  }
`;

const HeroBg = styled.div`
  position: absolute;
  display: flex;
  justify-content: center;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100%;
  height: 100%;
  max-width: 1360px;
  overflow: hidden;
  padding: 0 30px;
  pointer-events: none;
  opacity: 0.7;

  @media (max-width: 960px) {
    padding: 0;
  }
`;

const HeroInner = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  width: 100%;
  max-width: 1180px;
  gap: 16px;
`;

const TopBadge = styled(motion.div)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 999px;
  background: rgba(17, 25, 40, 0.78);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.12);
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.text_secondary};

  @media (max-width: 640px) {
    font-size: 9.5px;
    padding: 5px 11px;
  }
`;

const StatusDot = styled.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #22d3ee;
  box-shadow: 0 0 8px #22d3ee;
  flex-shrink: 0;
`;

const HeadlineGroup = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
`;

const Greeting = styled.h1`
  font-size: clamp(1.75rem, 3.6vw, 2.75rem);
  font-weight: 800;
  line-height: 1.15;
  color: ${({ theme }) => theme.text_primary};
  margin: 0;
`;

const RoleHighlight = styled.div`
  display: inline-block;
  padding: 5px 18px;
  border-radius: 10px;
  font-size: clamp(1.6rem, 3.3vw, 2.55rem);
  font-weight: 800;
  line-height: 1.15;
  color: #ffffff;
  background: linear-gradient(135deg, #854ce6, #22d3ee);
  box-shadow: 0 10px 30px rgba(133, 76, 230, 0.35);

  @media (max-width: 640px) {
    padding: 4px 14px;
  }
`;

const Tagline = styled.p`
  font-size: clamp(1.3rem, 2.6vw, 2.1rem);
  font-weight: 700;
  line-height: 1.2;
  color: ${({ theme }) => theme.text_primary};
  margin: 0;
`;

const BioSummary = styled(motion.p)`
  max-width: 740px;
  font-size: 14.5px;
  line-height: 1.6;
  color: ${({ theme }) => theme.text_secondary};
  margin: 2px 0;

  @media (max-width: 640px) {
    font-size: 13.5px;
    line-height: 1.55;
  }
`;

const ActionsRow = styled(motion.div)`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 10px;
  margin-top: 4px;
`;

const PrimaryAction = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 11px 20px;
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  text-decoration: none;
  color: #ffffff;
  background: linear-gradient(135deg, #854ce6, #22d3ee);
  box-shadow: 0 6px 20px rgba(133, 76, 230, 0.35);
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 26px rgba(34, 211, 238, 0.35);
  }
`;

const OutlineAction = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 10px 18px;
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  text-decoration: none;
  color: ${({ $accent, theme }) => ($accent ? "#22d3ee" : theme.text_primary)};
  background: rgba(17, 25, 40, 0.78);
  border: 1px solid
    ${({ $accent }) =>
      $accent ? "rgba(34, 211, 238, 0.65)" : "rgba(255, 255, 255, 0.14)"};
  transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    border-color: ${({ $accent }) =>
      $accent ? "#22d3ee" : "rgba(167, 119, 227, 0.6)"};
    background: rgba(133, 76, 230, 0.14);
  }
`;

const CardsGrid = styled(motion.div)`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
  margin-top: 12px;
  text-align: left;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const SummaryCard = styled.a`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 15px 17px;
  border-radius: 16px;
  text-decoration: none;
  background: rgba(17, 25, 40, 0.83);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.09);
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.26);
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-4px);
    border-color: rgba(167, 119, 227, 0.55);
    box-shadow: 0 16px 32px rgba(23, 92, 230, 0.2);
  }
`;

const CardTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
`;

const CardEyebrow = styled.span`
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: #22d3ee;
`;

const CardIcon = styled.span`
  color: #a777e3;
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
`;

const CardTitle = styled.h3`
  font-size: 14.5px;
  font-weight: 700;
  line-height: 1.35;
  color: ${({ theme }) => theme.text_primary};
  margin: 0;
`;

const CardSub = styled.p`
  font-size: 12px;
  line-height: 1.45;
  color: ${({ theme }) => theme.text_secondary};
  margin: 0;
`;

const ScrollIndicator = styled.div`
  position: absolute;
  bottom: 22px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 5;
  display: flex;
  flex-direction: column;
  align-items: center;
  color: ${({ theme }) => theme.text_primary};
  opacity: 0.8;
  transition: opacity 0.3s ease;
  cursor: pointer;

  &:hover {
    opacity: 1;
  }

  @media (max-width: 640px) {
    bottom: 16px;
  }
`;

const ScrollText = styled.span`
  font-size: 0.85rem;
  margin-bottom: 8px;
  letter-spacing: 1px;
`;

const ScrollArrow = styled.div`
  width: 16px;
  height: 16px;
  border-right: 2px solid ${({ theme }) => theme.text_primary};
  border-bottom: 2px solid ${({ theme }) => theme.text_primary};
  transform: rotate(45deg);
  animation: ${float} 1.5s infinite ease-in-out;
`;

const Hero = () => {
  const scrollToSkills = () => {
    const skillsSection = document.getElementById("Skills");
    if (skillsSection) {
      skillsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div id="About">
      <HeroContainer>
        <HeroBg>
          <HeroBgAnimation />
        </HeroBg>

        <motion.div
          {...headContainerAnimation}
          style={{ width: "100%", display: "flex", justifyContent: "center" }}
        >
          <HeroInner>
            <TopBadge
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <StatusDot aria-hidden="true" />
              <MapPin size={12} color="#22d3ee" aria-hidden="true" />
              HYDERABAD, INDIA · REACT.JS | NODE.JS | EXPRESS.JS | MONGODB
            </TopBadge>

            <HeadlineGroup
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Greeting>Hi, I’m {Bio.name},</Greeting>
              <RoleHighlight>MERN Stack Developer</RoleHighlight>
              <Tagline>shipping production SaaS &amp; AI platforms.</Tagline>
            </HeadlineGroup>

            <BioSummary
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {Bio.description}
            </BioSummary>

            <ActionsRow
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <PrimaryAction href="#Projects">
                Personal Projects <ArrowDownRight size={14} />
              </PrimaryAction>
              <OutlineAction href="#Experience">Experience</OutlineAction>
              <OutlineAction
                $accent
                href={Bio.resume}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download size={13} /> Download Resume
              </OutlineAction>
              <OutlineAction
                href={Bio.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub size={14} /> GitHub
              </OutlineAction>
              <OutlineAction
                href={Bio.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedin size={14} /> LinkedIn
              </OutlineAction>
            </ActionsRow>

            <CardsGrid
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.4 }}
            >
              <SummaryCard href="#Experience">
                <CardTop>
                  <CardEyebrow>EXPERIENCE · 1+ YEAR</CardEyebrow>
                  <CardIcon aria-hidden="true">
                    <Briefcase size={16} />
                  </CardIcon>
                </CardTop>
                <CardTitle>Junior Full Stack Developer (MERN)</CardTitle>
                <CardSub>
                  B Cube Infotech, Hyderabad (Nov 2025 - Present)
                </CardSub>
              </SummaryCard>

              <SummaryCard href="#Skills">
                <CardTop>
                  <CardEyebrow>CORE STACK</CardEyebrow>
                  <CardIcon aria-hidden="true">
                    <Code2 size={16} />
                  </CardIcon>
                </CardTop>
                <CardTitle>React.js | Node.js | Express.js | MongoDB</CardTitle>
                <CardSub>
                  TypeScript, Next.js, Redux Toolkit, Docker, Redis
                </CardSub>
              </SummaryCard>

              <SummaryCard href="#Projects">
                <CardTop>
                  <CardEyebrow>PROJECTS</CardEyebrow>
                  <CardIcon aria-hidden="true">
                    <FolderGit2 size={16} />
                  </CardIcon>
                </CardTop>
                <CardTitle>{projects.length} Projects</CardTitle>
                <CardSub>
                  DeployX, Fashion E-Commerce, EcoMind AI &amp; more
                </CardSub>
              </SummaryCard>

              <SummaryCard href="#Education">
                <CardTop>
                  <CardEyebrow>EDUCATION</CardEyebrow>
                  <CardIcon aria-hidden="true">
                    <GraduationCap size={16} />
                  </CardIcon>
                </CardTop>
                <CardTitle>Master of Computer Applications (MCA)</CardTitle>
                <CardSub>CGPA: 8.79/10 · 2022 - 2024</CardSub>
              </SummaryCard>
            </CardsGrid>
          </HeroInner>
        </motion.div>

        <ScrollIndicator onClick={scrollToSkills}>
          <ScrollText>Scroll Down</ScrollText>
          <ScrollArrow />
        </ScrollIndicator>
      </HeroContainer>
    </div>
  );
};

export default Hero;
