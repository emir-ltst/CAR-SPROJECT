import React, { useState, useEffect } from 'react'
import { otzyv } from '../list/data'
import Header from './Header'
import Footer from '../components/Footer'

const Reviews = () => {
  const [reviews, setReviews] = useState(() => {
    const saved = localStorage.getItem('otzyv')
    return saved ? JSON.parse(saved) : otzyv
  })

  const [name, setName] = useState('')
  const [text, setText] = useState('')
  const [rating, setRating] = useState('')

  useEffect(() => {
    localStorage.setItem('otzyv', JSON.stringify(reviews))
  }, [reviews])

  const addReview = () => {
    if (
      name.trim() === '' ||
      text.trim() === '' ||
      rating === ''
    ) {
      return
    }

    const newReview = {
      id: Date.now(),
      name: name,
      title: text,
      rating: rating
    }

    setReviews([newReview, ...reviews])

    setName('')
    setText('')
    setRating('')
  }

  return (
       
       <div className="reviews-page reviews-seaside">
        <style>{`
          .reviews-seaside {
            position: relative;
            max-width: none;
            min-height: 100vh;
            padding: 0 0 100px;
            overflow: hidden;
            background: #dbeef1;
            color: #173642;
          }
          .reviews-seaside::before {
            content: '';
            position: fixed;
            inset: 0;
            pointer-events: none;
            opacity: .5;
            background: linear-gradient(180deg, rgba(255,255,255,.72), transparent 48%), radial-gradient(circle at 80% 12%, rgba(255,255,255,.9), transparent 24%);
          }
          .reviews-seaside .site-header { background: rgba(229, 244, 246, .82); border-color: rgba(23, 54, 66, .16); }
          .reviews-seaside .brand { color: #173642; }
          .reviews-seaside .brand small, .reviews-seaside .site-nav a { color: #56727b; }
          .reviews-seaside .site-nav a.active, .reviews-seaside .site-nav a:hover { color: #173642; border-color: #e27761; }
          .reviews-intro {
            min-height: 390px;
            padding: clamp(55px, 10vw, 120px) clamp(22px, 8vw, 120px) 45px;
            display: flex;
            flex-direction: column;
            justify-content: flex-end;
            position: relative;
            background: linear-gradient(180deg, rgba(213, 238, 241, .12), rgba(213, 238, 241, .9)), url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=85') center / cover;
          }
          .reviews-intro::after { content: '海 / LETTERS FROM THE SHORE'; position: absolute; right: clamp(22px, 8vw, 120px); top: 50%; color: rgba(23,54,66,.52); writing-mode: vertical-rl; font: 10px 'Space Mono', monospace; letter-spacing: .16em; }
          .reviews-kicker { margin: 0 0 14px; color: #e27761; font: 11px 'Space Mono', monospace; letter-spacing: .14em; text-transform: uppercase; }
          .reviews-intro h1 { max-width: 750px; margin: 0; color: #173642; font-size: clamp(54px, 9vw, 120px); line-height: .82; text-transform: uppercase; }
          .reviews-intro p:last-child { max-width: 430px; margin: 22px 0 0; color: #486b75; font-size: 19px; line-height: 1.2; }
          .reviews-seaside .reviews-list, .reviews-seaside .review-form { position: relative; z-index: 1; max-width: 1000px; margin: auto; padding: 60px clamp(22px, 6vw, 70px) 0; }
          .reviews-seaside .reviews-list { display: flex; flex-direction: row; flex-wrap: wrap; gap: 14px; }
          .reviews-seaside .review-item { flex: 1 1 280px; display: flex; flex-direction: column; gap: 10px; min-height: 220px; padding: 28px 32px; background: rgba(248, 253, 252, .73); border: 1px solid rgba(23, 54, 66, .18); border-left: 5px solid #e27761; box-shadow: 0 12px 28px rgba(44, 91, 103, .08); }
          .reviews-seaside .review-item h1 { margin: 0; color: #173642; font-size: 30px; text-transform: uppercase; }
          .reviews-seaside .review-item h3 { flex: 1; margin: 0; color: #52737b; font-size: 19px; font-weight: 400; line-height: 1.25; }
          .reviews-seaside .review-item h2 { margin: 0; color: #e27761; font: 700 28px 'Space Mono', monospace; }
          .reviews-seaside .review-form { display: flex; flex-direction: column; gap: 14px; margin-top: 20px; padding-bottom: 20px; }
          .reviews-seaside .review-form h1 { color: #173642; font-size: 52px; line-height: .9; text-transform: uppercase; }
          .reviews-seaside .review-form input, .reviews-seaside .review-form textarea { border-color: rgba(23,54,66,.26); background: rgba(248,253,252,.62); color: #173642; }
          .reviews-seaside .review-form input::placeholder, .reviews-seaside .review-form textarea::placeholder { color: #6d8990; }
          .reviews-seaside .review-form button { background: #e27761; color: white; box-shadow: 5px 5px 0 #173642; }
          @media (max-width: 650px) {
            .reviews-intro { min-height: 470px; }
            .reviews-intro::after { top: 24px; }
            .reviews-seaside .review-item { flex-basis: 100%; padding: 23px; }
          }
        `}</style>
        <Header/>
        <section className="reviews-intro">
          <p className="reviews-kicker">KANJO GARAGE / NOTES FROM THE COAST</p>
          <h1>Stories carried by the tide</h1>
          <p>Честные впечатления людей, которые однажды выбрали свою японскую мечту.</p>
        </section>
        <section className="reviews-list">
        { reviews.map((item) => (
      <div className="review-item" key={item.id}>
    <h1>{item.name}</h1>
    <h3>{item.title}</h3>
    <h2>{item.rating}/10</h2>
  </div>
))}
        </section>
 <section className="review-form">
      <h1>Reviews</h1>

      <input
        type="text"
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <textarea
        placeholder="Write your review..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <input
        type="number"
        min="0"
        max="10"
        placeholder="Rating"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
      />

      <button onClick={addReview}>
        Add Review
      </button>

    </section>
    <Footer />
       </div>
  )
}

export default Reviews