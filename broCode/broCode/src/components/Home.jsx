import { useState} from 'react'
import Products from './Products'
// import MyProducts from './MyProducts'
const Home = () => {
    const [product, setProduct] = useState([
  {
    "id": 1,
    "name": "Wireless Headphones",
    "description": "Over-ear Bluetooth headphones with noise cancellation and a 30-hour battery.",
    "image": "https://i.pinimg.com/736x/a8/33/7f/a8337f50ffaf22a9f4c350ed63362ec8.jpg",
    "age": "12+",
    "price": 79.99,
    "currency": "USD"
  },
  {
    "id": 2,
    "name": "Smart Watch",
    "description": "Water-resistant watch that tracks steps, heart rate and sleep.",
    "image": "https://i.pinimg.com/736x/0e/d5/55/0ed555dae8ac2e0664e5fa99f505c4ce.jpg",
    "age": "13+",
    "price": 129.99,
    "currency": "USD"
  },
  {
    "id": 3,
    "name": "School Backpack",
    "description": "Durable backpack with a padded laptop sleeve and several pockets.",
    "image": "https://i.pinimg.com/736x/44/e3/04/44e304c8507ae1f2440fb8b163eaa37a.jpg",
    "age": "6+",
    "price": 34.5,
    "currency": "USD"
  },
  {
    "id": 4,
    "name": "Running Sneakers",
    "description": "Lightweight, breathable shoes with cushioned soles for daily running.",
    "image": "https://i.pinimg.com/1200x/3f/d7/fe/3fd7fec33bfe2b4468217aaec124f856.jpg",
    "age": "14+",
    "price": 64.0,
    "currency": "USD"
  },
  {
    "id": 5,
    "name": "Building Blocks Set",
    "description": "A 250-piece set of colorful blocks for creative play.",
    "image": "https://i.pinimg.com/736x/22/7f/5b/227f5b3194507eda82937a48ff50e52c.jpg",
    "age": "4+",
    "price": 24.99,
    "currency": "USD"
  },
  {
    "id": 6,
    "name": "Stainless Steel Water Bottle",
    "description": "Insulated 750 ml bottle that keeps drinks cold or hot for hours.",
    "image": "https://i.pinimg.com/1200x/bc/47/35/bc47358e985dbda212ee6fd6f440c3e6.jpg",
    "age": "5+",
    "price": 18.75,
    "currency": "USD"
  },
  {
    "id": 7,
    "name": "Desk Lamp",
    "description": "Adjustable LED lamp with three brightness levels and a USB charging port.",
    "image": "https://i.pinimg.com/1200x/f3/b2/16/f3b216d17bda59c9f970e59c825f4960.jpg",
    "age": "8+",
    "price": 29.99,
    "currency": "USD"
  },
  {
    "id": 8,
    "name": "Digital Camera",
    "description": "Compact 24 MP camera with optical zoom and Full HD video.",
    "image": "https://i.pinimg.com/736x/b3/b2/da/b3b2da577db296ef1a07952ba88a54f8.jpg",
    "age": "10+",
    "price": 199.0,
    "currency": "USD"
  },
  {
    "id": 9,
    "name": "Skateboard",
    "description": "A 31-inch maple skateboard with smooth wheels and a grip-tape deck.",
    "image": "https://i.pinimg.com/736x/8d/56/fa/8d56fa3dce402886df309b9dbaafcc8e.jpg",
    "age": "8+",
    "price": 45.0,
    "currency": "USD"
  },
  {
    "id": 10,
    "name": "Coffee Maker",
    "description": "A 12-cup drip coffee maker with a programmable timer and keep-warm plate.",
    "image": "https://i.pinimg.com/736x/99/47/b4/9947b43f168cfcec3714688545338b75.jpg",
    "age": "18+",
    "price": 54.99,
    "currency": "USD"
  }
])
  return (
    <>
    <Products products = {product} title = "Our Products" />
    {/* <MyProducts products = {product} title = "Our Products" /> */}
    </>
  )
}

export default Home