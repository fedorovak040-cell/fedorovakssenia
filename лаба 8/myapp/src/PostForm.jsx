import { useState } from "react";

export default function PostForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!title.trim() || !text.trim()) return;
    onAdd(title.trim(), text.trim());
    setTitle("");
    setText("");
  };

  return (
    <form onSubmit={submit}>
      <input placeholder="Название" value={title} onChange={(e) => setTitle(e.target.value)} required />
      <textarea placeholder="Текст поста" value={text} onChange={(e) => setText(e.target.value)} required />
      <button type="submit">Опубликовать</button>
    </form>
  );
}