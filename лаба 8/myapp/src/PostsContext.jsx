import { createContext, useContext, useState } from "react";

const PostsContext = createContext(null);
export const usePosts = () => useContext(PostsContext);

export function PostsProvider({ children }) {
  const [posts, setPosts] = useState([]);
  const addPost = (title, text) =>
    setPosts((prev) => [{ id: Date.now(), title, text, date: new Date().toISOString() }, ...prev]);
  const deletePost = (id) => setPosts((prev) => prev.filter((p) => p.id !== id));
  return (
    <PostsContext.Provider value={{ posts, addPost, deletePost }}>
      {children}
    </PostsContext.Provider>
  );
}