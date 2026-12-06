import { useState, useMemo } from "react";

const empty = { name: "", price: "", qty: "" };

function validate({ name, price, qty }) {
  const e = {};
  if (!name.trim()) e.name = "Введите название";
  if (price === "" || isNaN(price) || Number(price) <= 0) e.price = "Цена должна быть больше 0";
  if (qty === "" || !Number.isInteger(Number(qty)) || Number(qty) < 1) e.qty = "Количество — целое число ≥ 1";
  return e;
}

export default function ProductCalculator() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [editingId, setEditingId] = useState(null);

  const total = useMemo(
    () => products.reduce((s, p) => s + p.price * p.qty, 0),
    [products]
  );

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    const item = { name: form.name.trim(), price: Number(form.price), qty: Number(form.qty) };
    if (editingId) {
      setProducts(products.map((p) => (p.id === editingId ? { ...p, ...item } : p)));
    } else {
      setProducts([...products, { id: Date.now(), ...item }]);
    }
    reset();
  };

  const reset = () => { setForm(empty); setErrors({}); setEditingId(null); };

  const startEdit = (p) => {
    setEditingId(p.id);
    setForm({ name: p.name, price: String(p.price), qty: String(p.qty) });
    setErrors({});
  };

  const remove = (id) => {
    setProducts(products.filter((p) => p.id !== id));
    if (editingId === id) reset();
  };

  return (
    <div className="container">
      <h1>Калькулятор продуктов</h1>
      <form onSubmit={onSubmit} noValidate>
        <div>
          <input name="name" placeholder="Название" value={form.name} onChange={onChange} />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>
        <div>
          <input name="price" type="number" step="0.01" placeholder="Цена за единицу" value={form.price} onChange={onChange} />
          {errors.price && <span className="error">{errors.price}</span>}
        </div>
        <div>
          <input name="qty" type="number" placeholder="Количество" value={form.qty} onChange={onChange} />
          {errors.qty && <span className="error">{errors.qty}</span>}
        </div>
        <button type="submit">{editingId ? "Сохранить" : "Добавить"}</button>
        {editingId && <button type="button" onClick={reset}>Отмена</button>}
      </form>

      <table>
        <thead>
          <tr><th>Название</th><th>Цена</th><th>Кол-во</th><th>Сумма</th><th></th></tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id} onDoubleClick={() => startEdit(p)} className={p.id === editingId ? "editing" : ""}>
              <td>{p.name}</td>
              <td>{p.price.toFixed(2)}</td>
              <td>{p.qty}</td>
              <td>{(p.price * p.qty).toFixed(2)}</td>
              <td>
                <button onClick={() => startEdit(p)}>Редактировать</button>
                <button onClick={() => remove(p.id)}>Удалить</button>
              </td>
            </tr>
          ))}
          {products.length === 0 && <tr><td colSpan="5">Список пуст</td></tr>}
        </tbody>
      </table>
      <h2>Итого: {total.toFixed(2)} ₽</h2>
    </div>
  );
}