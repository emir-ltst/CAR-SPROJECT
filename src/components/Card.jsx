import React from 'react'
import Header from '../pages/Header'

const Card = ({ product, setSelectedProduct }) => {
  return (
    <div
      className="card"
      onClick={() => setSelectedProduct(product)}
    >
      <img src={product.image} alt={product.name} />

      <h1>{product.name}</h1>

      <h3>{product.title}</h3>

      <h2>{product.price}</h2>

      <button type="button">Buy</button>
    </div>

  )
}


export default Card