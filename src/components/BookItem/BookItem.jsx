
function BookItem({ book, onSelectBook }) {
  const year = new Date(book.releaseDate).getFullYear();

  return (
    <li className="book-item">
      <button onClick={() => onSelectBook(book)}>
        <strong>{book.title}</strong>
        <span>{year}</span>
      </button>
    </li>
  );
}

export default BookItem;
