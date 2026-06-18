const services = [
  {
    n: "01",
    title: "Сайты под ключ",
    out: "Чтобы вас находили и вам доверяли",
    desc: "Лендинги, корпоративные сайты, интернет-витрины. Адаптив, быстрая загрузка, готовность к рекламе.",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M3 9h18M8 21h8" />
      </svg>
    ),
  },
  {
    n: "02",
    title: "Telegram-боты",
    out: "Работают за вас 24/7",
    desc: "Приём заказов, онлайн-запись, поддержка, рассылки, оплата прямо в боте.",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="7" width="16" height="13" rx="3" />
        <path d="M12 3v4M9 13h0M15 13h0M9 17h6" />
      </svg>
    ),
  },
  {
    n: "03",
    title: "Веб-сервисы и приложения",
    out: "Автоматизирую вашу рутину",
    desc: "Личные кабинеты, мини-CRM, дашборды, внутренние инструменты под задачу.",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="8" height="8" rx="2" />
        <rect x="13" y="3" width="8" height="8" rx="2" />
        <rect x="3" y="13" width="8" height="8" rx="2" />
        <rect x="13" y="13" width="8" height="8" rx="2" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section className="sec" id="services">
      <div className="wrap">
        <div className="shead reveal">
          <div className="ttl">
            <span className="idx">01 — Услуги</span>
            <h2>Что я делаю</h2>
          </div>
          <p className="lead">
            Три направления. Везде говорю результатом, а не технологиями.
          </p>
        </div>
        <div className="serv">
          {services.map((s) => (
            <div className="scard reveal" key={s.n}>
              <span className="n mono">{s.n}</span>
              <div className="ic">{s.icon}</div>
              <h3>{s.title}</h3>
              <div className="out">{s.out}</div>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
