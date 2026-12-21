import { useState, useEffect }  from "react";

let products = [
  { id: 1, name: "Laptop", price: 1200},
  { id: 2, name: "Mouse", price: 25 },
  { id: 3, name: "Keyboard", price: 45 },
  { id: 4, name: "Headphones", price: 80 },
  { id: 5, name: "Monitor", price: 300 },
  { id: 6, name: "Webcam", price: 60 },
  { id: 7, name: "stand", price: 10 },
];

function ProductCard(props){
  return(
    <article>
      <h3>{props.name}</h3>
      <p>${props.price}</p>
      <button onClick={() => props.onAdd(props.id)}>Add to Cart</button>
    </article>
  );
}

function Store() {
  let [cart, setCart] = useState(JSON.parse(localStorage.getItem("cart")) || []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);
  
  
  function removeFromCart(id) {
    setCart(cart.filter(x => x.id !== id ));
  }
  let totalPrice = 0 ;
  cart.forEach(x => {
    let product = products.find(p => p.id === x.id);
    totalPrice = totalPrice + product.price * x.qty; 
  });


  function addToCart(id) {
    let item = cart.find(x => x.id === id );
    if (item) {
      setCart(cart.map(x => x.id === id ? { ...x, qty: x.qty + 1 } : x));
    } else {
      setCart([...cart, {id:id, qty: 1 }]);
    }
  }
  let totalQty = 0 ;
  cart.forEach( x => totalQty = totalQty + x.qty );


  return (
    <div>
      <h1>Abd Store </h1>

      <p>Cart: { totalQty} items</p>
      {cart.map( x => {
        let product = products.find(p => p.id === x.id);
        return <p key={x.id}> {product.name} x {x.qty} <button onClick={() => removeFromCart(x.id)}>❌</button></p>;
      })}
      <p>Total: ${totalPrice}</p>

      <div className="grid">
        {products.map(p => (
          <ProductCard key={p.id} id={p.id} name={p.name} price={p.price} onAdd={addToCart} />
        ))}
      </div>
    </div>
  );
}


export default Store;
