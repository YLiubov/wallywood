import { useState, type FormEvent } from "react";
import styled from "styled-components";
import { login } from "../services/api";
import { theme } from "../styles/Theme.styled";

const Page = styled.section`
  max-width: 420px;
  padding: 28px 0;

  h1 {
    color: ${theme.colors.primary};
  }
`;

const Form = styled.form`
  display: grid;
  gap: 14px;

  label {
    display: grid;
    gap: 6px;
  }

  input {
    padding: 9px;
    border: 1px solid ${theme.colors.btncolor};
  }

  button {
    justify-self: start;
    padding: 8px 18px;
    color: ${theme.colors.text};
    background: ${theme.colors.btncolor};
    border: 1px solid ${theme.colors.text};
    cursor: pointer;
  }
`;

const tokenKey = "wallywood-access-token";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState(() => localStorage.getItem(tokenKey));
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await login(email, password);
      localStorage.setItem(tokenKey, response.accessToken);
      setToken(response.accessToken);
      setPassword("");
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Kunne ikke logge ind.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleLogout() {
    localStorage.removeItem(tokenKey);
    setToken(null);
  }

  return (
    <Page>
      <h1>Login</h1>
      {token ? (
        <>
          <p>Du er logget ind.</p>
          <button type="button" onClick={handleLogout}>
            Log ud
          </button>
        </>
      ) : (
        <Form onSubmit={handleSubmit}>
          <label>
            Email
            <input
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>
          <label>
            Adgangskode
            <input
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>
          {error && <p role="alert">{error}</p>}
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Logger ind..." : "Log ind"}
          </button>
        </Form>
      )}
    </Page>
  );
}
