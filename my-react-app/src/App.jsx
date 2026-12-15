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
    </article>
  );
}

function App() {
  return (
    <div>
      <h1>Abd Store </h1>
      <div className="grid">
        {products.map(p => (
          <ProductCard key={p.id} name={p.name} price={p.price} />
        ))}
      </div>
    </div>
  );
}


export default App;