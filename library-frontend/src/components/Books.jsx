import { useQuery } from '@apollo/client/react';
import { ALL_BOOKS } from '../queries';
import { useState } from 'react';

const Books = ({ show }) => {
  const [selectedGenre, setSelectedGenre] = useState('all genres');
  let genreVariable = null;
  if (selectedGenre !== 'all genres') {
    genreVariable = selectedGenre;
  }

  const result = useQuery(ALL_BOOKS, {
    variables: { genre: genreVariable },
  });

  const allBooksResult = useQuery(ALL_BOOKS);

  if (!show) {
    return null;
  }
  if (result.loading || allBooksResult.loading) {
    return <div>loading...</div>;
  }

  const allBooks = allBooksResult.data?.allBooks || [];
  const genres = [];
  allBooks.forEach((book) => {
    book.genres.forEach((genre) => {
      if (!genres.includes(genre)) {
        genres.push(genre);
      }
    });
  });
  let books = [];
  if (selectedGenre === 'all genres') {
    books = allBooks;
  } else {
    books = result.data?.allBooks || [];
  }

  return (
    <div>
      <h2>books</h2>
      {selectedGenre !== 'all genres' && (
        <p>
          in genre <strong>{selectedGenre}</strong>
        </p>
      )}
      <table>
        <tbody>
          <tr>
            <th></th>
            <th>author</th>
            <th>published</th>
          </tr>
          {books.map((b) => (
            <tr key={b.title || b.id}>
              <td>{b.title}</td>
              <td>{b.author.name}</td>
              <td>{b.published}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div>
        {genres.map((genre) => (
          <button key={genre} onClick={() => setSelectedGenre(genre)}>
            {genre}
          </button>
        ))}
        <button onClick={() => setSelectedGenre('all genres')}>
          all genres
        </button>
      </div>
    </div>
  );
};

export default Books;
