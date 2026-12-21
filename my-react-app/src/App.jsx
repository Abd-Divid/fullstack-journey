import { useState } from "react";
import Store from "./Store.jsx";
import Blog from "./Blog.jsx";

function App() {
  let [page, setPage] = useState("store");
  return (
    <div>
        <button onClick={() => setPage("store")}>Store</button>
        <button onClick={() => setPage("blog")}>Blog</button>
        {page === "store" ? <Store /> : <Blog />}
    </div>
  );
}

export default App;