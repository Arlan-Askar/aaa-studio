export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <div className="brand">
              <span
                style={{
                  display: "inline-block",
                  width: "13px",
                  height: "13px",
                  borderRadius: "4px",
                  background: "var(--violet)",
                  marginRight: "9px",
                }}
              />
              <span
                style={{
                  fontFamily: "'Archivo', sans-serif",
                  fontWeight: 800,
                  fontSize: "22px",
                }}
              >
                AAA Studio
              </span>
            </div>
            <p style={{ fontSize: "14px", maxWidth: "280px" }}>
              Разработка сайтов, Telegram-ботов и веб-сервисов под ключ.
              Основатель — Arlan Askar, автор TrustScan AAA.
            </p>
          </div>
          <div className="foot-links">
            <a href="https://t.me/Trust_Scan_AAA" target="_blank" rel="noopener">
              Telegram
            </a>
            <a href="https://wa.me/77014444345" target="_blank" rel="noopener">
              WhatsApp
            </a>
            <a href="mailto:arlan29askar@gmail.com">Email</a>
            <a href="https://github.com/Arlan-Askar/TrustScan-AAA-privacy" target="_blank" rel="noopener">
              GitHub
            </a>
            <a href="https://instagram.com/trust_scan_aaa" target="_blank" rel="noopener">
              Instagram
            </a>
          </div>
        </div>
        <div className="disc">
          © 2026 AAA Studio — бренд ТОО «AAA corporation». Демо-кейсы
          (АвтоПодбор, BLADE, АУРА) — концепты для портфолио; названия и данные в
          них иллюстративные.
        </div>
      </div>
    </footer>
  );
}
