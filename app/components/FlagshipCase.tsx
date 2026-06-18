export default function FlagshipCase() {
  return (
    <div className="flagship reveal">
      <div className="info">
        <span className="badge">
          <span
            className="d"
            style={{
              width: "7px",
              height: "7px",
              borderRadius: "50%",
              background: "var(--violet-deep)",
              display: "inline-block",
            }}
          />
          Флагман · в продакшене
        </span>
        <h3>TrustScan AAA</h3>
        <p className="desc">
          AI-сканер безопасности крипто-токенов и кошельков. Вставляешь адрес
          контракта — за пару секунд получаешь TrustScore 0–100 с прозрачным
          разбором рисков: honeypot, rug pull, mintable, скрытые комиссии, не
          переданное владение. 14 сетей с авто-детектом, Telegram-бот и публичный
          API. Спроектирована и запущена в одиночку.
        </p>
        <div className="fstats">
          <div><b>14</b>сетей<br />с авто-детектом</div>
          <div><b>0–100</b>прозрачный<br />TrustScore</div>
          <div><b>6</b>источников<br />данных</div>
        </div>
        <div className="bridge">
          Это продукт сложнее обычного сайта или бота. Ваш проект для меня —
          задача меньшего масштаба, и я доведу её до запуска так же надёжно.
        </div>
        <div className="feats">
          <span>TrustScore по 4 категориям</span>
          <span>Rug Pull Detector</span>
          <span>Developer Reputation</span>
          <span>Portfolio Scan</span>
          <span>Telegram-бот + алерты</span>
          <span>Developer API</span>
          <span>EN / RU</span>
        </div>
        <div className="froadmap">
          <span className="rtag">В РАЗРАБОТКЕ</span>
          Детекция скам-брокеров: тот же понятный TrustScore для форекс- и
          CFD-площадок
        </div>
        <a
          className="btn btn-v"
          href="https://trust-scan-aaa-frontend.vercel.app/"
          target="_blank"
          rel="noopener"
          style={{ marginTop: "22px" }}
        >
          Открыть TrustScan
        </a>
      </div>

      <div className="visual">
        {/*
          CSS-макет панели «Уверенность в анализе». Когда будет реальный
          скриншот — положи в /public и замени на:
          import Image from "next/image";
          <Image src="/trustscan.png" alt="TrustScan" width={520} height={360}
                 style={{ width: "80%", height: "auto", borderRadius: 14 }} />
        */}
        <div className="dashboard" aria-hidden="true">
          <div className="bar"><i /><i /><i /></div>
          <div className="scan"><span className="t">GoPlus Security · контракт</span><span className="ok"><span className="d" />+40</span></div>
          <div className="scan"><span className="t">DexScreener · рынок</span><span className="ok"><span className="d" />+30</span></div>
          <div className="scan"><span className="t">Developer Reputation</span><span className="ok"><span className="d" />+20</span></div>
          <div className="scan"><span className="t">Уверенность в анализе</span><span className="ok"><span className="d" />высокая</span></div>
        </div>
      </div>
    </div>
  );
}
