// src/context/FeedContext.jsx
import { createContext, useState, useContext } from "react";

const FeedContext = createContext();

export function FeedProvider({ children }) {
  const [feeds, setFeeds] = useState([
    {
      id: 1,
      type: "blog",
      author: "Farmer Sita",
      content: "How to grow organic wheat 🌾",
      likes: 3,
      comments: [],
    },
  ]);

  const addFeed = (feed) => setFeeds([feed, ...feeds]);
  const likeFeed = (id) =>
    setFeeds(
      feeds.map((f) =>
        f.id === id ? { ...f, likes: f.likes + 1 } : f
      )
    );
  const addComment = (id, comment) =>
    setFeeds(
      feeds.map((f) =>
        f.id === id
          ? { ...f, comments: [...f.comments, comment] }
          : f
      )
    );

  return (
    <FeedContext.Provider value={{ feeds, addFeed, likeFeed, addComment }}>
      {children}
    </FeedContext.Provider>
  );
}

export const useFeed = () => useContext(FeedContext);
