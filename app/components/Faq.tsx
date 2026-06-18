"use client";

import { useRef, useState } from "react";

const items = [
  {
    q: "Сколько стоит проект?",
    a: "Зависит от задачи. Простой лендинг, бот и веб-сервис стоят по-разному. После короткого обсуждения я называю фиксированную стоимость — без сюрпризов по ходу.",
  },
  {
    q: "Сколько времени занимает?",
    a: "Простой сайт или бот — от 1 недели. Точный срок фиксирую вместе со сметой до начала работы.",
  },
  {
    q: "А если мне не понравится результат?",
    a: "Я показываю промежуточные результаты по ходу, поэтому до финала вы уже видите, к чему идём. Правки входят в работу — мы согласуем результат вместе.",
  },
  {
    q: "Что нужно от меня для старта?",
    a: "Достаточно рассказать про бизнес и задачу. Остальное — структуру, тексты, дизайн — я помогу собрать. Технических знаний от вас не требуется.",
  },
  {
    q: "Что с поддержкой после запуска?",
    a: "Остаюсь на связи: помогаю с правками, обновлениями и вопросами. Проект не бросаю после сдачи.",
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const answerRef = useRef<HTMLDivElement>(null);

  return (
    <div className="q-item" aria-expanded={open}>
      <button aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        <span>{q}</span>
        <span className="ai">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
      </button>
      <div
        className="a"
        ref={answerRef}
        style={{
          maxHeight: open ? `${answerRef.current?.scrollHeight ?? 999}px` : "0px",
        }}
      >
        <p>{a}</p>
      </div>
    </div>
  );
}

export default function Faq() {
  return (
    <section className="sec tint" id="faq">
      <div className="wrap">
        <div
          className="shead reveal"
          style={{ justifyContent: "center", textAlign: "center" }}
        >
          <div className="ttl">
            <span className="idx">07 — Вопросы</span>
            <h2>Частые вопросы</h2>
          </div>
        </div>
        <div className="faq">
          {items.map((it) => (
            <FaqItem key={it.q} q={it.q} a={it.a} />
          ))}
        </div>
      </div>
    </section>
  );
}
