import { Link, useLocation } from "react-router-dom"


export default function Product() {
    
  //  Get burger data passed from Home page
  const location = useLocation()
  const burger = location.state?.burger



  return (
    <div className="product-container">
      <Link to="/" className="back-link"> <img src="public/icons/arrow-left.png"/>
 </Link>

      <img className="product-img" src={burger.image}/>

      <h2 className="product-title">
        {burger.name} – {burger.brand}
      </h2>
      <p className="product-rating"><img src="public/icons/star.png" /> {burger.rating} – 26 mins</p>

      <p className="product-description">{burger.description}</p>

      <div className="product-footer">
        <p className="product-price">${burger.price}</p>
        <button className="order-button">ORDER NOW</button>
      </div>
    </div>
  )
}
