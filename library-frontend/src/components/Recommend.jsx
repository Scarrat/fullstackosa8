import { useQuery } from '@apollo/client/react';
import { ALL_BOOKS, ME } from '../queries';

const Recommend = ({ show }) => {
  const booksResult = useQuery(ALL_BOOKS);
  const userResult = useQuery(ME, {
    fetchPolicy: 'network-only',
  });
  console.log('UserResult:', userResult.data);

  if (!show) {
    return null;
  }

  if (userResult.loading || booksResult.loading) {
    return <div>loading...</div>;
  }

  const user = userResult.data?.me;
  const books = booksResult.data?.allBooks || [];
  const favoriteGenre = user?.favoriteGenre;

  let booksToShow = [];
  if (favoriteGenre) {
    booksToShow = books.filter((b) => b.genres.includes(favoriteGenre));
  }

  return (
    <div>
      <h2>recommendations</h2>
      <p>
        books in your favorite genre <strong>{favoriteGenre}</strong>
      </p>
      <table>
        <tbody>
          <tr>
            <th></th>
            <th>author</th>
            <th>published</th>
          </tr>
          {booksToShow.map((b) => (
            <tr key={b.title || b.id}>
              <td>{b.title}</td>
              <td>{b.author.name}</td>
              <td>{b.published}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Recommend;
