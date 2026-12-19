import React, { useEffect, useRef } from "react";
import styled, { keyframes } from "styled-components";
import { Bio } from "../../data/constants";
import Typewriter from "typewriter-effect";
import { Briefcase, Code2, MapPin, Rocket, ArrowRight } from "lucide-react";
import HeroBgAnimation from "../HeroBgAnimation";
import { motion } from "framer-motion";
import {
  headContainerAnimation,
  headContentAnimation,
  headTextAnimation,
} from "../../utils/motion";

// Keyframe animations
const gradientAnimation = keyframes`
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
`;

const float = keyframes`
  0% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-15px);
  }
  100% {
    transform: translateY(0px);
  }
`;

const pulse = keyframes`
  0% {
    transform: scale(1);
    box-shadow: 0 10px 30px rgba(135, 71, 255, 0.4);
  }
  50% {
    transform: scale(1.05);
    box-shadow: 0 15px 40px rgba(135, 71, 255, 0.6);
  }
  100% {
    transform: scale(1);
    box-shadow: 0 10px 30px rgba(135, 71, 255, 0.4);
  }
`;

const glow = keyframes`
  0% {
    filter: drop-shadow(0 0 5px rgba(135, 71, 255, 0.5));
  }
  50% {
    filter: drop-shadow(0 0 20px rgba(135, 71, 255, 0.8));
  }
  100% {
    filter: drop-shadow(0 0 5px rgba(135, 71, 255, 0.5));
  }
`;

// Styled components
const HeroContainer = styled.div`
  display: flex;
  justify-content: center;
  position: relative;
  padding: 60px 24px 120px;
  z-index: 1;
  min-height: calc(100vh - 80px);
  align-items: center;
  overflow: hidden;

  @media (max-width: 960px) {
    padding: 60px 16px 120px;
  }

  @media (max-width: 640px) {
    padding: 48px 16px 100px;
  }

  clip-path: polygon(0 0, 100% 0, 100% 90%, 70% 85%, 0 95%);
`;

const HeroBg = styled.div`
  position: absolute;
  display: flex;
  justify-content: end;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  max-width: 1360px;
  overflow: hidden;
  padding: 0 30px;
  top: 50%;
  left: 50%;
  -webkit-transform: translateX(-50%) translateY(-50%);
  transform: translateX(-50%) translateY(-50%);

  @media (max-width: 960px) {
    justify-content: center;
    padding: 0 0px;
  }
`;

const HeroInnerContainer = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 1200px;
  gap: 40px;

  @media (max-width: 960px) {
    flex-direction: column;
    text-align: center;
    gap: 30px;
  }
`;

const HeroLeftContainer = styled.div`
  width: 60%;
  order: 1;
  
  @media (max-width: 960px) {
    width: 100%;
    order: 2;
    margin-bottom: 30px;
    display: flex;
    gap: 12px;
    flex-direction: column;
    align-items: center;
  }
`;

const HeroRightContainer = styled.div`
  width: 40%;
  order: 2;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  position: relative;
  
  @media (max-width: 960px) {
    width: 100%;
    order: 2;
    justify-content: center;
    margin-bottom: 12px;
  }
`;

const SnapshotCard = styled(motion.div)`
  position: relative;
  width: 100%;
  max-width: 410px;
  border-radius: 20px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  background: radial-gradient(
      120% 120% at 0% 0%,
      rgba(255, 255, 255, 0.12),
      rgba(255, 255, 255, 0.04) 50%,
      rgba(255, 255, 255, 0.02) 80%
    ),
    rgba(17, 25, 40, 0.78);
  backdrop-filter: blur(14px) saturate(140%);
  -webkit-backdrop-filter: blur(14px) saturate(140%);
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.35),
    inset 0 0 0 1px rgba(255, 255, 255, 0.08);
  text-align: left;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    padding: 1px;
    border-radius: inherit;
    background: linear-gradient(
      135deg,
      #6e8efb,
      #a777e3 35%,
      #22d3ee 70%,
      #60a5fa
    );
    -webkit-mask: linear-gradient(#000 0 0) content-box,
      linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none;
  }

  @media (max-width: 640px) {
    padding: 18px;
    gap: 14px;
  }
`;

const SnapshotTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
`;

