import React from 'react'

function WatchCard({image,brand,price,buyWatch}) {
  return (
    <div className='card'>
        <img src={image} />
        <h2>{brand}</h2> 
        <p>
            <div>Brand:</div>{brand}</p>
            <p><div>Price:</div>{price}</p>
            <button onClick={buyWatch}>Buy Now</button>       
        
        
        
        </div>
  );
}

export default WatchCard;