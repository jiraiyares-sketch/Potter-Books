
import { useState } from "react";

function BookDetails({ book }) {
  const [imageError, setImageError] = useState(false);

  if (!book) {
    return (
      <p className="instruction">
        Selecione um livro para visualizar os detalhes.
      </p>
    );
  }

  const year = new Date(book.releaseDate).getFullYear();

  return (
    <article className="book-card">
      {!imageError && book.cover ? (
        <img
          src={book.cover}
          alt={`Capa do livro ${book.title}`}
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="no-cover">
          Capa não disponível
        </div>
      )}

      <div className="book-info">
        <h2>{book.title}</h2>

        <p>
          <strong>Ano de publicação:</strong> {year}
        </p>

        <p><strong>Descrição:</strong></p>

        <p>{book.description || "Descrição não disponível."}</p>

        <p>
          <strong>Número de páginas:</strong>{" "}
          {book.pages ?? "Não informado"}
        </p>
      </div>
    </article>
  );
}

export default BookDetails;
