export default function FinalCta() {
  return (
    <section style={{ padding: "0 0 96px" }}>
      <div className="wrap">
        <div className="final reveal">
          <h2>Расскажите про вашу задачу — предложу решение бесплатно</h2>
          <p>Без обязательств. Напишите в Telegram — отвечу в течение часа.</p>
          <div
            style={{
              display: "flex",
              gap: "13px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <a className="btn btn-w" href="https://t.me/Trust_Scan_AAA" target="_blank" rel="noopener">
              Написать в Telegram
            </a>
            <a className="btn btn-t" href="https://wa.me/77014444345" target="_blank" rel="noopener">
              Получить расчёт
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
