import { useState } from "react";

interface Props {
  onClose: () => void;
  onSubmit: (title: string, content: string) => void;
}

export default function CreatePostModal({ onClose, onSubmit }: Props) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = () => {
    if (!title || !content) return;
    onSubmit(title, content);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
      <div className="bg-white p-6 rounded-lg w-96">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-bold">Bài viết của bạn</h2>
          <button onClick={onClose}>✕</button>
        </div>
        <input
          type="text"
          placeholder="Tiêu đề"
          className="border w-full mb-3 px-2 py-1 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Nội dung*"
          className="border w-full mb-3 px-2 py-1 rounded"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <div className="flex justify-end gap-2">
          <button
            onClick={handleSubmit}
            className="bg-blue-500 text-white px-3 py-1 rounded"
          >
            Đăng
          </button>
          <button
            onClick={onClose}
            className="bg-red-500 text-white px-3 py-1 rounded"
          >
            Hủy
          </button>
        </div>
      </div>
    </div>
  );
}
