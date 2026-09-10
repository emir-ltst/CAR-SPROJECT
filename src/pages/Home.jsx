import React, { useState } from 'react'
import { product } from '../list/data'
import Card from '../components/Card'
import '../components/Style.css'
import Header from './Header'
import Serch from './Serch'
import Footer from '../components/Footer'

const Home = () => {
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [search, setSearch] = useState('')
  const addToCart = (item) => {
  const oldCart = JSON.parse(localStorage.getItem('cart')) || []

  localStorage.setItem(
    'cart',
    JSON.stringify([...oldCart, item])
  )
}

  const filterProduct = product.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  )



  return (
    <div className="home-shell">
      <style>{`
        .home-shell {
          min-height: 100vh;
          background: #edf5f2;
          color: #132326;
        }
        .home-shell .site-header {
          background: rgba(8, 34, 40, .94);
          border-bottom: 0;
        }
        .home-shell .home-hero {
          min-height: 480px;
          padding: clamp(42px, 8vw, 100px) clamp(20px, 7vw, 100px) 42px;
          display: flex;
          align-items: flex-end;
          position: relative;
          overflow: hidden;
          background: linear-gradient(180deg, rgba(8, 43, 52, .08), rgba(8, 43, 52, .82)), url('https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=1800&q=85') center 52% / cover;
        }
        .home-shell .home-hero::after {
          content: '海 · JDM · 走';
          position: absolute;
          top: 30px;
          right: clamp(20px, 7vw, 100px);
          color: rgba(255, 255, 255, .72);
          writing-mode: vertical-rl;
          font: 12px 'Space Mono', monospace;
          letter-spacing: .25em;
        }
        .home-shell .hero-copy { position: relative; z-index: 1; max-width: 760px; color: white; }
        .home-shell .hero-kicker { margin: 0 0 14px; color: #d8ff38; font: 12px 'Space Mono', monospace; letter-spacing: .14em; }
        .home-shell .hero-copy h1 { margin: 0; font-size: clamp(54px, 9vw, 132px); line-height: .8; text-transform: uppercase; }
        .home-shell .hero-copy p { max-width: 460px; margin: 25px 0 0; color: #e6f0ed; font-size: 20px; line-height: 1.15; }
        .home-shell .catalog-bar { display: flex; justify-content: space-between; align-items: end; gap: 20px; padding: 42px clamp(20px, 7vw, 100px) 22px; }
        .home-shell .catalog-bar h2 { margin: 4px 0 0; font-size: clamp(32px, 5vw, 60px); }
        .home-shell .catalog-count { color: #427078; font: 12px 'Space Mono', monospace; }
        .home-shell .search-wrap { padding: 0 clamp(20px, 7vw, 100px) 28px; }
        .home-shell .search-wrap input { width: min(100%, 520px); border-color: #9db8b6; background: white; color: #132326; }
        .home-shell .cards { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; padding: 0 clamp(20px, 7vw, 100px) 80px; }
        .home-shell .card { padding: 0 0 18px; overflow: hidden; background: white; border: 1px solid #c9dad6; color: #132326; }
        .home-shell .card:hover { transform: translateY(-7px); background: #d8ff38; }
        .home-shell .card img { height: 205px; display: block; }
        .home-shell .card h1, .home-shell .card h3, .home-shell .card h2, .home-shell .card button { margin-left: 18px; margin-right: 18px; }
        .home-shell .card h1 { margin-top: 18px; font-size: 27px; }
        .home-shell .card h3 { color: #527073; }
        .home-shell .card h2 { color: #e24435; }
        .home-shell .card button { width: calc(100% - 36px); background: #0e5963; color: white; }
        .home-shell .overlay { background: rgba(4, 22, 27, .78); backdrop-filter: blur(8px); }
        .home-shell .modal { width: min(900px, calc(100% - 32px)); max-width: 900px; padding: 0; overflow: hidden; display: grid; grid-template-columns: 1.1fr .9fr; background: #f4f8f5; color: #132326; border: 0; border-radius: 2px; box-shadow: 0 28px 80px rgba(0,0,0,.45); }
        .home-shell .modal img { width: 100%; height: 100%; min-height: 420px; object-fit: cover; }
        .home-shell .modal-content { padding: clamp(28px, 5vw, 58px); display: flex; flex-direction: column; justify-content: center; }
        .home-shell .modal-label { color: #e24435; font: 11px 'Space Mono', monospace; letter-spacing: .12em; text-transform: uppercase; }
        .home-shell .modal h1 { margin: 14px 0 10px; font-size: clamp(38px, 5vw, 64px); line-height: .84; text-transform: uppercase; }
        .home-shell .modal h3 { margin: 0 0 28px; color: #527073; font-size: 20px; font-weight: 400; }
        .home-shell .modal h2 { margin: 0 0 26px; color: #0e5963; font: 700 24px 'Space Mono', monospace; }
        .home-shell .modal .buy { width: 100%; margin: 0; background: #e24435; color: white; }
        .home-shell .modal .close { top: 14px; right: 14px; z-index: 2; background: #d8ff38; color: #132326; border: 0; }
        @media (max-width: 1000px) { .home-shell .cards { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        @media (max-width: 650px) {
          .home-shell .home-hero { min-height: 430px; }
          .home-shell .catalog-bar { align-items: start; flex-direction: column; }
          .home-shell .cards { grid-template-columns: 1fr; }
          .home-shell .modal { grid-template-columns: 1fr; max-height: 90vh; overflow-y: auto; }
          .home-shell .modal img { min-height: 230px; max-height: 300px; }
        }
      `}</style>
      <Header />

      <section className="home-hero">
        <div className="hero-copy">
          <p className="hero-kicker">KANJO GARAGE / COASTAL SPEED CLUB</p>
          <h1>Where the road meets the sea</h1>
          <p>Японская скорость, собранная у самого края Тихого океана.</p>
        </div>
      </section>

      <div className="catalog-bar">
        <div>
          <p className="hero-kicker">01 / THE COLLECTION</p>
          <h2>Choose your line</h2>
        </div>
        <span className="catalog-count">{filterProduct.length} MACHINES / READY TO RIDE</span>
      </div>
      <Serch search={search} setSearch={setSearch} />

      <div className="cards">
        {filterProduct.map((item) => (
          <Card
            key={item.id}
            product={item}
            setSelectedProduct={setSelectedProduct}
            addToCart={addToCart}
          />
        ))}
      </div>

      {selectedProduct && (
        <div
          className="overlay"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close"
              onClick={() => setSelectedProduct(null)}
            >
              ×
            </button>

            <img src={selectedProduct.image} alt={selectedProduct.name} />
            <div className="modal-content">
              <span className="modal-label">Selected machine / 0{selectedProduct.id}</span>
              <h1>{selectedProduct.name}</h1>
              <h3>{selectedProduct.title}</h3>
              <h2>{selectedProduct.price}</h2>
              <button className="buy" onClick={() => addToCart(selectedProduct)}>
                Add to garage / {selectedProduct.price}
              </button>
            </div>
          </div>
        </div>
      )}
      <Footer />
    </div>
  )
}

export default Home