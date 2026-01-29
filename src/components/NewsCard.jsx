function NewsCard({ article }) {
  const openArticle = () => {
    window.open(article.url, "_blank");
  };

  return (
    <div className="news-card" onClick={openArticle}>
      {article.image && (
        <img src={article.image} alt={article.title} />
      )}
      <div className="news-content">
        <h3>{article.title}</h3>
        <p>{article.description}</p>
        <small>Click to read full article</small>
      </div>
    </div>
  );
}

export default NewsCard;