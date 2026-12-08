const MyProducts = ({products, title}) => {
  return (
    <>
     <h1>{title}</h1>
     <div>
      {products.map((product) => (
        <div key={product.id}>
          <img src={product.image} alt={product.name} />
          <p>{product.name}</p>
          <p>GHC: {product.price}</p>
          <button>Add to Cart</button>
        </div>
      ))}
     </div>
    </>
  )
}

export default MyProducts