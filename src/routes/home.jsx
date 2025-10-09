import { Link } from "react-router-dom"

export default function Home() {
  const burgers = [
    {
      name: "Cheeseburger",
      brand: "Wendy’s Burger",
      rating: 4.9,
      image: "/img/cheeseburger.png", 
      description: "The Cheeseburger Wendy's Burger is a classic fast food burger that packs a punch of flavor in every bite. Made with a juicy beef patty cooked to perfection, it's topped with melted American cheese, crispy lettuce, ripe tomato, and crunchy pickles.",
      price: "8.24",
    },
    {
      name: "Hamburger",
      brand: "Veggie Burger",
      rating: 4.8,
      image: "public/img/image 5.png",
    description: "The Cheeseburger Wendy's Burger is a classic fast food burger that packs a punch of flavor in every bite. Made with a juicy beef patty cooked to perfection, it's topped with melted American cheese, crispy lettuce, ripe tomato, and crunchy pickles.",
      price: "8.24",

    },
    {
      name: "Chicken Burger",
      brand: "Crispy Burger",
      rating: 4.6,
      image: "public/img/image 4.png",
      description: "The Cheeseburger Wendy's Burger is a classic fast food burger that packs a punch of flavor in every bite. Made with a juicy beef patty cooked to perfection, it's topped with melted American cheese, crispy lettuce, ripe tomato, and crunchy pickles.",
      price: "8.24",

    },
    {
      name: "Fried Chicken",
      brand: "Hot Burger",
      rating: 4.5,
            image: "public/img/image 3.png",
      description: "The Cheeseburger Wendy's Burger is a classic fast food burger that packs a punch of flavor in every bite. Made with a juicy beef patty cooked to perfection, it's topped with melted American cheese, crispy lettuce, ripe tomato, and crunchy pickles.",
      price: "8.24",

    },
  ]

  return (
    <div className="home-container">
        <div className="header">
        <h1 >Foodgo</h1>
                <Link
          to="/profile">
    <span><img className="home-profile-img" src="public/img/image 14.png"  /></span>

        </Link>
            
        </div>

      <p className="slogan">Order your favourite food!</p>

      {/* Burger Grid */}
      <div className="burger-grid">
        {burgers.map((burger, index) => (
        // We send the burger info using "state" so Product page knows what was clicked
          <Link to="/product" state={{ burger }} key={index}>
            <div className="burger-card">
              <img className="burger-img" src={burger.image}/>
              
              <p className="burger-name">{burger.name}</p>
              <p className="burger-brand">{burger.brand}</p>
              <div className="burger-card-bottom">
              <p className="burger-rating"><img src="public/icons/star.png"/> {burger.rating}</p>
              <img className="heart" src="public/icons/heart-burger.png"/>
              </div>
            </div>
          </Link>
        ))}
      </div>
      
           {/* Bottom nav */}
      <nav className="Bottom-nav">
        <div className="icons-left">
        <Link
          to="/">
          <span><img className="icon" src="public/icons/home.png"  /></span>
        </Link>

        <Link
          to="/product">
        </Link>

        <Link
          to="/profile" >
          <span><img className="icon" src="public/icons/profile icon.png"  /></span>
        </Link>
        </div>

        <div className="icons-right">
        <span><img className="icon" src="public/icons/comment.png"  /></span>
        <span><img className="icon" src="public/icons/heart.png"  /></span> 
        </div>


      </nav>
    </div>




  )
}

