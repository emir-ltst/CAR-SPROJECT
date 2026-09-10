import React from 'react'
import Header from './Header'
import Footer from '../components/Footer'

const About = () => {
  return (
    <div className="about-night">
      <style>{`
        .about-night {
          min-height: 100vh;
          overflow: hidden;
          background: #090f22;
          color: #edf2ff;
          position: relative;
        }
        .about-night::before {
          content: '';
          position: fixed;
          inset: 0;
          pointer-events: none;
          opacity: .34;
          background: radial-gradient(ellipse at 50% 30%, rgba(112, 151, 214, .28), transparent 42%), linear-gradient(180deg, rgba(21, 37, 77, .42), transparent 38%);
        }
        .about-night .site-header {
          background: rgba(7, 13, 31, .82);
          border-color: rgba(196, 214, 245, .14);
        }
        .about-night .brand { color: #d8e6ff; }
        .about-night .site-nav a { color: #8b9abc; }
        .about-night .site-nav a.active, .about-night .site-nav a:hover { color: #f3f6ff; border-color: #a9c8ff; }
        .about-night .about-hero {
          min-height: 610px;
          padding: clamp(70px, 12vw, 150px) clamp(24px, 9vw, 140px) 70px;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          position: relative;
          background: linear-gradient(180deg, rgba(28, 52, 47, .08), rgba(20, 35, 31, .72)), url('https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=1800&q=85') center / cover;
          border-bottom: 1px solid rgba(201, 220, 249, .28);
        }
        .about-night .about-hero::after {
          content: '01 — AFTER DARK';
          position: absolute;
          right: clamp(24px, 9vw, 140px);
          top: 50%;
          color: rgba(218, 231, 255, .68);
          writing-mode: vertical-rl;
          font: 10px 'Space Mono', monospace;
          letter-spacing: .18em;
        }
        .about-night .about-eyebrow { color: #a9c8ff; font-size: 11px; }
        .about-night .about-hero h1 { max-width: 800px; margin: 15px 0; color: #f5f7ff; font-size: clamp(52px, 8vw, 112px); line-height: .84; letter-spacing: .01em; text-shadow: 0 8px 30px rgba(0,0,0,.35); }
        .about-night .about-intro { max-width: 520px; margin-bottom: 0; color: #c3cee4; font-size: 20px; line-height: 1.2; }
        .about-night .about-section { padding: 90px clamp(24px, 9vw, 140px); background: rgba(20, 31, 60, .72); border-color: rgba(201, 220, 249, .16); }
        .about-night h2 { color: #edf2ff; font-size: clamp(35px, 5vw, 68px); line-height: .9; }
        .about-night .about-section > p, .about-night .about-contact > p { color: #aebbd5; line-height: 1.4; }
        .about-night .about-catalog { padding: 90px clamp(24px, 9vw, 140px); background: rgba(7, 13, 31, .68); }
        .about-night .about-catalog-grid { gap: 12px; }
        .about-night .about-catalog article { min-height: 270px; padding: 28px; background: rgba(207, 220, 240, .1); color: #edf2ff; border: 1px solid rgba(201, 220, 249, .2); box-shadow: inset 0 1px rgba(255,255,255,.08); }
        .about-night .about-catalog article:nth-child(2) { background: rgba(137, 171, 224, .16); }
        .about-night .about-catalog article:nth-child(3) { background: rgba(57, 82, 139, .28); color: #edf2ff; }
        .about-night .about-catalog span { color: #a9c8ff; }
        .about-night .about-catalog h3 { font-size: 34px; }
        .about-night .about-catalog p { color: #b4c1da; line-height: 1.3; }
        .about-night .about-values { padding: 0 clamp(24px, 9vw, 140px); background: #c8d8ef; color: #101a36; }
        .about-night .about-values div { min-height: 160px; padding: 32px 20px; border-color: rgba(16, 26, 54, .18); }
        .about-night .about-values strong { font-size: 58px; }
        .about-night .about-values span { color: #334769; }
        .about-night .about-contact { padding: 95px clamp(24px, 9vw, 140px); background: linear-gradient(120deg, rgba(26, 45, 88, .8), rgba(9, 15, 34, .8)); }
        .about-night .about-contact h2 { max-width: 800px; }
        .about-night .about-contact > p:last-child { max-width: 560px; }
        @media (max-width: 700px) {
          .about-night .about-hero { min-height: 560px; }
          .about-night .about-hero::after { top: 22px; }
          .about-night .about-section { gap: 18px; }
        }
      `}</style>
        <Header/>
        <main className="about-page">
      <section className="about-hero">
        <p className="about-eyebrow">JDM PERFORMANCE · С 2012 ГОДА</p>
        <h1>Мы собираем настоящую скорость в одном месте</h1>
        <p className="about-intro">
          KANJO GARAGE — команда энтузиастов, которая привозит и подбирает
          культовые спортивные автомобили для тех, кто ценит характер, точную
          механику и настоящее удовольствие от вождения.
        </p>
      </section>

      <section className="about-section">
        <div>
          <p className="about-eyebrow">О НАС</p>
          <h2>Автомобили с историей, а не просто красивый кузов</h2>
        </div>
        <p>
          Мы начинали с небольшого гаража и поиска редких машин для друзей.
          Сегодня помогаем клиентам по всей стране найти автомобиль мечты,
          проверяем его перед покупкой и честно рассказываем о каждом нюансе.
          Для нас важны не цифры в объявлении, а состояние машины и доверие
          человека, который садится за руль.
        </p>
      </section>

      <section className="about-catalog">
        <p className="about-eyebrow">ЧТО МЫ ПРОДАЕМ</p>
        <h2>Машины для разных трасс</h2>
        <div className="about-catalog-grid">
          <article>
            <span>01</span>
            <h3>JDM-легенды</h3>
            <p>
              Nissan Skyline GT-R, Toyota Supra, Mazda RX-7 и другие модели,
              которые стали символами своей эпохи.
            </p>
          </article>
          <article>
            <span>02</span>
            <h3>Раллийные герои</h3>
            <p>
              Subaru Impreza и Mitsubishi Lancer Evolution с характером,
              полным приводом и готовностью к любому повороту.
            </p>
          </article>
          <article>
            <span>03</span>
            <h3>Машины для дрифта</h3>
            <p>
              Nissan Silvia, Toyota AE86 и подготовленные проекты для тех,
              кому важны баланс, контроль и дым из-под колес.
            </p>
          </article>
        </div>
      </section>

      <section className="about-values">
        <div>
          <strong>100+</strong>
          <span>автомобилей нашли новых владельцев</span>
        </div>
        <div>
          <strong>12 лет</strong>
          <span>занимаемся спортивными автомобилями</span>
        </div>
        <div>
          <strong>1 команда</strong>
          <span>которая говорит с клиентами честно</span>
        </div>
      </section>

      <section className="about-contact">
        <p className="about-eyebrow">НАЧНЕМ ПОИСК</p>
        <h2>Расскажите, какую машину вы ищете</h2>
        <p>
          Подберем вариант под ваш бюджет, стиль езды и планы на автомобиль.
          Напишите нам — специалисты KANJO GARAGE ответят на вопросы и помогут
          сделать первый шаг к вашей автомобильной мечте.
        </p>
      </section>
    </main>
    <Footer />
    </div>
  )
}


export default About