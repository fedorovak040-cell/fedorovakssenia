# TodoMatic — React ToDo list

Приложение по гайду MDN «Getting started with React» (React todo list).

## Запуск

```bash
npm install
npm run dev      # режим разработки, адрес покажет Vite (обычно http://localhost:5173)
npm run build    # сборка в папку dist
```

## Что реализовано (по пунктам задания)

1. **React ToDo app** — структура приложения, стили, JSX (`index.html`, `src/main.jsx`, `src/index.css`).
2. **React components** — компоненты `App`, `Todo`, `Form`, `FilterButton` (`src/components`), передача данных через props.
3. **Events and state** — добавление задач (форма), отметка выполненных (чекбокс), удаление; состояние через `useState`.
4. **Editing, filtering, conditional UI** — редактирование названия (Edit / Save / Cancel), фильтры All / Active / Completed, разный интерфейс в режиме просмотра и редактирования.
5. **Accessibility** — управление фокусом через `useRef`/`useEffect` и хук `usePrevious`: при входе в редактирование фокус в поле ввода, при выходе — на кнопку Edit, после удаления — на заголовок списка; `aria-pressed`, `aria-labelledby`, скрытые подписи для скринридеров.
6. **React resources** — использован раздел «Resources» гайда: официальная документация https://react.dev, документация Vite https://vite.dev.
