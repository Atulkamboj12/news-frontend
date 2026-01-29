import { useEffect, useState } from "react";
import { fetchNews } from "../services/api";
import NewsCard from "./NewsCard";

function NewsList({ query }) {
  const [news, setNews] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetchNews({ ...query, page })
      .then((res) => setNews(res.data.articles))
      .finally(() => setLoading(false));
  }, [query, page]);

 return (
  <div>
    {loading && <p>Loading...</p>}

    {/* GRID CONTAINER */}
    <div className="journal-grid">
      {news.map((n, i) => (
        <NewsCard key={i} article={n} />
      ))}
    </div>

    {/* PAGINATION */}
    <div className="pagination">
      <button
        disabled={page === 1}
        onClick={() => setPage((p) => p - 1)}
      >
        Previous
      </button>

      <span>Page {page}</span>

      <button onClick={() => setPage((p) => p + 1)}>
        Next
      </button>
    </div>
  </div>
);
}

export default NewsList;