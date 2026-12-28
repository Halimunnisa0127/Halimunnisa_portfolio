import React, { useRef, useState } from "react";
import styled, { keyframes } from "styled-components";
import emailjs from "@emailjs/browser";
import { Mail, Phone, MapPin, Send, ArrowUpRight, Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Bio } from "../../data/constants";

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
  padding: 64px 16px 40px;
  width: 100%;
  box-sizing: border-box;
`;

const Wrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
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
  margin: 0;

  @media (max-width: 768px) {
    font-size: 32px;
  }
`;

const Desc = styled.p`
  font-size: 15.5px;
  text-align: center;
  max-width: 600px;
  line-height: 1.55;
  color: ${({ theme }) => theme.text_secondary};
  margin: 4px 0 24px;

  @media (max-width: 768px) {
    font-size: 14px;
    margin-bottom: 18px;
  }
`;

const ContactGrid = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1.35fr;
  gap: 22px;
  align-items: stretch;
  animation: ${rise} 0.4s ease;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

const GlassCardBase = styled.div`
  position: relative;
  border-radius: 18px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  background: rgba(17, 25, 40, 0.83);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.28),
    inset 0 0 0 1px rgba(255, 255, 255, 0.08);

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
  }

  @media (max-width: 640px) {
    padding: 20px;
  }
`;

const InfoCard = styled(GlassCardBase)`
  justify-content: space-between;
  gap: 18px;
`;

const InfoHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const AvailabilityBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  width: fit-content;
  padding: 5px 12px;
  border-radius: 999px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: #22d3ee;
  background: rgba(34, 211, 238, 0.1);
  border: 1px solid rgba(34, 211, 238, 0.28);
`;

const StatusDot = styled.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #22d3ee;
  box-shadow: 0 0 8px #22d3ee;
`;

const InfoTitle = styled.h3`
  font-size: 21px;
  font-weight: 700;
  line-height: 1.3;
  color: ${({ theme }) => theme.text_primary};
  margin: 2px 0 0;
`;

const InfoText = styled.p`
  font-size: 13.5px;
  line-height: 1.55;
  color: ${({ theme }) => theme.text_secondary};
  margin: 0;
`;

const ChannelsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const ChannelCard = styled.a`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 12px;
  text-decoration: none;
  background: rgba(9, 9, 23, 0.56);
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition: border-color 0.2s ease, background 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: rgba(167, 119, 227, 0.48);
    background: rgba(133, 76, 230, 0.1);
    transform: translateX(2px);
  }
`;

const ChannelStatic = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 12px;
  background: rgba(9, 9, 23, 0.56);
  border: 1px solid rgba(255, 255, 255, 0.08);
`;

const ChannelLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
`;

const ChannelIcon = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 10px;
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

const ChannelMeta = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

const ChannelLabel = styled.span`
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(177, 178, 179, 0.65);
`;

const ChannelValue = styled.span`
  font-size: 13.5px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const SocialRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
`;

const SocialPill = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 14px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  text-decoration: none;
  color: ${({ $accent, theme }) => ($accent ? "#22d3ee" : theme.text_primary)};
  background: ${({ $accent }) =>
    $accent ? "rgba(34, 211, 238, 0.1)" : "rgba(9, 9, 23, 0.6)"};
  border: 1px solid
    ${({ $accent }) =>
      $accent ? "rgba(34, 211, 238, 0.55)" : "rgba(255, 255, 255, 0.12)"};
  transition: border-color 0.2s ease, color 0.2s ease, transform 0.2s ease,
    background 0.2s ease;

  &:hover {
    border-color: rgba(34, 211, 238, 0.8);
    background: rgba(34, 211, 238, 0.16);
    color: #22d3ee;
    transform: translateY(-2px);
  }
`;

const ContactForm = styled(GlassCardBase).attrs({ as: "form" })`
  gap: 14px;
`;

const FormHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
`;

const ContactTitle = styled.h3`
  font-size: 20px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  margin: 0;
`;

const FormCode = styled.span`
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.08em;
  color: rgba(177, 178, 179, 0.68);
  text-transform: uppercase;
`;

const FieldRow = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const FieldLabel = styled.label`
  font-size: 12px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_secondary};
`;

const inputStyles = `
  width: 100%;
  box-sizing: border-box;
  background-color: rgba(9, 9, 23, 0.62);
  border: 1px solid rgba(255, 255, 255, 0.1);
  outline: none;
  font-size: 14px;
  border-radius: 10px;
  padding: 11px 14px;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;

  &::placeholder {
    color: rgba(177, 178, 179, 0.45);
  }

  &:focus {
    border-color: rgba(34, 211, 238, 0.7);
    box-shadow: 0 0 0 3px rgba(34, 211, 238, 0.12);
  }
`;

const ContactInput = styled.input`
  ${inputStyles}
  color: ${({ theme }) => theme.text_primary};
`;

const ContactInputMessage = styled.textarea`
  ${inputStyles}
  color: ${({ theme }) => theme.text_primary};
  resize: vertical;
  min-height: 112px;
`;

