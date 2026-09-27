import styled from "styled-components";
import { theme } from "../../../styles/Theme.styled";

export const FooterWrapper = styled.footer`
  display: flex;
  justify-content: space-between;
  gap: 24px;
  padding: 14px 0 18px;
  margin-top: 28px;
  border-top: 1px solid ${theme.colors.btncolor};
  color: ${theme.colors.text};
  font-size: 14px;

  @media (max-width: ${theme.breakpoints.mobile}) {
    flex-direction: column;
  }
`;

export const FooterTitle = styled.strong`
  display: block;
  margin-bottom: 8px;
  color: ${theme.colors.primary};
`;
