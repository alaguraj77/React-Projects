import { useState } from 'react'

export const Cart = () => {
    const [cartCount, setCartCount] = useState(0);
    // const HandleClick = () =>setCartCount(cartCount+1)
    function HandleClick() {
        setCartCount(cartCount+1);
    }
    return (
        <>
            <h1>Number of items in the cart : {cartCount}</h1>
            <button onClick={HandleClick}>Add Cart</button>
        </>
    )
}
