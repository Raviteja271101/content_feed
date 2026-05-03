import "./App.css";
import { useState } from "react";
import postsData from "./data/posts.json";
function App() {
  const [posts] = useState(postsData.posts);
  const [search, setSearch] = useState("");
  const [selectedTag, setSelectedTag] = useState("all");
  const [sortOrder, setSortOrder] = useState("latest");
  const [selectedPost, setSelectedPost] = useState(null);
  const filterPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase()),
  );
  const finalPosts = posts
    .filter((post) => post.title.toLowerCase().includes(search.toLowerCase()))
    .filter((post) => (selectedTag ? post.tags.includes(selectedTag) : true))
    .sort((a, b) =>
      sortOrder === "latest"
        ? new Date(b.timestamp) - new Date(a.timestamp)
        : new Date(a.timestamp) - new Date(b.timestamp),
    );
  return (
    <>
      {" "}
      <input
        type="text"
        placeholder="Search"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
        }}
      />{" "}
      <select onChange={(e) => setSelectedTag(e.target.value)}>
        {" "}
        <option value="all">All</option> <option value="react">React</option>{" "}
        <option value="javascript">JavaScript</option>{" "}
        <option value="css">CSS</option> <option value="html">HTML</option>{" "}
        <option value="typescript">TypeScript</option>{" "}
      </select>{" "}
      <select onChange={(e) => setSortOrder(e.target.value)}>
        {" "}
        <option value="latest">Latest</option>{" "}
        <option value="oldest">Oldest</option>{" "}
      </select>{" "}
      {posts.map((post) => (
        <div className="" key={post.id}>
          {" "}
          <h1>{post.title}</h1> <p>{post.description}</p>{" "}
        </div>
      ))}{" "}
      {filterPosts
        .filter((post) =>
          selectedTag ? post.tags.includes(selectedTag) : true,
        )
        .map((post) => (
          <div className="" key={post.id}>
            {" "}
            <h1>{post.title}</h1> <p>{post.description}</p>{" "}
          </div>
        ))}{" "}
      {filterPosts.map((post) => {
        <div className="" key={post.id}>
          {" "}
          <h1>{post.title}</h1> <p>{post.description}</p>{" "}
        </div>;
      })}{" "}
      {filterPosts.sort((a, b) =>
        sortOrder === "latest"
          ? new Date(b.timestamp) - new Date(a.timestamp)
          : new Date(a.timestamp) - new Date(b.timestamp),
      )}{" "}
      {finalPosts.length === 0 && <p>No results found</p>}{" "}
    </>
  );
}
export default App;
