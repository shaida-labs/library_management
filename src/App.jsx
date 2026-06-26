import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import API from "./services/api";
import {
  checkLogin,
  isUserLoggedIn,
  removeLogin,
  saveLogin,
} from "./utils/auth";

import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import DashboardLayout from "./pages/DashboardLayout";
import Home from "./pages/Home";
import BooksList from "./pages/BooksList";
import AddBook from "./pages/AddBook";
import EditBook from "./pages/EditBook";
import NotFound from "./pages/NotFound";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(isUserLoggedIn());
  const [books, setBooks] = useState([]);

  useEffect(() => {
  document.title = isLoggedIn ? "Library Dashboard" : "Library Login";

  if (isLoggedIn) {
    fetchBooks();
  }
}, [isLoggedIn]);

  function handleLogin(username, password) {
    const isValidUser = checkLogin(username, password);

    if (isValidUser) {
      saveLogin();
      setIsLoggedIn(true);

      return {
        success: true,
      };
    }

    return {
      success: false,
      message: "Invalid username or password",
    };
  }

  function handleLogout() {
    removeLogin();
    setIsLoggedIn(false);
  }

  async function addBook(newBook) {
  try {
    await API.post("/books", newBook);
    fetchBooks();
  } catch (error) {
    console.error(error);
  }
}

    


 async function deleteBook(bookId) {

  try {

    // Confirmation popup
    const confirmDelete = window.confirm(

      "Are you sure you want to delete this book?"

    );

    if (!confirmDelete) {

      return;

    }

    // Send DELETE request
    await API.delete(`/books/${bookId}`);

    // Refresh list
    fetchBooks();

  }

  catch (error) {

    console.error(error);

  }

}
  async function fetchBooks() {
  try {
    const response = await API.get("/books");
    setBooks(response.data);
  } catch (error) {
    console.error(error);
  }
}

 async function updateBook(bookId, updatedBook) {

  try {

    // Send PUT request to backend
    await API.put(`/books/${bookId}`, updatedBook);

    // Reload updated books
    fetchBooks();

  }

  catch (error) {

    console.error(error);

  }

}

  return (
    <Routes>
      <Route
        path="/"
        element={
          isLoggedIn ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      <Route
        path="/login"
        element={<Login isLoggedIn={isLoggedIn} onLogin={handleLogin} />}
      />

      <Route element={<ProtectedRoute isLoggedIn={isLoggedIn} />}>
        <Route
          path="/dashboard"
          element={<DashboardLayout onLogout={handleLogout} />}
        >
          <Route index element={<Home books={books} />} />

          <Route
            path="books"
            element={<BooksList books={books} onDeleteBook={deleteBook} />}
          />

          <Route path="books/add" element={<AddBook onAddBook={addBook} />} />

          <Route
            path="books/edit/:id"
            element={<EditBook books={books} onUpdateBook={updateBook} />}
          />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );


}
export default App;

