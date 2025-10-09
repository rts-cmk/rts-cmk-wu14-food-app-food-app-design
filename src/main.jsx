import React from "react"
import ReactDOM from "react-dom/client"
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom"

import Root from "./routes/root"
import Home from "./routes/home"
import Product from "./routes/product"
import Profile from "./routes/profile"


import "./main.css"



const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/product", element: <Product /> },
            { path: "/profile", element: <Profile /> },


    ],
  },
])

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
