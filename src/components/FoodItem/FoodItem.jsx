import React, { useContext } from "react";
import './FoodItem.css'
import { assets } from "../../assets/assets";
import { StoreContext } from "../../context/StoreContext";


const FoodItem = ({id,name,price,description,image}) => {



    const {cartItems,addToCart,removeFromCart} = useContext(StoreContext)

    return(
        <div className="food-item">
            <div className="food-item-img-container">
                <img src={image} alt="" className="food-item-image" />
            </div>
            <div className="food-item-info">
                <div className="food-item-name-rating">
                    <p>{name}</p>
                    <img src={assets.rating_starts} alt="" />
                </div>
                <p className="food-item-desc">{description}</p>
                <p className="food-item-price">₹{price}</p>
                {!cartItems[id]
                  ? <button className="add-to-cart-btn" onClick={() => addToCart(id)}>Add to Cart</button> :
                     <div className="food-item-counter">
                        <button className='counter-btn' onClick={() => removeFromCart(id)}>-</button>
                        <p>{cartItems[id]}</p>
                        <button className='counter-btn' onClick={() => addToCart(id)}>+</button>
                  </div>
                }
            </div>

        </div>
    )
}

export default FoodItem;
