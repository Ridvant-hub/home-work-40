import { useEffect, useState } from "react";
import "../App.css";

function PostsFetcher() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const fetchPosts = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts?_limit=5"
        );

        if (!response.ok) {
          throw new Error("Помилка завантаження даних");
        }

        const data = await response.json();

        if (isMounted) {
          setPosts(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Сталася помилка");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchPosts();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section>
      <h2>PostsFetcher (асинхронний запит)</h2>
      <p>
        Демонстрація роботи з асинхронними даними. Пости завантажуються з JSONPlaceholder API 
        за допомогою <code>useEffect</code> та <code>fetch</code>.
      </p>

      {isLoading && (
        <div className="status-message status-loading">
          <span className="loading-spinner"></span>
          <span>Завантаження даних...</span>
        </div>
      )}

      {error && (
        <div className="status-message status-error">
          <span>⚠️</span>
          <span>Помилка: {error}</span>
        </div>
      )}

      {!isLoading && !error && posts.length > 0 && (
        <ul className="posts-list">
          {posts.map((post) => (
            <li key={post.id} className="post-item">
              <div className="post-title">{post.title}</div>
              <div className="post-body">{post.body}</div>
            </li>
          ))}
        </ul>
      )}

      {!isLoading && !error && posts.length === 0 && (
        <div className="empty-state">
          <p>Немає доступних постів</p>
        </div>
      )}
    </section>
  );
}

export default PostsFetcher;
