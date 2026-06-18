const stack = ["Go", "PostgreSQL", "Redis", "React", "Next.js"];

const guarantees = [
  "Фиксированная смета и согласованные сроки",
  "Доступы и исходный код остаются у вас",
  "Правки в процессе работы, а не «по факту»",
  "Поддержка после запуска",
];

function Check() {
  return (
    <span className="ic">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6 9 17l-5-5" />
      </svg>
    </span>
  );
}

export default function Trust() {
  return (
    <section className="sec tint" id="trust">
      <div className="wrap">
        <div className="shead reveal">
          <div className="ttl">
            <span className="idx">05 — Доверие</span>
            <h2>Почему мне можно доверять</h2>
          </div>
        </div>
        <div className="trust-grid reveal">
          <div>
            <h3>На чём строю</h3>
            <div className="chips">
              {stack.map((s) => (
                <span className="chip" key={s}>
                  {s}
                </span>
              ))}
            </div>
            <p
              style={{
                color: "var(--muted)",
                fontSize: "14.5px",
                marginTop: "16px",
                maxWidth: "380px",
              }}
            >
              Современные и надёжные технологии, на которых работают крупные
              сервисы.
            </p>
          </div>
          <div>
            <h3>Что вы получаете</h3>
            <div className="glist">
              {guarantees.map((g) => (
                <div className="g" key={g}>
                  <Check />
                  {g}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
