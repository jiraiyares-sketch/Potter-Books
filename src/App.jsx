
import { useState } from "react";
import BookList from "./components/BookList/BookList";
import BookDetails from "./components/BookDetails/BookDetails";
import "./App.css";

function App() {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  async function buscarLivros() {
    setLoading(true);
    setError("");
    setSearched(true);
    setSelectedBook(null);

    try {
      const response = await fetch(
        "https://potterapi-fedeperin.vercel.app/en/books"
      );

      if (!response.ok) {
        throw new Error("Não foi possível consultar os livros.");
      }

      const data = await response.json();

      setBooks(data);
    } catch (err) {
      setError(err.message || "Ocorreu um erro inesperado.");
      setBooks([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container">
      <header className="header">
        <p className="subtitle">MUNDO DA MAGIA</p>
        <h1>Catálogo de Livros</h1>
        <h2>Harry Potter</h2>
        <p className="description">
          Explore os livros e descubra os detalhes de cada aventura.
        </p>

        <button
          type="button"
          className="search-button"
          onClick={buscarLivros}
          disabled={loading}
        >
          {loading ? "Buscando..." : "Buscar Livros"}
        </button>
      </header>

      {loading && (
        <p className="loading">Carregando livros...</p>
      )}

      {error && (
        <p className="error">{error}</p>
      )}

      <section className="content">
        <div className="list-section">
          <h2>Lista de livros</h2>

          {!searched && (
            <p className="empty-message">
              Clique em Buscar Livros para carregar a coleção.
            </p>
          )}

          {searched && !loading && !error && books.length === 0 && (
            <p className="empty-message">
              Nenhum livro encontrado.
            </p>
          )}

          {!loading && !error && (
            <BookList
              books={books}
              onSelectBook={setSelectedBook}
            />
          )}
        </div>

        <div className="details-section">
          <h2>Detalhes do livro</h2>
          <BookDetails book={selectedBook} />
        </div>
      </section>

      <footer className="footer">
        <p>Catálogo de Livros — Harry Potter</p>
        <p>Projeto desenvolvido com React e PotterAPI</p>
      </footer>
    </main>
  );
}

export default App;
