import { useState } from "react";
import PostForm from "./PostForm";
import PostList from "./PostList";

export default function AppComponent() {
  const [posts, setPosts] = useState([]);

  const addPost = (title, text) =>
    setPosts([{ id: Date.now(), title, text, date: new Date().toISOString() }, ...posts]);

  const deletePost = (id) => setPosts(posts.filter((p) => p.id !== id));

  return (
    <div className="container">
      <h1>Посты</h1>
      <PostForm onAdd={addPost} />
      <PostList posts={posts} onDelete={deletePost} />
    </div>
  );
}