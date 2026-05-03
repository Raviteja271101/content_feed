import { getTagGradient, formatTagLabel } from "../utils/helpers";
import feedData from "../data/posts.json";

export default function TagPills({ tags }) {
  const { tagGradients, tagGradientFallbacks } = feedData;

  return (
    <div className="flex flex-wrap gap-2 pt-2">
      {tags.map((tag, i) => (
        <span
          key={`${tag}-${i}`}
          className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-medium text-white shadow-lg ${getTagGradient(tag, i, tagGradients, tagGradientFallbacks)}`}
        >
          {formatTagLabel(tag)}
        </span>
      ))}
    </div>
  );
}
