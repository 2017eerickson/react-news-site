function Article({title, created_at, url, author, byline}) {
 
  return (
    // edge case: img and byline may be null
    <div>
    {console.log(author)}
      <h1>{title}</h1>
      <p>{created_at && created_at}</p>
      <a href = {url && url}>{url && url}</a>
      <p>{author? author : "unknown author"}</p>
      <img src= {url? url : "#" }></img>
      <p>{byline && byline }</p>
    </div>
  )
}

export default Article;
