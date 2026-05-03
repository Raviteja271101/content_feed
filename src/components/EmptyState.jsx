import { FiSearch } from "react-icons/fi";

export default function EmptyState({ search }) {
  return (
    <div className="flex flex-col mx-auto items-center py-20 text-gray-400 gap-6 ">
      <div className="bg-pink-100 p-4 rounded-xl shadow-lg size-24 flex mx-auto items-center justify-center ">
        <FiSearch className="text-purple-500 size-12 " />
      </div>
      <p className="text-gradient font-medium text-2xl text-center">
        No Post found for {search}
      </p>
      <p className="text-slate-600 mb-8 text-center max-w-md">
        Try adjusting your filters or search to find what you're looking for
      </p>
    </div>
  );
}
