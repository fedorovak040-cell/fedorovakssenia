export default function PostList({ posts, onDelete }) {
  if (posts.length === 0) return <p>Постов пока нет</p>;
  return (
    <div>
      {posts.map((p) => (
        <article key={p.id}>
          <h3>{p.title}</h3>
          <p>{p.text}</p>
          <small>{new Date(p.date).toLocaleString("ru-RU")}</small>
          <button onClick={() => onDelete(p.id)}>Удалить</button>
        </article>
      ))}
    </div>
  );
}