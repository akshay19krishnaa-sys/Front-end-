import { useState } from "react";
import { CiSearch } from "react-icons/ci";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { CiBellOn } from "react-icons/ci";
import { FcLike } from "react-icons/fc";
import { CiHeart } from "react-icons/ci";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";



function Home(){
    const[cartItem,setcartItem] = useState([])
    const [cartOpen, setCartOpen] = useState(false)
    const [likedItems, setLikedItems] = useState([]);
    const [showMsg, setShowMsg] = useState(false);
    const [wishItem,setwishItem] = useState([])
    const  [wishOpen,setwishOpen] = useState(false)


    const product = [ {
    id: 1,
    name: "Crop Top",
    img: "crop top.jpg",
    desc: "blue jean embordered with light blue voilet bottom over lap model",
    price:399
  },
  {
    id: 2,
    name: "Jean pant",
    img: "jean pant.jpg",
    desc: "blue jean embordered with light blue voilet bottom over lap model",
    price:799
  },
  {
    id: 3,
    name: "Kids Top",
    img: "kids-top.jpg",
    desc: "blue jean embordered with light blue voilet bottom over lap model",
    price: 599
  },
  {
    id: 4,
    name: "T-Shirt",
    img: "t-shirt.jpg",
    desc: "blue jean embordered with light blue voilet bottom over lap model",
    price:299
  },
  {
    id: 5,
    name: "Linen Pant",
    img: "linen pant.jpg",
    desc: "blue jean embordered with light blue voilet bottom over lap model",
    price: 699
  },
  {
    id: 6,
    name: "Churidhar",
    img: "crop top.jpg",
    desc: "blue jean embordered with light blue voilet bottom over lap model",
    price:449
  }]

 const onHandleCart = (value) => {
  let res = [...cartItem];
  res.push({...value,qty: 1});
  setcartItem(res);

   setShowMsg(true);

  setTimeout(() => {
    setShowMsg(false);
  }, 2000);

}


  const  onHandleCartlist =(e) =>{
    setCartOpen(true)

  }
    const  onHandleWhislist =(e) =>{
    setwishOpen(true)

  }

  const onHandleLike =(value) =>{
      if (likedItems.includes(value.id)) {
    let res = (likedItems.filter(item => item !== value.id));
     setLikedItems(res)

      setwishItem(wishItem.filter(item => item.id !== value.id));

  } 
  else {
    let res = ([...likedItems])
    res.push(value.id)
    setLikedItems(res)

    setwishItem([...wishItem,value])

  }
   
   
  }

  const onHandleDelete = (id) => {
    let res = cartItem.filter((val) =>  val.id != id )
    setcartItem(res)

  }

 const dec = (id) => {
  setcartItem(prev =>
    prev.map(item =>
      item.id === id
        ? { ...item, qty: item.qty > 1 ? item.qty - 1 : 1 }
        : item
    )

  );

  

};
  const inc = (id) => {
  setcartItem(prev =>
    prev.map(item =>
      item.id === id
        ? { ...item, qty: item.qty + 1 }
        : item
    )
  );
};
const totalPrice = cartItem.reduce((total, item) => {
  return total + (item.price * item.qty);
}, 0);


    return (
        <>
        <div className="main">
        <nav>
            <div>
                <h1>kiddy</h1>
                 </div>
                    <div className="nav-icons">
                      <button><CiSearch /></button>  
                       <button onClick={onHandleCartlist}> <HiOutlineShoppingBag /></button>  
                        <button><CiBellOn /></button>  
                        <button onClick={onHandleWhislist}><FcLike /></button>  

                    </div>
           
        </nav>
        <div className="categories">
            <a href="#">BABIES</a>
            <a href="#">BOYS</a>
            <a href="#">GIRLS</a>
        </div>
        <Swiper
  modules={[ Autoplay]}
  autoplay={{ delay: 3000 }}
  loop={true}
>
  <SwiperSlide>
    <div className="offer-section">
      <div className="image1">
        <img src="/kid1.png" alt="" />
      </div>
      <div className="text1">
        <p className="barcode">FASHION</p>
        <div className="sub-text">
          <p className="text-upto">UPTO</p>
          <p className="text-percenatge1">40%</p>
          <p className="text-offer">OFFER</p>
        </div>
      </div>
    </div>
  </SwiperSlide>

  <SwiperSlide>
    <div className="offer-section">
      <div className="image1">
        <img src="/kid2.png" alt="" />
      </div>
      <div className="text1">
        <p className="barcode">FASHION</p>
        <div className="sub-text">
          <p className="text-upto">UPTO</p>
          <p className="text-percenatge1">20%</p>
          <p className="text-offer">OFFER</p>
          <p className="every-shop">every shopping</p>
        </div>
      </div>
    </div>
  </SwiperSlide>

  <SwiperSlide>
    <div className="offer-section">
      <div className="image1">
        <img src="/kid3.png" alt="" />
      </div>
      <div className="text1">
        <p className="barcode">FASHION</p>
        <div className="sub-text">
          <p className="text-upto">UPTO</p>
          <p className="text-percenatge1">40%</p>
          <p className="text-offer">OFFER</p>
        </div>
      </div>
    </div>
  </SwiperSlide>
</Swiper>

<div className="categorie">
 <div className="heading1">
  <h1>
    Our Top Categories 
  </h1>
  </div>
  <div className="filter-list">
    <p>
    sorted by :
    <select 
      // value={sortOption} 
      // onChange={(e)=> setSortOption(e.target.value)}
    >
      <option value="">Select</option>
      <option value="low">Price Low to High</option>
      <option value="high">Price High to Low</option>
      <option value="new">Newest</option>
      <option value="popular">Popular</option>
    </select>
  </p>
  </div>
  

</div>
<div className="boxs">
  {product.map((value) =>(
    <div className="box">
      <img src={value.img} />
      <h2>{value.name} </h2>
      <p>{value.desc}</p>
      <p>Rs {value.price}/-</p>
       <div className="like">
    <button onClick={() =>onHandleLike(value)}>{likedItems.includes(value.id)  ? <FcLike/> : <CiHeart/> }</button> 
    </div>
      <button onClick={() => onHandleCart(value)}>Add To Cart</button>
 
    </div>
    ))}
         {showMsg && (
  <div className="toast">
    Item added to cart 🛒
  </div>
)}
     
  </div>
  {cartOpen && (
  <div 
    className={`overlay ${cartOpen ? "show" : ""}`} 
    onClick={() => setCartOpen(false)}
  ></div>
)}
  {cartOpen && (
     <div className={`cart ${cartOpen ? "open" : ""}`}>
     {cartItem.length === 0 ? (
      <p className="empty-cart">Cart is Empty!!! </p>
    ) :(
     cartItem.map((item, index) => (
  <div className="cart-item" key={index}>
    <div><img src={item.img} alt="" /></div>
   <div className="cart-info">
  <h2>{item.name}</h2>
  <p>{item.desc}</p>
  <span className="price">₹ {item.price}</span>
</div>
   
   <div className="qty-box"> 
    <button onClick={() =>onHandleDelete(item.id)}>Remove</button>
     <button className="btn" onClick={() => dec(item.id)}>-</button>
        <div className="count-circle">{item.qty}</div>
        <button className="btn" onClick={() => inc(item.id)}>+</button>
        </div>
  </div>
  )
))}
{cartItem.length > 0 && (
  <div className="cart-total">
    <h3>Total: ₹ {totalPrice}</h3>
  </div>
)}
    <button onClick={()=>   setCartOpen(false)}>close</button>

    </div>
  )}



   {wishOpen && (
  <div 
    className={`overlay ${wishOpen ? "show" : ""}`} 
    onClick={() => setwishOpen(false)}
  ></div>
)}
  {wishOpen && (
     <div className={`wish-list ${wishOpen ? "open" : ""}`}>
     {wishItem.length === 0 ? (
      <p className="empty-wish">wishlist is Empty!!! </p>
    ) :(
     wishItem.map((item, index) => (
  <div className="wish-item" key={index}>
    <div><img src={item.img} alt="" /></div>
   <div className="cart-info"> 
    <h2>{item.name}</h2>
    <p>{item.desc}</p>
  <span className="price">₹ {item.price}</span>
    </div>
   
   
  </div>)
))}
    <button onClick={()=>   setwishOpen(false)}>close</button>

    </div>
  )}
    

        </div>
        </>
    )
}

export default Home