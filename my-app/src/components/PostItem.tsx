import { Post } from "../types";
import { Heart } from "lucide-react";

interface Props {
  post: Post;
  onLike: (id: number) => void;
}
export default function PostItem({ post, onLike }: Props) {
  return (
    <div className="bg-white p-4 rounded-lg flex justify-between items-start">
      <div>
        <h3 className="font-bold">{post.title}</h3>
        <p>{post.content}</p>
        <button onClick={() => onLike(post.id)}>
        </button>
      </div>
      <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center">
      </div>
    </div>
    
  );
}
