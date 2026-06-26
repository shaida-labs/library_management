import { Link, useNavigate, useParams } from "react-router-dom";
import BookForm from "../components/BookForm";

function EditBook({ books, onUpdateBook }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const bookToEdit = books.find((book) => book._id === id);

if (!bookToEdit) {
  return (
    <section>
      <h2>Book Not Found</h2>
      <p>
        The selected book does not exist.
      </p>
    </section>
  );
}

 async function handleUpdateBook(updatedBook) {
  // Call App.jsx update function
  await onUpdateBook(
    id,
    updatedBook
  );
  // Go back to books page
  navigate("/dashboard/books");
}

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>Edit Book</h1>
          <p>Update an existing book using the same reusable form.</p>
        </div>
      </div>

      <BookForm
        initialValues={bookToEdit}
        buttonText="Update Book"
        onSubmit={handleUpdateBook}
      />
    </section>
  );
}

export default EditBook;