const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  font-weight: 600;
  color: #bae6fd;
  background: rgba(34, 211, 238, 0.12);
  border: 1px solid rgba(34, 211, 238, 0.3);
  padding: 5px 11px;
  border-radius: 999px;
`;

const StatusDot = styled.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #22d3ee;
  box-shadow: 0 0 8px #22d3ee;
`;

const LocationText = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  color: ${({ theme }) => theme.text_secondary};
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
`;

const StatTile = styled.div`
  background: rgba(255, 255, 255, 0.035);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const StatValue = styled.div`
  font-size: 15px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  display: flex;
  align-items: center;
  gap: 6px;
`;

const StatLabel = styled.div`
  font-size: 11.5px;
  color: ${({ theme }) => theme.text_secondary};
`;

const StackRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
`;

const StackPill = styled.span`
  font-size: 11.5px;
  font-weight: 500;
  color: #e9d5ff;
  background: rgba(133, 76, 230, 0.16);
  border: 1px solid rgba(133, 76, 230, 0.35);
  padding: 4px 9px;
  border-radius: 999px;
`;

const SnapshotLinks = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 8px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
`;

const SnapshotLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 13px;
  font-weight: 600;
  color: #c4b5fd;
  text-decoration: none;
  transition: color 0.2s ease, transform 0.2s ease;

  &:hover {
    color: #22d3ee;
    transform: translateX(2px);
  }
