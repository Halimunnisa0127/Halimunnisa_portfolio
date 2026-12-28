import React, { useState } from "react";
import styled from "styled-components";
import { Check, Copy, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Bio } from "../../data/constants";

const FooterContainer = styled.footer`
  width: 100%;
  padding: 40px 16px 28px;
  background: rgba(9, 9, 23, 0.88);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  justify-content: center;
  position: relative;
  z-index: 10;
  box-sizing: border-box;
`;

const FooterWrapper = styled.div`
  width: 100%;
  max-width: 1180px;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const TopRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 20px;

  @media (max-width: 900px) {
    flex-direction: column;
    text-align: center;
  }
`;

const BrandGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  @media (max-width: 900px) {
    justify-content: center;
  }
`;

const BrandMark = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 800;
  color: #ffffff;
  background: linear-gradient(135deg, #854ce6, #22d3ee);
  box-shadow: 0 6px 18px rgba(133, 76, 230, 0.3);
  flex-shrink: 0;
`;

const BrandMeta = styled.div`
  display: flex;
  flex-direction: column;
  text-align: left;

  @media (max-width: 900px) {
    text-align: left;
  }
`;

const BrandName = styled.span`
  font-size: 15px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
`;

const BrandRole = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.text_secondary};
`;

const Nav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: center;

  @media (max-width: 640px) {
    gap: 14px;
  }
`;

const NavLink = styled.a`
  color: ${({ theme }) => theme.text_secondary};
  text-decoration: none;
  font-size: 13.5px;
  font-weight: 500;
  transition: color 0.2s ease;

  &:hover {
    color: #22d3ee;
  }
`;

const ActionsGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  justify-content: center;
`;

const CopyEmailPill = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 12px;
  border-radius: 999px;
  background: rgba(17, 25, 40, 0.85);
  border: 1px solid
    ${({ $copied }) =>
      $copied ? "rgba(34, 211, 238, 0.65)" : "rgba(255, 255, 255, 0.12)"};
  color: ${({ $copied, theme }) => ($copied ? "#22d3ee" : theme.text_primary)};
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: rgba(167, 119, 227, 0.6);
    transform: translateY(-1px);
  }
`;

const IconButton = styled.a`
  width: 34px;
  height: 34px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: rgba(17, 25, 40, 0.85);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: ${({ theme }) => theme.text_primary};
  text-decoration: none;
  transition: border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: rgba(34, 211, 238, 0.6);
    color: #22d3ee;
    transform: translateY(-2px);
  }
`;

const BottomRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  padding-top: 18px;
  border-top: 1px solid rgba(255, 255, 255, 0.07);
  font-size: 12px;
  color: rgba(177, 178, 179, 0.7);

  @media (max-width: 640px) {
    flex-direction: column;
    text-align: center;
  }
`;

const MonoNote = styled.span`
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 11px;
  letter-spacing: 0.04em;
  color: rgba(177, 178, 179, 0.65);
`;

const Footer = () => {
  const navItems = [
    "About",
    "Skills",
    "Experience",
    "Projects",
    "Education",
    "Certifications",
    "Contact",
  ];

  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(Bio.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <FooterContainer>
      <FooterWrapper>
        <TopRow>
          <BrandGroup>
            <BrandMark aria-hidden="true">HS</BrandMark>
            <BrandMeta>
              <BrandName>{Bio.name}</BrandName>
              <BrandRole>MERN Stack Developer</BrandRole>
            </BrandMeta>
          </BrandGroup>

          <Nav aria-label="Footer navigation">
            {navItems.map((item) => (
              <NavLink key={item} href={`#${item}`}>
                {item}
              </NavLink>
            ))}
          </Nav>

          <ActionsGroup>
            <CopyEmailPill
              type="button"
              $copied={copied}
              onClick={handleCopyEmail}
              aria-label="Copy email address"
            >
              {copied ? <Check size={13} /> : <Copy size={13} />}
              {copied ? "Email Copied" : "Copy Email"}
            </CopyEmailPill>

            <IconButton
              href={Bio.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={15} />
            </IconButton>

            <IconButton
              href={Bio.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={15} />
            </IconButton>

            <IconButton href={`mailto:${Bio.email}`} aria-label="Email">
              <Mail size={15} />
            </IconButton>
          </ActionsGroup>
        </TopRow>

        <BottomRow>
          <span>
            &copy; {new Date().getFullYear()} {Bio.name}. All rights reserved.
          </span>
          <MonoNote>HYDERABAD, INDIA · BUILT WITH REACT</MonoNote>
        </BottomRow>
      </FooterWrapper>
    </FooterContainer>
  );
};

export default Footer;
