import { useParams, Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import MainLayout from "@/layouts/MainLayout";

const PostDetail = () => {
  const { id } = useParams();

  return (
    <MainLayout>
      <div className="max-w-2xl mx-auto py-6">

        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-200 transition-colors mb-8"
        >
          <FiArrowLeft className="text-base" />
          Back to feed
        </Link>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/30 px-8 py-12 text-center">
          <p className="text-xs text-zinc-600 uppercase tracking-widest mb-3">Post</p>
          <p className="text-5xl font-bold text-white mb-4">#{id}</p>
          <p className="text-sm text-zinc-500">
            Full article view is coming soon.
          </p>
        </div>

      </div>
    </MainLayout>
  );
};

export default PostDetail;
