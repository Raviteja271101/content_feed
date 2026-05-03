import TagPills from "./TagPills";
import { formatRelativeTime } from "../utils/helpers";

export default function PostCard({ post, onClick }) {
  return (
    <div
      onClick={() => onClick(post)}
      className="post-card border border-purple-200 p-4 flex flex-col gap-2 rounded-lg bg-white/80 hover:shadow-2xl hover:shadow-purple-500/20 hover:scale-[1.02] hover:border-purple-300 transition-all cursor-pointer group"
    >
      <h1 className="text-[#0F172B] text-2xl font-medium group-hover:text-purple-700 transition-colors">
        {post.title}
      </h1>
      <p className="text-[#45556C] text-sm line-clamp-2 h-full">
        {post.description}
      </p>
      <div className="flex flex-col md:flex-row md:items-center h-full md:justify-between gap-2 ">
        <TagPills tags={post.tags} />
        <span className="text-xs text-purple-600 font-medium">
          {formatRelativeTime(post.timestamp)}
        </span>
      </div>
    </div>
  );
}
