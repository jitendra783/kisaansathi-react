import { useFeed } from "../context/FeedContext";

export default function Feeds() {
  const { feeds, likeFeed, addComment } = useFeed();

  return (
    <div className="feeds-page">
      <h2>Community Feeds</h2>
      {feeds.map((feed) => (
        <div key={feed.id} className="feed-card">
          <p><b>{feed.author}</b>: {feed.content}</p>
          <button onClick={() => likeFeed(feed.id)}>👍 {feed.likes}</button>
          <div>
            {feed.comments.map((c, i) => (
              <p key={i}>💬 {c}</p>
            ))}
            <button onClick={() => addComment(feed.id, "Nice post!")}>
              Add Comment
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
