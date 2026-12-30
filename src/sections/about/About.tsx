import React from "react";
import "./About.css";
import aboutUsUrl from "../../assets/images/about-us.webp";

const About: React.FC = () => {
  return (
    <div className="container-wrapper">
      <section
        className="about-container container container-padded"
        id="about"
      >
        <h2 className="text-center mb-12">О компании</h2>
        <section className="about-header flex flex-col md:flex-row gap-8 md:gap-12 lg:gap-18 items-center md:items-stretch text-center md:text-left max-w-5xl mx-auto">
          <div className="shrink-0 w-[200px] sm:w-[240px] md:w-[260px] lg:w-[300px] relative overflow-hidden shadow-lg rounded-[30px]">
            {/* eslint-disable-next-line @next/next/no-img-element -- the
                image flows normally on mobile but fills an absolute box from
                md up, which next/image's layout modes can't express. */}
            <img
              src={aboutUsUrl.src}
              width={aboutUsUrl.width}
              height={aboutUsUrl.height}
              alt="Команда MaxxTour"
              loading="lazy"
              decoding="async"
              className="w-full h-auto md:absolute md:inset-0 md:h-full md:w-full object-cover"
            />
          </div>
          <div className="flex-1">
            <div>
              <p className="about-text mb-2">
                <span>
                  Для меня идеальный отпуск начинается со знакомства с вами:
                  вашим ритмом, вкусами и тем, каких эмоций вы ждёте от поездки.
                  Я против шаблонных решений, поэтому сначала спокойно обсудим
                  ваш желаемый формат отдыха, а затем я соберу маршрут, отели и
                  мелочи, созданные именно под вас.
                </span>
              </p>
              <p className="about-text mb-2">
                <span>
                  <strong>Официально и безопасно:</strong> сведения внесены в
                  Реестр субъектов туристической деятельности Республики
                  Беларусь. Работаем в офисе&nbsp;и онлайн.
                </span>
              </p>
              {/* A div, not a p: a <p> can't contain <ul>/<div>, and the
                  browser would split it, breaking hydration. */}
              <div className="about-text mb-2">
                <p>
                  <strong>Наша репутация — главный приоритет:</strong>
                </p>
                <ul>
                  <li>
                    <strong> · Надёжные партнёры: </strong>бронируем туры только
                    через проверенных годами партнёров - туроператоров.
                  </li>
                  <li>
                    <strong>· Визовая поддержка: </strong>опыт измеряется не
                    годами, а сотнями ситуаций, которые мы уже успешно прошли.
                    Познакомиться с примерами наших нестандартных кейсов можно в
                    Telegram-канале.
                  </li>
                  <li>
                    <strong>· Забота на каждом этапе: </strong> полное
                    сопровождение — от первой заявки до вашего возвращения домой
                    / получения визы.
                  </li>
                </ul>
                <p className="mt-2">
                  С заботой о вашем отдыхе, Наталья Сикорская.
                </p>
              </div>
            </div>
          </div>
        </section>
      </section>
    </div>
  );
};

export default About;
