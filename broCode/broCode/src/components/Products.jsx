import './Products.css'

const Products = ({ products, title }) => {
  return (
   <main className="products-page">
    <h1>{title}</h1>
    <div className="product-grid">
    {products.map((product) => (
        <article className="product-card" key={product.id}>
            <img className="product-image" src={product.image} alt={product.name} />
            <div className="product-content">
              <h2>{product.name}</h2>
              <p className="product-description">{product.description}</p>
              <div className="product-details">
                <strong>{product.price.toFixed(2)} {product.currency}</strong>
              </div>
              <button className="buy-button" type="button">Buy</button>
            </div>
        </article>
    ))}
    </div>
   </main>
  )
}

export default Products