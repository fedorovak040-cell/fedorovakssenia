import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { usePosts } from "./PostsContext";

export function PostsPage() {
  const { posts, deletePost } = usePosts();
  return (
    <div>
      <h1>Список постов</h1>
      {posts.length === 0 && <p>Постов пока нет</p>}
      {posts.map((p) => (
        <article key={p.id}>
          <h3><Link to={`/posts/${p.id}`}>{p.title}</Link></h3>
          <small>{new Date(p.date).toLocaleString("ru-RU")}</small>
          <button onClick={() => deletePost(p.id)}>Удалить</button>
        </article>
      ))}
    </div>
  );
}

export function AddPostPage() {
  const { addPost } = usePosts();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!title.trim() || !text.trim()) return;
    addPost(title.trim(), text.trim());
    navigate("/");
  };

  return (
    <form onSubmit={submit}>
      <h1>Новый пост</h1>
      <input placeholder="Название" value={title} onChange={(e) => setTitle(e.target.value)} required />
      <textarea placeholder="Текст поста" value={text} onChange={(e) => setText(e.target.value)} required />
      <button type="submit">Опубликовать</button>
    </form>
  );
}

export function PostPage() {
  const { id } = useParams();
  const { posts, deletePost } = usePosts();
  const navigate = useNavigate();
  const post = posts.find((p) => String(p.id) === id);

  if (!post) return <div><p>Пост не найден</p><Link to="/">← К списку</Link></div>;

  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.text}</p>
      <small>{new Date(post.date).toLocaleString("ru-RU")}</small>
      <div>
        <Link to="/">← К списку</Link>{" "}
        <button onClick={() => { deletePost(post.id); navigate("/"); }}>Удалить</button>
      </div>
    </article>
  );
}