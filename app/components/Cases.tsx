import FlagshipCase from "./FlagshipCase";
import ProjectCard, { ProjectCardProps } from "./ProjectCard";

const demos: ProjectCardProps[] = [
  {
    href: "/demos/autopodbor.html",
    theme: "auto",
    tag: "Демо",
    title: "АвтоПодбор",
    desc: "Сайт + Telegram-бот для услуги подбора авто. Связка сайт+бот.",
    logo: (
      <>
        Авто<span>Подбор</span>
      </>
    ),
  },
  {
    href: "/demos/barbershop-blade.html",
    theme: "blade",
    tag: "Демо",
    title: "BLADE",
    desc: "Лендинг барбершопа с онлайн-записью и прайсом. Премиум-визуал.",
    logo: (
      <>
        <span>/</span>BLADE
      </>
    ),
  },
  {
    href: "/demos/dental-aura.html",
    theme: "aura",
    tag: "Демо",
    title: "АУРА",
    desc: "Сайт стоматологии с записью и упором на снятие страха пациента.",
    logo: <>АУРА</>,
  },
];

export default function Cases() {
  return (
    <section className="sec" id="cases">
      <div className="wrap">
        <div className="shead reveal">
          <div className="ttl">
            <span className="idx">03 — Кейсы</span>
            <h2>Над чем я работал</h2>
          </div>
          <p className="lead">
            Реальный продукт в продакшене — и демо-сайты, которые показывают подход.
          </p>
        </div>

        <div className="cgroup reveal">
          <span className="t">Реальный проект</span>
          <span className="ln" />
        </div>

        <FlagshipCase />

        <div className="cgroup reveal">
          <span className="t">Концепты и демонстрации</span>
          <span className="ln" />
        </div>

        <div className="demos">
          {demos.map((d) => (
            <ProjectCard key={d.title} {...d} />
          ))}
        </div>
      </div>
    </section>
  );
}
