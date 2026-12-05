import { useEffect, useRef } from "react";

// Хук возвращает значение, которое было у переменной при предыдущем рендере
export default function usePrevious(value) {
  const ref = useRef(null);
  useEffect(() => {
    ref.current = value;
  });
  return ref.current;
}
