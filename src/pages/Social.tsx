import { useState } from "react";
import "./Social.css";
import { useFeed } from "../context/FeedContext";

const communityItems = [
  {
    name: "Blog",
    details:
      "Read the latest articles, tips, and experiences from farmers and experts. Stay updated with new farming techniques, government updates, and success stories.",
  },
  {
    name: "Vlogs",
    details:
      "Watch video blogs from the farming community. Learn visually about crop care, machinery, and real-life farm stories.",
  },
  {
    name: "Feeds",
    details:
      "Find information about community membership fees, event participation charges, and other related costs.",
  },
];

const sampleBlogs = [
  {
    id: 1,
    title: "Sustainable Farming Techniques",
    author: "Rajesh Kumar",
    snippet: "Learn about crop rotation, composting and more to keep your farm healthy...",
  },
  {
    id: 2,
    title: "Government Schemes for Farmers",
    author: "Anita Singh",
    snippet: "Explore the latest government benefits, subsidies, and schemes available to farmers...",
  },
];

const sampleVlogs = [
  {
    id: 1,
    title: "Mandi Price Trends Sep 2025",
    creator: "Sonu Yadav",
    url: "https://www.youtube.com/watch?v=8Pd6OOXMOlk",
  },
  {
    id: 2,
    title: "Pest Management Tips",
    creator: "Kavita Sharma",
    url: "https://www.youtube.com/shorts/n7R8SepO1YE",
  },
];

// Sample feeds if useFeed context is missing or you want example data:
const sampleFeeds = [
  {
    id: 1,
    author: "Rajesh Kumar",
    content: "Yield improved by 20% this season by using organic fertilizers.",
    likes: 10,
    comments: ["Amazing result!", "Can you share your fertilizer details?"],
  },
  {
    id: 2,
    author: "Anita Singh",
    content: "Reminder about the upcoming soil health camp on 25th Sep.",
    likes: 7,
    comments: ["Thanks for the info!", "Will there be free testing?"],
  },
  {
    id: 3,
    author: "Suresh Patel",
    content: "Weather forecasts: Expect good rainfall next week in your region.",
    likes: 12,
    comments: ["Great timing!", "Can you post weekly updates?"],
  },
  {
    id: 4,
    author: "Kavita Sharma",
    content: "New pesticide techniques that are eco-friendly and effective.",
    likes: 8,
    comments: ["This is useful!", "Where to buy these pesticides?"],
  },
];

export default function Community() {
  const [selected, setSelected] = useState<string | null>(null);

  // Use sampleFeeds if no context data:
  const feeds = useFeed()?.feeds || sampleFeeds;

  const likeFeed = useFeed()?.likeFeed || ((id: number) => {});
  const addComment = useFeed()?.addComment || ((id: number, comment: string) => {});

  return (
    <div className="community-container">
      <h1>🌱 Community</h1>
      <div className="community-intro">
        <p style={{ fontWeight: "bold", fontSize: "1.1em" }}>
          किसान साथी समुदाय में आपका स्वागत है
        </p>
        <p>
          नीचे दिए गए विकल्पों में से किसी एक को चुनें और जानें ब्लॉग, व्लॉग्स और फीस से जुड़ी जानकारी।
        </p>
      </div>

      {/* clickable cards */}
      <div className="community-cards">
        {communityItems.map((item) => (
          <div
            key={item.name}
            className={`community-card${
              selected === item.name ? " selected" : ""
            }`}
            onClick={() => setSelected(item.name)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") setSelected(item.name);
            }}
          >
            {item.name}
          </div>
        ))}
      </div>

      {/* details or Feeds */}
      {selected && (
        <div className="community-details">
          {selected === "Feeds" ? (
            <Feeds feeds={feeds} likeFeed={likeFeed} addComment={addComment} />
          ) : selected === "Blog" ? (
            <>
              <h3>Latest Blogs</h3>
              {sampleBlogs.map((blog) => (
                <article key={blog.id} className="blog-article">
                  <h4>{blog.title}</h4>
                  <p>
                    <em>By {blog.author}</em>
                  </p>
                  <p>{blog.snippet}</p>
                </article>
              ))}
            </>
          ) : selected === "Vlogs" ? (
            <>
              <h3>Popular Vlogs</h3>
              {sampleVlogs.map((vlog) => (
                <div key={vlog.id} className="vlog-item">
                  <a href={vlog.url} target="_blank" rel="noopener noreferrer">
                    {vlog.title}
                  </a>
                  <p>
                    <em>By {vlog.creator}</em>
                  </p>
                </div>
              ))}
            </>
          ) : null}
        </div>
      )}
    </div>
  );
}

interface FeedsProps {
  feeds: {
    id: number;
    author: string;
    content: string;
    likes: number;
    comments: string[];
  }[];
  likeFeed: (id: number) => void;
  addComment: (id: number, comment: string) => void;
}

export function Feeds({ feeds, likeFeed, addComment }: FeedsProps) {
  return (
    <div className="feeds-page">
      <h2>Community Feeds</h2>
      {feeds.map((feed) => (
        <div key={feed.id} className="feed-card">
          <p>
            <b>{feed.author}</b>: {feed.content}
          </p>
          <button onClick={() => likeFeed(feed.id)}>👍 {feed.likes}</button>
          <div>
            {feed.comments.map((c, i) => (
              <p key={i}>💬 {c}</p>
            ))}
            <button onClick={() => addComment(feed.id, "Nice post!")}>Add Comment</button>
          </div>
        </div>
      ))}
    </div>
  );
}
