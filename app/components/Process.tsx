const steps = [
  { n: "01", title: "Обсуждаем задачу", desc: "Разбираемся, что нужно бизнесу и какой результат важен." },
  { n: "02", title: "Смета и сроки", desc: "Фиксирую стоимость и дедлайн до старта работы." },
  { n: "03", title: "Разработка", desc: "Делаю и показываю промежуточные результаты, а не пропадаю." },
  { n: "04", title: "Запуск", desc: "Выкатываю проект, передаю доступы и исходники." },
  { n: "05", title: "Поддержка", desc: "Остаюсь на связи и помогаю после запуска." },
];

export default function Process() {
  return (
    <section className="sec dark" id="process">
      <div className="wrap">
        <div className="shead reveal">
          <div className="ttl">
            <span className="idx">04 — Процесс</span>
            <h2>Как я работаю</h2>
          </div>
          <p className="lead">
            Прозрачно на каждом шаге. Вы всегда знаете, что происходит.
          </p>
        </div>
        <div className="steps">
          {steps.map((s) => (
            <div className="step reveal" key={s.n}>
              <div className="num">{s.n}</div>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
