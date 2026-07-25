import { useState } from 'react';
import { useMutation, useApolloClient } from '@apollo/client/react';
import { LOGIN } from '../queries';

const LoginForm = ({ show, setToken, setPage }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const client = useApolloClient();
  const [errorMessage, setErrorMessage] = useState(null);

  const [login] = useMutation(LOGIN, {
    onCompleted: (data) => {
      const token = data.login.value;
      setToken(token);
      if (token) {
        setToken(token);
        localStorage.setItem('user-token', token);
        setErrorMessage(null);
        setPage('authors');
        client.resetStore().catch((err) => console.error(err.message));
      } else {
        setErrorMessage('login failed: wrong credentials');
      }
    },
    onError: (error) => {
      setErrorMessage('login failed: ' + error.message);
    },
  });

  if (!show) {
    return null;
  }

  const submit = (event) => {
    event.preventDefault();
    login({ variables: { username, password } });
    setUsername('');
    setPassword('');
  };

  return (
    <div>
      <h2>Login</h2>
      <div>{errorMessage}</div>
      <form onSubmit={submit}>
        <div>
          <label>
            username
            <input
              value={username}
              onChange={({ target }) => setUsername(target.value)}
            />
          </label>
        </div>
        <div>
          <label>
            password
            <input
              type="password"
              value={password}
              onChange={({ target }) => setPassword(target.value)}
            />
          </label>
        </div>
        <button type="submit">login</button>
      </form>
    </div>
  );
};
export default LoginForm;
