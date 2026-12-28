import { useState, useEffect }  from "react";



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
  let [products, setProducts] = useState([]);
  let [loading, setLoading] = useState(true);
  let [error, setError] = useState(false);
  
  let [newName, setNewName] = useState("");
  let [newPrice, setNewPrice] = useState("");
  
  async function addProduct() {
    let res = await fetch("http://localhost:3000/api/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json" },
        body: JSON.stringify({ name: newName, price: Number(newPrice)})
      });
      let created = await res.json();
      setProducts([...products, created]);
      setNewName("");
      setNewPrice("");
    }
    
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);
  
  useEffect(() => {
    async function loadProducts() {
      try {
        let res = await fetch("http://localhost:3000/api/products");
        let data = await res.json();
        setProducts(data);
      } catch {
        setError(true);
      }
      setLoading(false);
    }
    loadProducts();
  }, []);
  
  if (loading) return <p>Loading...</p>
  if (error) return <p>Could not load products. Is the server runnung?</p>
  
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

      <input type="text" placeholder="Product name" value={newName} onChange={e => setNewName(e.target.value)} />
      <input type="number" placeholder="Price" value={newPrice} onChange={e => setNewPrice(e.target.value)} />
      <button onClick={addProduct}>Add Product</button>

      <div className="grid">
        {products.map(p => (
          <ProductCard key={p.id} id={p.id} name={p.name} price={p.price} onAdd={addToCart} />
        ))}
      </div>
    </div>
  );
}


export default Store;
