import { useState } from "react";
import { CiSearch } from "react-icons/ci";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { CiBellOn } from "react-icons/ci";
import { FcLike } from "react-icons/fc";

function Home(){

const [cartOpen,setCartOpen] = useState(false)

const onHandleCart = ()=>{
  setCartOpen(true)
}

return(
<>
<div className="main">

<nav>
  <h1>kiddy</h1>

  <div className="nav-icons">
    <button><CiSearch/></button>
    <button><HiOutlineShoppingBag/></button>
    <button><CiBellOn/></button>
    <button><FcLike/></button>
  </div>
</nav>


<div className="boxs">

  <div className="box">
    <img src="/crop top.jpg" alt="" />
    <h2>Crop Top</h2>
    <p>Blue jean embordered with light blue violet bottom overlap model</p>
    <button onClick={onHandleCart}>Add To Cart</button>
  </div>

  <div className="box">
    <img src="/jean pant.jpg" alt="" />
    <h2>Jean Pant</h2>
    <p>Blue jean embordered with light blue violet bottom overlap model</p>
    <button onClick={onHandleCart}>Add To Cart</button>
  </div>

  <div className="box">
    <img src="/kids-top.jpg" alt="" />
    <h2>Kids Top</h2>
    <p>Blue jean embordered with light blue violet bottom overlap model</p>
    <button onClick={onHandleCart}>Add To Cart</button>
  </div>

</div>


{/* Cart Sidebar */}

<div className={`cart-sidebar ${cartOpen ? "active" : ""}`}>

  <h2>Your Cart</h2>
  <p>No Items Yet</p>

  <button onClick={()=>setCartOpen(false)}>Close</button>

</div>


</div>
</>
)
}

export default Home