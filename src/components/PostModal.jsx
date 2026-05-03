import TagPills from "./TagPills";
import { formatRelativeTime } from "../utils/helpers";
import { FaRegCalendar } from "react-icons/fa";

export default function PostModal({ post, onClose }) {
  if (!post) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl p-8 max-w-2xl w-full shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-purple-600 font-bold"
        >
          ✕
        </button>
        <h2 className="text-3xl font-semibold mb-4 text-gradient">
          {post.title}
        </h2>
        <TagPills tags={post.tags} />
        <div className="flex gap-2 items-center mt-4">
          <FaRegCalendar className="text-purple-600 text-base font-bold" />
          <p className=" text-sm font-medium text-purple-600">
            Posted {formatRelativeTime(post.timestamp)}
          </p>
        </div>
        <p className="text-gray-600 mt-6 leading-relaxed">{post.description}</p>
      </div>
    </div>
  );
}
