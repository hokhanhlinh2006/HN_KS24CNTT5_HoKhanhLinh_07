interface Props {
  totalPosts: number;
  totalLikes: number;
}

export default function Header({ totalPosts, totalLikes }: Props) {
  return (
    <div className="flex justify-center gap-6 text-white mb-6">
      <div className="bg-white/20 px-6 py-3 rounded-lg text-center">
        <p className="text-2xl font-bold">{totalPosts}</p>
        <p>Bài viết</p>
      </div>
      <div className="bg-white/20 px-6 py-3 rounded-lg text-center">
        <p className="text-2xl font-bold">{totalLikes}</p>
        <p>Lượt thích</p>
      </div>
    </div>
  );
}
