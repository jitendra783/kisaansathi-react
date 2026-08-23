import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

interface Feed {
  id: number;
  type: string;
  author: string;
  content: string;
  likes: number;
  comments: string[];
}

interface FeedContextType {
  feeds: Feed[];
  addFeed: (feed: Feed) => void;
  likeFeed: (id: number) => void;
  addComment: (id: number, comment: string) => void;
}

const FeedContext = createContext<FeedContextType | undefined>(undefined);

interface FeedProviderProps {
  children: ReactNode;
}

export function FeedProvider({ children }: FeedProviderProps) {
  const [feeds, setFeeds] = useState<Feed[]>([
    {
      id: 1,
      type: "blog",
      author: "Farmer Sita",
      content: "How to grow organic wheat 🌾",
      likes: 3,
      comments: [],
    },
  ]);

  const addFeed = (feed: Feed) => {
    setFeeds((prev) => [feed, ...prev]);
  };

  const likeFeed = (id: number) => {
    setFeeds((prev) =>
      prev.map((feed) =>
        feed.id === id
          ? { ...feed, likes: feed.likes + 1 }
          : feed
      )
    );
  };

  const addComment = (id: number, comment: string) => {
    setFeeds((prev) =>
      prev.map((feed) =>
        feed.id === id
          ? {
              ...feed,
              comments: [...feed.comments, comment],
            }
          : feed
      )
    );
  };

  return (
    <FeedContext.Provider
      value={{
        feeds,
        addFeed,
        likeFeed,
        addComment,
      }}
    >
      {children}
    </FeedContext.Provider>
  );
}

export function useFeed() {
  const context = useContext(FeedContext);

  if (!context) {
    throw new Error("useFeed must be used within FeedProvider");
  }

  return context;
}