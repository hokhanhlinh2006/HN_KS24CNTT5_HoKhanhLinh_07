interface Props {
  onChange: (val: "all" | "liked") => void;
  onOpenModal: () => void;
}

export default function Filter({ onChange, onOpenModal }: Props) {
  return (
    <div className="bg-white/20 p-4 rounded-lg mb-6 text-center">
      <label className="text-white mr-2">Lọc theo:</label>
      <select
        className="rounded px-2 py-1"
        onChange={(e) => onChange(e.target.value as "all" | "liked")}
      >
        <option value="all">Tất cả bài viết</option>
        <option value="liked">Bài viết yêu thích</option>
      </select>
      <button
        onClick={onOpenModal}
        className="ml-4 bg-red-500 text-white px-4 py-1 rounded"
      >
        Tạo bài viết
      </button>
    </div>
  );
}
