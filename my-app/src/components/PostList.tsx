import { Post } from "../types";
import PostItem from "./PostItem";

interface Props {
  posts: Post[];
  onLike: (id: number) => void;
}

export default function PostList({ posts, onLike }: Props) {
  return (
    <div className="bg-white/20 p-4 rounded-lg space-y-4">
      {posts.map((post) => (
        <PostItem key={post.id} post={post} onLike={onLike} />
      ))}
    </div>
  );
}
