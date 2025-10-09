import { Outlet } from "react-router-dom";

export default function Root() {

  return (
    < >
      {/* Page content */}
      <div >
        <Outlet /> {/* Child pages render here */}
      </div>


    </>
  )
}
