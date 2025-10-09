import { Link } from "react-router-dom"

export default function Profile() {
  return (


    <div className="profile-container">

      <img className="header-burger-img" src="public/img/image 5.png" />
            {/* <img className="header-burger-img2" src="public/img/image 5.png" /> */}


      <div className="profile-icons">
          <Link to="/" >
      <img className="w-arrow" src="public/icons/arrow-left-w.png"/>
       </Link>
       <img className="settings" src="public/icons/settings.png"  />
       </div>


    <div className="profile-content">


    <br />
        <img className="profile-img" src="public/img/image 14.png"/>
        <br />

        <form >
        <div className="field">
          <label >Name </label>
          {/* The readOnly attribute prevents the user from editing the input field */}
          <input type="text" value="Sophia Patel" readOnly/> 
        </div>

        <div className="field">
          <label >Email</label>
        <input type="text" value="sophiapatel@gmail.com" readOnly />
        </div>

        <div className="field">
          <label >Delivery address</label>
          <input type="text" value="123 Main St Apartment 4A, New York, NY" readOnly/>
        </div>

        <div className="field">
        <label > Password</label>
         <input type="password" outocomplete="current-password" />
      </div>

        </form>

        <div className="profile-button">
          <button className="edit-profile">Edit Profile  <img className="edit-icon" src="public/icons/edit-profile.png"/> </button>
          <button className="logout" >Log Out   <img className="logout-icon" src="public/icons/sign-out.png" /></button>
        </div>
      </div>
      </div>
  )
}
