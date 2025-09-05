import { useState } from "react";
import Header from "./components/Header";
import Filter from "./components/Filter";
import PostList from "./components/PostList";
import CreatePostModal from "./components/CreatePostModal";
import { Post } from "./components/types.ts";

function App() {
  const [posts, setPosts] = useState<Post[]>([
    { id: 1, title: "Tiêu đề 1", content: "Nội dung 1", liked: true },
    { id: 2, title: "Tiêu đề 2", content: "Nội dung 2", liked: false },
  ]);

  const [filter, setFilter] = useState<"all" | "liked">("all");
  const [showModal, setShowModal] = useState(false);

  const addPost = (title: string, content: string) => {
    const newPost: Post = {
      id: Date.now(),
      title,
      content,
      liked: false,
    };
    setPosts([newPost, ...posts]);
  };

  const toggleLike = (id: number) => {
    setPosts(
      posts.map((p) =>
        p.id === id ? { ...p, liked: !p.liked } : p
      )
    );
  };

  const filteredPosts =
    filter === "liked" ? posts.filter((p) => p.liked) : posts;

  const totalLikes = posts.filter((p) => p.liked).length;

  return (
    <div className="min-h-screen bg-gradient-to-tr from-blue-500 to-purple-500 p-6">
      <div className="max-w-xl mx-auto">
        <Header totalPosts={posts.length} totalLikes={totalLikes} />
        <Filter onChange={setFilter} onOpenModal={() => setShowModal(true)} />
        <PostList posts={filteredPosts} onLike={toggleLike} />
        {showModal && (
          <CreatePostModal
            onClose={() => setShowModal(false)}
            onSubmit={addPost}
          />
        )}
      </div>
    </div>
  );
}
export default App;
