import React from 'react'
import Header from './Header'
import '../components/Style.css'
import Footer from '../components/Footer'

const Conatct = () => {
  return (
    <div className="contact-seaside">
      <style>{`
        .contact-seaside {
          min-height: 100vh;
          overflow: hidden;
          background: #dceef0;
          color: #173642;
        }
        .contact-seaside .contact-page { max-width: none; padding: 0 0 100px; }
        .contact-seaside .site-header { background: rgba(229, 244, 246, .84); border-color: rgba(23, 54, 66, .16); }
        .contact-seaside .brand { color: #173642; }
        .contact-seaside .brand small, .contact-seaside .site-nav a { color: #56727b; }
        .contact-seaside .site-nav a.active, .contact-seaside .site-nav a:hover { color: #173642; border-color: #e27761; }
        .contact-seaside .contact-heading {
          min-height: 560px;
          padding: clamp(60px, 11vw, 140px) clamp(22px, 9vw, 140px) 65px;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          position: relative;
          background: linear-gradient(180deg, rgba(218, 240, 242, .08), rgba(218, 240, 242, .92)), url('https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1800&q=85') center / cover;
          border-bottom: 1px solid rgba(23, 54, 66, .2);
        }
        .contact-seaside .contact-heading::after { content: 'CONTACT / 海辺'; position: absolute; top: 42%; right: clamp(22px, 9vw, 140px); writing-mode: vertical-rl; color: rgba(23,54,66,.54); font: 10px 'Space Mono', monospace; letter-spacing: .18em; }
        .contact-seaside .contact-eyebrow { margin: 0 0 15px; color: #e27761; font: 11px 'Space Mono', monospace; letter-spacing: .14em; }
        .contact-seaside .contact-heading h1 { max-width: 800px; margin: 0; color: #173642; font-size: clamp(55px, 9vw, 122px); line-height: .82; text-transform: uppercase; }
        .contact-seaside .contact-heading > p:last-child { max-width: 480px; margin: 24px 0 0; color: #486b75; font-size: 20px; line-height: 1.2; }
        .contact-seaside .contact-cards { max-width: 1100px; margin: auto; padding: 70px clamp(22px, 6vw, 70px); display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; }
        .contact-seaside .contact-card { min-height: 250px; padding: 30px; display: flex; flex-direction: column; background: rgba(248, 253, 252, .75); color: #173642; border: 1px solid rgba(23, 54, 66, .18); box-shadow: 0 15px 30px rgba(44, 91, 103, .08); }
        .contact-seaside .contact-card:nth-child(2) { background: rgba(193, 222, 229, .82); }
        .contact-seaside .contact-card:nth-child(3) { background: rgba(244, 229, 218, .82); }
        .contact-seaside .contact-card:nth-child(4) { background: rgba(193, 213, 237, .82); }
        .contact-seaside .contact-card-number { color: #e27761; font: 11px 'Space Mono', monospace; }
        .contact-seaside .contact-card h2 { margin: auto 0 12px; color: #173642; font-size: 40px; line-height: .9; }
        .contact-seaside .contact-card p { margin: 0 0 8px; color: #315b66; font-size: 20px; }
        .contact-seaside .contact-card small { color: #66838a; font-size: 15px; }
        .contact-seaside .contact-note { max-width: 1100px; margin: 0 auto; padding: 60px clamp(22px, 6vw, 70px); display: grid; grid-template-columns: 1fr 1fr; gap: 50px; background: #173642; color: #edf6f4; }
        .contact-seaside .contact-note h2 { margin: 0; color: #edf6f4; font-size: clamp(38px, 5vw, 64px); line-height: .88; }
        .contact-seaside .contact-note p { margin: 0; color: #b8d0d3; font-size: 19px; line-height: 1.35; }
        @media (max-width: 700px) {
          .contact-seaside .contact-heading { min-height: 520px; }
          .contact-seaside .contact-heading::after { top: 24px; }
          .contact-seaside .contact-cards, .contact-seaside .contact-note { grid-template-columns: 1fr; }
          .contact-seaside .contact-card { min-height: 210px; }
        }
      `}</style>
        <div className="contact-page">
      <Header />
      <section className="contact-heading">
        <p className="contact-eyebrow">KANJO GARAGE · НА СВЯЗИ</p>
        <h1>Найдём спортивную машину под ваш характер</h1>
        <p>
          Напишите или приезжайте в гости. Наши специалисты помогут выбрать
          автомобиль, расскажут о его состоянии и ответят на вопросы.
        </p>
      </section>

      <section className="contact-cards">
        <article className="contact-card">
          <span className="contact-card-number">01</span>
          <h2>Наш гараж</h2>
          <p>Бишкек, ул ....</p>
          <small>Осмотр автомобилей по записи</small>
        </article>

        <article className="contact-card">
          <span className="contact-card-number">02</span>
          <h2>Телефон</h2>
          <p>+996 (990) 123-456</p>
          <small>Ежедневно с 09:00 до 21:00</small>
        </article>

        <article className="contact-card">
          <span className="contact-card-number">03</span>
          <h2>Почта</h2>
          <p>hello@kanjogarage.ru</p>
          <small>Ответим в течение рабочего дня</small>
        </article>

        <article className="contact-card">
          <span className="contact-card-number">04</span>
          <h2>Социальные сети</h2>
          <p>@kanjo_garage</p>
          <small>Новости, обзоры и новые поступления</small>
        </article>
      </section>

      <section className="contact-note">
        <h2>Есть конкретная модель?</h2>
        <p>
          Отправьте нам её название или фотографию. Мы проверим доступность,
          подберём похожие варианты и подготовим персональное предложение.
        </p>
      </section>
      <Footer />
    </div>
    </div>
  )
}

export default Conatct