`;

const Title = styled(motion.div)`
  font-weight: 800;
  font-size: 3.5rem;
  color: ${({ theme }) => theme.text_primary};
  line-height: 1.2;
  margin-bottom: 24px;
  background: linear-gradient(90deg, #ff8a00, #e52e71, #5e17eb, #0063f7);
  background-size: 300% 300%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: ${gradientAnimation} 8s ease infinite;

  @media (max-width: 960px) {
    font-size: 2.8rem;
  }

  @media (max-width: 640px) {
    font-size: 2.2rem;
    margin-bottom: 16px;
  }
`;

const TextLoop = styled.div`
  font-weight: 600;
  font-size: 2rem;
  display: flex;
  gap: 12px;
  color: ${({ theme }) => theme.text_primary};
  line-height: 1.3;
  margin-bottom: 16px;
  align-items: center;
  flex-wrap: wrap;
  justify-content: flex-start;

  @media (max-width: 960px) {
    justify-content: center;
    font-size: 1.7rem;
  }

  @media (max-width: 640px) {
    font-size: 1.4rem;
    margin-bottom: 12px;
  }
`;

const Span = styled.div`
  color: ${({ theme }) => theme.primary};
  font-weight: 700;
  position: relative;
  cursor: pointer;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 100%;
    height: 3px;
    background: linear-gradient(90deg, #ff8a00, #e52e71);
    border-radius: 2px;
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.3s ease;
  }
  
  &:hover::after {
    transform: scaleX(1);
  }
`;

const SubTitle = styled(motion.div)`
  font-size: 1.15rem;
  line-height: 1.65;
  text-align: justify;
  margin-bottom: 36px;
  color: ${({ theme }) => theme.text_primary + 95};
  max-width: 92%;

  @media (max-width: 960px) {
    max-width: 100%;
    text-align: center;
    font-size: 1.05rem;
  }

  @media (max-width: 640px) {
    font-size: 0.98rem;
    line-height: 1.55;
    margin-bottom: 28px;
  }
`;

const ResumeButton = styled(motion.a)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  min-width: 220px;
  text-align: center;
  padding: 16px 36px;
  background: linear-gradient(225deg, #7e22ce, #3b82f6);
  border-radius: 50px;
  font-weight: 600;
  font-size: 1.05rem;
  color: white;
  border: none;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  z-index: 1;
  box-shadow: 0 10px 30px rgba(135, 71, 255, 0.4);
  animation: ${pulse} 4s infinite ease-in-out;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(225deg, #3b82f6, #7e22ce);
    opacity: 0;
    transition: opacity 0.3s ease;
    z-index: -1;
  }

  &:hover {
    animation: none;
    transform: translateY(-3px);
    box-shadow: 0 15px 40px rgba(135, 71, 255, 0.6);

    &::before {
      opacity: 1;
    }
  }

  @media (max-width: 640px) {
    padding: 14px 28px;
    font-size: 1rem;
    min-width: 200px;
  }
`;


const FloatingElements = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  z-index: 1;
`;

const FloatingShape = styled.div`
  position: absolute;
  border-radius: 50%;
  background: linear-gradient(45deg, #ff8a0050, #e52e7150);
  filter: blur(40px);
  animation: ${float} 8s ease-in-out infinite;
  
  &:nth-child(1) {
    width: 200px;
    height: 200px;
    top: 10%;
    right: 10%;
    animation-delay: 0s;
  }
  
  &:nth-child(2) {
    width: 150px;
    height: 150px;
    bottom: 20%;
    left: 10%;
    animation-delay: 2s;
    background: linear-gradient(45deg, #5e17eb50, #0063f750);
  }
  
  &:nth-child(3) {
    width: 100px;
    height: 100px;
    top: 50%;
    right: 20%;
    animation-delay: 4s;
    background: linear-gradient(45deg, #00ff9550, #00ccff50);
  }
`;

const ScrollIndicator = styled.div`
  position: absolute;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  color: ${({ theme }) => theme.text_primary};
  opacity: 0.7;
  transition: opacity 0.3s ease;
  cursor: pointer;
  
  &:hover {
    opacity: 1;
  }

  @media (max-width: 640px) {
    bottom: 30px;
  }
`;

const ScrollText = styled.span`
  font-size: 0.9rem;
  margin-bottom: 10px;
  letter-spacing: 1px;
`;

const ScrollArrow = styled.div`
  width: 20px;
  height: 20px;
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
          <HeroInnerContainer>
            <HeroLeftContainer>
              <motion.div {...headTextAnimation}>
                <Title
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  Hi, I am <br /> {Bio.name}
                </Title>
                <TextLoop>
                  I am a
                  <Span>
                    <Typewriter
                      options={{
                        strings: Bio.roles,
                        autoStart: true,
                        loop: true,
                        deleteSpeed: 50,
                        delay: 70,
                        cursor: "_"
                      }}
                    />
                  </Span>
                </TextLoop>
              </motion.div>

              <motion.div {...headContentAnimation}>
                <SubTitle
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  {Bio.description}
                </SubTitle>
              </motion.div>

              <ResumeButton 
                href={Bio.resume} 
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                Check Resume
              </ResumeButton>
            </HeroLeftContainer>

            <HeroRightContainer>
              <SnapshotCard
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
              >
                <SnapshotTop>
                  <StatusBadge>
                    <StatusDot aria-hidden="true" />
                    MERN Stack Developer
                  </StatusBadge>
                  <LocationText>
                    <MapPin size={13} />
                    Hyderabad, India
                  </LocationText>
                </SnapshotTop>

                <StatsGrid>
                  <StatTile>
                    <StatValue>
                      <Briefcase size={15} color="#a777e3" />
                      1+ Year
                    </StatValue>
                    <StatLabel>Full-Time Experience</StatLabel>
                  </StatTile>
                  <StatTile>
                    <StatValue>
                      <Code2 size={15} color="#22d3ee" />
                      B Cube Infotech
                    </StatValue>
                    <StatLabel>Junior MERN Developer</StatLabel>
                  </StatTile>
                  <StatTile>
                    <StatValue>
                      <Rocket size={15} color="#60a5fa" />
                      DeployX
                    </StatValue>
                    <StatLabel>Docker + Redis + AI</StatLabel>
                  </StatTile>
                  <StatTile>
                    <StatValue>
                      <Code2 size={15} color="#c4b5fd" />
                      2+ Client Apps
                    </StatValue>
                    <StatLabel>Blum & Venus Infra</StatLabel>
                  </StatTile>
                </StatsGrid>

                <StackRow>
                  {[
                    "React.js",
                    "TypeScript",
                    "Node.js",
                    "Express.js",
                    "MongoDB",
                    "Redis",
                    "Docker",
                  ].map((tech) => (
                    <StackPill key={tech}>{tech}</StackPill>
                  ))}
                </StackRow>

                <SnapshotLinks>
                  <SnapshotLink href="#Experience">
                    View Experience <ArrowRight size={14} />
                  </SnapshotLink>
                  <SnapshotLink href="#Contact">
                    Contact Me <ArrowRight size={14} />
                  </SnapshotLink>
                </SnapshotLinks>
              </SnapshotCard>
            </HeroRightContainer>
          </HeroInnerContainer>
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