import { useState, useEffect } from "react";

function Blog() {
    let [posts, setPosts] = useState([]);
    let [loading, setLoading] = useState(true);
    let [error, setError] = useState(false);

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

    return (
        <div dir="ltr">
            <h1>Abd's Blog</h1>
            <div className="grid">
                {posts.map(p => (
                    <article kiy={p.id}>
                        <h3>{p.title}</h3>
                        <p>{p.body}</p>
                    </article>
                ))}
            </div>
        </div>
    );
}

export default Blog;