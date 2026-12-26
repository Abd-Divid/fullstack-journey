import { useState, useEffect } from "react";

function Blog() {
    let [posts, setPosts] = useState([]);
    let [loading, setLoading] = useState(true);
    let [error, setError] = useState(false);
    let [search, setSearch] = useState("");
    let [favorite, setFavorite] = useState(() => {
        let saved = localStorage.getItem("favorite");
        return saved ? JSON.parse(saved) : [];
    });
    let [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark");

    useEffect(() => {
        localStorage.setItem("favorite", JSON.stringify(favorite));
    },[favorite]); 

    useEffect(() => {
        document.body.classList.toggle("dark", dark);
        localStorage.setItem("theme", dark ? "dark" : "light");
        return () => document.body.classList.remove("dark");
    }, [dark]);

    useEffect(() => {
        async function loadPost() {
            try {
                let r = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=9");
                let data = await r.json();
                setPosts(data);
                setLoading(false);
            } catch {
                setError(true);
                setLoading(false);
            }
        }
        loadPost();
    },[]);
    
    if (loading) {
        return <p> loading ...</p>;
    }
    if(error) {
        return <p>It was a mistake! Make sure you are connected to the internet </p>
    }

    function toggleFavorite(id) {
        if ( favorite.includes(id)) {
            setFavorite(favorite.filter(f => f !== id));
    } else {
        setFavorite([...favorite, id]);
      }
    }
    let filtered = posts.filter(p => p.title.toLowerCase().includes(search.toLowerCase()));
    
    return (
        <div dir="ltr">
            <h1>Abd's Blog</h1>
            <button style={{ display: "block", marginBottom: "10px" }} onClick={() => setDark(!dark)}>
                 {dark ? "☀️ Light" : "🌙 Dark"}
            </button>
            <input type="text" placeholder="Search posts..." value={search} onChange={(e) => setSearch(e.target.value)} />
            <div className="grid">
                {filtered.length === 0 ? (
                    <p>No matching results 🔍</p>
                ) : ( 
                    filtered.map(p => (
                        <article key={p.id}>
                            <h3>{p.title}</h3>
                            <p>{p.body}</p>
                            <button onClick={() => toggleFavorite(p.id)}>
                                {favorite.includes(p.id) ? "🌟" : "⭐"}
                            </button>
                        </article>
                ))
             )}
            </div>
        </div>
    );
}

export default Blog;