const ContactButton = styled.button`
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: linear-gradient(135deg, #854ce6, #22d3ee);
  padding: 12px 18px;
  border-radius: 11px;
  border: none;
  color: #ffffff;
  font-size: 14.5px;
  font-weight: 700;
  letter-spacing: 0.03em;
  cursor: pointer;
  box-shadow: 0 8px 22px rgba(133, 76, 230, 0.32);
  transition: opacity 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 12px 28px rgba(34, 211, 238, 0.3);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const StatusMessage = styled.div`
  padding: 10px 14px;
  border-radius: 10px;
  font-size: 13.5px;
  font-weight: 500;
  text-align: center;
  background: ${({ $type }) =>
    $type === "success"
      ? "rgba(34, 197, 94, 0.14)"
      : "rgba(239, 68, 68, 0.14)"};
  border: 1px solid
    ${({ $type }) =>
      $type === "success"
        ? "rgba(34, 197, 94, 0.4)"
        : "rgba(239, 68, 68, 0.4)"};
  color: ${({ $type }) => ($type === "success" ? "#86efac" : "#fca5a5")};
`;

const Contact = () => {
  const form = useRef();
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);

    const serviceId =
      import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_tkqk4si";
    const templateId =
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_b3pvplq";
    const publicKey =
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "Z9kDrdqqgoo879J_1";

    emailjs.sendForm(serviceId, templateId, form.current, publicKey).then(
      () => {
        setStatus({
          type: "success",
          text: "Message sent! I will get back to you soon.",
        });
        form.current.reset();
        setSending(false);
      },
      (error) => {
        setStatus({
          type: "error",
          text: `Failed to send message: ${error?.text || "Please try again."}`,
        });
        setSending(false);
      }
    );
  };

  return (
    <Container id="Contact">
      <Wrapper>
        <Eyebrow>· CONTACT ·</Eyebrow>
        <Title>Get In Touch</Title>
        <Desc>
          Feel free to reach out to me for any questions, collaborations, or
          full-stack opportunities.
        </Desc>

        <ContactGrid>
          <InfoCard>
            <InfoHeader>
              <AvailabilityBadge>
                <StatusDot aria-hidden="true" />
                Open to Opportunities
              </AvailabilityBadge>
              <InfoTitle>Let’s build something great together.</InfoTitle>
              <InfoText>
                Available for full-stack MERN roles, production SaaS apps, and
                AI-powered web engineering.
              </InfoText>
            </InfoHeader>

            <ChannelsList>
              <ChannelCard href={`mailto:${Bio.email}`}>
                <ChannelLeft>
                  <ChannelIcon aria-hidden="true">
                    <Mail size={16} />
                  </ChannelIcon>
                  <ChannelMeta>
                    <ChannelLabel>Email</ChannelLabel>
                    <ChannelValue>{Bio.email}</ChannelValue>
                  </ChannelMeta>
                </ChannelLeft>
                <ArrowUpRight size={15} color="#94a3b8" aria-hidden="true" />
              </ChannelCard>

              <ChannelCard href={`tel:${Bio.phone.replace(/\s+/g, "")}`}>
                <ChannelLeft>
                  <ChannelIcon aria-hidden="true">
                    <Phone size={16} />
                  </ChannelIcon>
                  <ChannelMeta>
                    <ChannelLabel>Phone</ChannelLabel>
                    <ChannelValue>{Bio.phone}</ChannelValue>
                  </ChannelMeta>
                </ChannelLeft>
                <ArrowUpRight size={15} color="#94a3b8" aria-hidden="true" />
              </ChannelCard>

              <ChannelStatic>
                <ChannelIcon aria-hidden="true">
                  <MapPin size={16} />
                </ChannelIcon>
                <ChannelMeta>
                  <ChannelLabel>Location</ChannelLabel>
                  <ChannelValue>Hyderabad, India</ChannelValue>
                </ChannelMeta>
              </ChannelStatic>
            </ChannelsList>

            <SocialRow>
              <SocialPill
                $accent
                href={Bio.resume}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download size={14} /> Download Resume
              </SocialPill>
              <SocialPill
                href={Bio.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub size={14} /> GitHub
              </SocialPill>
              <SocialPill
                href={Bio.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedin size={14} /> LinkedIn
              </SocialPill>
            </SocialRow>
          </InfoCard>

          <ContactForm ref={form} onSubmit={handleSubmit}>
            <FormHeader>
              <ContactTitle>Send a Message</ContactTitle>
              <FormCode>DIRECT_MAIL</FormCode>
            </FormHeader>

            <FieldRow>
              <FieldGroup>
                <FieldLabel htmlFor="contact-name">Your Name</FieldLabel>
                <ContactInput
                  id="contact-name"
                  placeholder="Halimunnisa / John Doe"
                  name="from_name"
                  required
                />
              </FieldGroup>
              <FieldGroup>
                <FieldLabel htmlFor="contact-email">Your Email</FieldLabel>
                <ContactInput
                  id="contact-email"
                  type="email"
                  placeholder="you@example.com"
                  name="from_email"
                  required
                />
              </FieldGroup>
            </FieldRow>

            <FieldGroup>
              <FieldLabel htmlFor="contact-subject">Subject</FieldLabel>
              <ContactInput
                id="contact-subject"
                placeholder="Project inquiry or role opportunity"
                name="subject"
              />
            </FieldGroup>

            <FieldGroup>
              <FieldLabel htmlFor="contact-message">Message</FieldLabel>
              <ContactInputMessage
                id="contact-message"
                placeholder="Write your message here..."
                name="message"
                rows={4}
                required
              />
            </FieldGroup>

            {status && (
              <StatusMessage role="status" $type={status.type}>
                {status.text}
              </StatusMessage>
            )}

            <ContactButton type="submit" disabled={sending}>
              <Send size={15} aria-hidden="true" />
              {sending ? "Sending..." : "Send Message"}
            </ContactButton>
          </ContactForm>
        </ContactGrid>
      </Wrapper>
    </Container>
  );
};

export default Contact;
