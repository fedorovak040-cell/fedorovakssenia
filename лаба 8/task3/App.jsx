import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import { PostsProvider } from "./PostsContext";
import { PostsPage, AddPostPage, PostPage } from "./pages";

export default function App() {
  return (
    <PostsProvider>
      <BrowserRouter>
        <nav>
          <NavLink to="/">Все посты</NavLink> | <NavLink to="/add">Добавить пост</NavLink>
        </nav>
        <div className="container">
          <Routes>
            <Route path="/" element={<PostsPage />} />
            <Route path="/add" element={<AddPostPage />} />
            <Route path="/posts/:id" element={<PostPage />} />
          </Routes>
        </div>
      </BrowserRouter>
    </PostsProvider>
  );
}
