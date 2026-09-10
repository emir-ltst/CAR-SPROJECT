import React from 'react'
import { useParams } from 'react-router-dom'
import { product } from '../list/data'
import Footer from '../components/Footer'

const Cardest = () => {
  const { id } = useParams()

  const selectedProduct = product.find(
    (el) => el.id === Number(id)
  )

  if (!selectedProduct) {
    return <h1>Product not found</h1>
  }

  return (
    <div className="detail-page">
      <h1>{selectedProduct.name}</h1>

      <img
        src={selectedProduct.image}
        alt={selectedProduct.name}
      />

      <h3>{selectedProduct.title}</h3>

      <button>
        {selectedProduct.price}
      </button>
      <Footer />
    </div>
  )
}

export default Cardest