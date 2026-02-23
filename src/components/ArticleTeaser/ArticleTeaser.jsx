function ArticleTeaser({objectId, title, created_at, handleTitleClick}) {
  
  return (
    <div>
      <h2 onClick={handleTitleClick(objectId)}>{title}</h2>
      <p>{created_at}</p>
    </div>
  )
}

export default ArticleTeaser;
