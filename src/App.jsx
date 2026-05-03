import { useState, useMemo } from "react";
import feedData from "./data/posts.json";
import PostCard from "./components/PostCard";
import PostModal from "./components/PostModal";
import { FiFilter, FiSearch } from "react-icons/fi";
import { IoSparklesOutline } from "react-icons/io5";
import EmptyState from "./components/EmptyState";

function App() {
  const [search, setSearch] = useState("");
  const [selectedTag, setSelectedTag] = useState("all");
  const [sortOrder, setSortOrder] = useState("latest");
  const [selectedPost, setSelectedPost] = useState(null);

  const tags = useMemo(() => {
    const allTags = feedData.posts.flatMap((post) => post.tags);
    return ["all", ...new Set(allTags)];
  }, []);

  const filteredPosts = useMemo(() => {
    return feedData.posts
      .filter((post) => post.title.toLowerCase().includes(search.toLowerCase()))
      .filter((post) =>
        selectedTag === "all" ? true : post.tags.includes(selectedTag),
      )
      .sort((a, b) => {
        const timeA = new Date(a.timestamp).getTime();
        const timeB = new Date(b.timestamp).getTime();
        return sortOrder === "latest" ? timeB - timeA : timeA - timeB;
      });
  }, [search, selectedTag, sortOrder]);

  return (
    <div className="max-w-[1200px] mx-auto p-8 min-h-screen bg-white/70 md:my-10 rounded-xl">
      <header className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient rounded-xl">
            <IoSparklesOutline className="size-6 text-white" />
          </div>
          <h2 className="text-2xl font-medium bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Content Feed
          </h2>
        </div>
        <div className="size-10 rounded-full bg-linear-to-br from-purple-500 via-pink-500 to-orange-500 ring-4 ring-purple-100"></div>
      </header>

      <div className="flex flex-col gap-4 mb-8">
        <div className="flex-1 border-2 border-purple-200 bg-white rounded-xl p-2 flex items-center gap-2">
          <FiSearch className="size-5 text-purple-500" />
          <input
            className="w-full outline-none"
            placeholder="Search by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-purple-600 font-medium flex gap-2 items-center">
            {" "}
            <FiFilter />
            Filter by tag:
          </span>
          <div className="flex flex-wrap gap-2 ">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all border cursor-pointer 
              ${
                selectedTag === tag
                  ? "bg-gradient border-0 text-white shadow-md"
                  : "bg-transparent border-purple-100 text-purple-500 hover:border-purple-300"
              }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
        <div className="flex gap-2 items-center h-full">
          <p className="text-purple-600 font-medium">Sort by:</p>
          <select
            className="border-2 border-purple-200 rounded-xl px-4 py-2 outline-0"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option className="border-2 border-purple-400" value="latest">
              Latest First
            </option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>
      </div>

      {filteredPosts.length === 0 ? (
        <EmptyState search={search} />
      ) : (
        <div className="grid gap-4">
          {filteredPosts.map((post) => (
            <PostCard key={post.id} post={post} onClick={setSelectedPost} />
          ))}
        </div>
      )}

      <PostModal post={selectedPost} onClose={() => setSelectedPost(null)} />
    </div>
  );
}

export default App;
