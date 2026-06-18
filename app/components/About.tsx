const points = [
  {
    title: "Думаю про ваш результат",
    desc: "Не «сделать задачу», а чтобы сайт или бот реально приносил клиентов.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="12" cy="12" r="1" />
      </svg>
    ),
  },
  {
    title: "Работаете напрямую со мной",
    desc: "Без менеджеров-посредников и наценок агентства. Один человек отвечает за всё.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4" />
        <path d="M5 21a7 7 0 0 1 14 0" />
      </svg>
    ),
  },
  {
    title: "Делаю на годы, а не на сдачу",
    desc: "Чистый код, стабильность и поддержка после запуска — как со своим продуктом.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
];

export default function About() {
  return (
    <section className="sec dark" id="about">
      <div className="wrap">
        <div className="founder">
          <div className="reveal">
            <span className="idx">02 — Почему я</span>
            <h2>Я не просто пишу код — я строю продукты</h2>
            <p className="body">
              Я спроектировал, разработал и запустил TrustScan — SaaS-платформу,
              которая работает в реальном продакшене. В одиночку. Я знаю, что
              значит довести проект до конца, держать его стабильным и думать про
              результат, а не «сдал и забыл». Тот же подход приношу в ваш проект.
            </p>
          </div>
          <div className="fpoints reveal">
            {points.map((p) => (
              <div className="fpoint" key={p.title}>
                <span className="ic">{p.icon}</span>
                <div>
                  <h4>{p.title}</h4>
                  <p>{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
