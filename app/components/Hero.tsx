export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="reveal">
          <div className="hero-id">
            <span className="hero-ava">
              {/* Замени на своё фото: положи файл в /public и используй
                  <Image src="/arlan.jpg" alt="Arlan Askar" fill style={{objectFit:"cover"}} /> */}
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="4" />
                <path d="M5 21a7 7 0 0 1 14 0" />
              </svg>
            </span>
            <div>
              <div className="hn">
                Arlan Askar <span className="av-dot" title="доступен" />
              </div>
              <div className="hr">Founder-разработчик · основатель AAA Studio · Алматы</div>
            </div>
          </div>
          <span className="status">
            <span className="d" />
            Беру проекты · отвечаю в течение часа
          </span>
          <h1>
            Сайты, Telegram-боты и веб-сервисы, которые{" "}
            <span className="v">работают на ваш бизнес</span>
          </h1>
          <p className="hero-sub">
            Под ключ — от лендинга до SaaS-платформы. Привожу клиентов, принимаю
            заказы и автоматизирую рутину. Автор собственного SaaS TrustScan —
            работаете напрямую со мной, без наценок агентства.
          </p>
          <div className="hero-actions">
            <a className="btn btn-v" href="https://t.me/Trust_Scan_AAA" target="_blank" rel="noopener">
              Обсудить проект
            </a>
            <a className="btn btn-o" href="#cases">
              Посмотреть кейсы
            </a>
          </div>
          <div className="hero-trust">
            <span><b>Свой SaaS</b> в продакшене</span>
            <span><b>Запуск</b> от 1 недели</span>
            <span><b>Напрямую</b> со мной</span>
          </div>
        </div>

        <div className="reveal">
          <div className="ts-card">
            <div className="ts-head">
              <span className="ts-brand">
                <span className="sq" />
                TrustScan <span style={{ color: "#7C6BFF" }}>AAA</span>
              </span>
              <span className="live">
                <span className="d" />
                live
              </span>
            </div>
            <div className="ts-tabs">
              <span className="on">Токен</span>
              <span className="off">Кошелёк</span>
            </div>
            <div className="ts-token">
              Tether USD · USDT <span className="net">BSC</span>
            </div>
            <div className="ts-gauge">
              <div className="ts-ring">
                <svg width="118" height="118" viewBox="0 0 118 118" aria-hidden="true">
                  <circle cx="59" cy="59" r="46" fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="10" />
                  <circle cx="59" cy="59" r="46" fill="none" stroke="#2EE6A0" strokeWidth="10" strokeLinecap="round" strokeDasharray="289" strokeDashoffset="75" />
                </svg>
                <div className="ov">
                  <div className="ts-gv">74</div>
                  <div style={{ fontSize: "11px", color: "#8B90A0", marginTop: "2px" }}>/100</div>
                </div>
              </div>
              <div className="ts-gl" style={{ color: "#2EE6A0" }}>✓ Безопасно</div>
            </div>
            <div className="ts-flags">
              <div className="ts-flag"><span>Контракт верифицирован</span><span className="v-ok">✓</span></div>
              <div className="ts-flag"><span>Honeypot · blacklist</span><span className="v-ok">✓ нет</span></div>
              <div className="ts-flag"><span>Неограниченный минтинг</span><span className="v-warn">⚠ риск</span></div>
            </div>
            <div className="ts-rug">Вероятность Rug Pull <b>18%</b></div>
            <div className="ts-mkt">
              <div><div className="mv">$0.13</div><div className="ml">цена</div></div>
              <div><div className="mv">$19.2M</div><div className="ml">кап</div></div>
              <div><div className="mv">$60.8M</div><div className="ml">ликв</div></div>
            </div>
            <div className="ts-src">источники: GoPlus · DexScreener · Etherscan</div>
          </div>
        </div>
      </div>
    </section>
  );
}
