import styled from "styled-components";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <Wrapper>
      <Heading>404 - Page Not Found</Heading>
      <Message>The page you are looking for does not exist.</Message>
      <StyledLink to="/">Go back home</StyledLink>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  background: #0f0f0f;
  color: #ffffff;
`;

const Heading = styled.h1`
  font-size: 2rem;
  font-weight: 700;
`;

const Message = styled.p`
  font-size: 1rem;
  opacity: 0.8;
`;

const StyledLink = styled(Link)`
  color: #61dafb;
  text-decoration: none;
  font-size: 1rem;
  border-bottom: 1px solid transparent;
  transition: 0.2s ease;

  &:hover {
    border-color: #61dafb;
  }
`;
