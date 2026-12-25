import { useState } from "react";
import { PRESET_IMAGES, TOPICS } from "../data/posts";
import { IconPen } from "./Icons";

const MAX_CONTENT_LENGTH = 250;

// Hàm khử trùng và chuẩn hóa chuỗi đầu vào
function sanitizeText(rawText) {
  return rawText
    .replace(/<[^>]*>/g, "") // Loại bỏ thẻ HTML thô (vd: <script>, <b>)
    .replace(/[ \t]+/g, " ") // Gộp nhiều dấu cách liên tiếp thành 1 dấu cách
    .trim(); // Xóa khoảng trắng dư ở đầu và cuối
}

function CreatePostForm({
  onAddPost,
  onClose,
  defaultAuthor = "",
  sending = false,
}) {
  const [author, setAuthor] = useState(defaultAuthor);
  const [topic, setTopic] = useState("React");
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");
  const [errors, setErrors] = useState({});

  function validateForm(cleanAuthor, cleanContent) {
    const nextErrors = {};

    if (!cleanAuthor) {
      nextErrors.author = "Vui lòng nhập tên tác giả.";
    } else if (cleanAuthor.length < 2) {
      nextErrors.author = "Tên tác giả phải có ít nhất 2 ký tự.";
    }

    if (!cleanContent) {
      nextErrors.content = "Nội dung bài viết không được để trống.";
    } else if (cleanContent.length < 5) {
      nextErrors.content = "Nội dung bài viết cần tối thiểu 5 ký tự.";
    } else if (cleanContent.length > MAX_CONTENT_LENGTH) {
      nextErrors.content = `Nội dung không được vượt quá ${MAX_CONTENT_LENGTH} ký tự.`;
    }

    return nextErrors;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (sending) return;

    // Bước 1: Khử trùng dữ liệu trước khi kiểm tra
    const cleanAuthor = sanitizeText(author);
    const cleanContent = sanitizeText(content);

    // Bước 2: Xác thực dữ liệu sạch
    const validationErrors = validateForm(cleanAuthor, cleanContent);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Bước 3: Gửi dữ liệu hợp lệ lên component cha (App) và chờ kết quả POST
    const isSuccess = await onAddPost({
      author: cleanAuthor,
      topic,
      content: cleanContent,
      image,
    });

    // Bước 4: Chỉ đặt lại form khi gửi thành công (giữ nguyên nội dung nếu POST lỗi)
    if (isSuccess !== false) {
      setAuthor(defaultAuthor);
      setTopic("React");
      setContent("");
      setImage("");
      setErrors({});
    }
  }

  const isOverLimit = content.length > MAX_CONTENT_LENGTH;
  const isSubmitDisabled =
    sending || !author.trim() || !content.trim() || isOverLimit;

  return (
    <section className="editorial-card composer-card" aria-label="Biểu mẫu tạo bài viết">
      <div className="composer-head">
        <h2 className="composer-title">
          <IconPen size={18} />
          Soạn thư bài viết mới
        </h2>
        {onClose && (
          <button type="button" className="composer-close" onClick={onClose}>
            Đóng biểu mẫu
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="post-form" noValidate>
        <div className="form-row-2">
          <div className="form-group">
            <label htmlFor="author">Tên tác giả</label>
            <input
              id="author"
              type="text"
              className="form-control"
              placeholder="Nhập họ tên của bạn..."
              value={author}
              onChange={(e) => {
                setAuthor(e.target.value);
                if (errors.author) setErrors((prev) => ({ ...prev, author: "" }));
              }}
            />
            {errors.author && <small className="error-text">{errors.author}</small>}
          </div>

          <div className="form-group">
            <label htmlFor="topic">Chủ đề</label>
            <select
              id="topic"
              className="form-control"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            >
              {TOPICS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group">
          <div className="form-label-row">
            <label htmlFor="content">Nội dung bài viết</label>
            <span
              className={`char-counter ${
                isOverLimit ? "char-limit-exceeded" : ""
              }`}
            >
              {content.length}/{MAX_CONTENT_LENGTH}
            </span>
          </div>
          <textarea
            id="content"
            rows="3"
            className="form-control"
            placeholder="Bạn đang học gì hoặc muốn chia sẻ điều gì với lớp hôm nay?"
            value={content}
            onChange={(e) => {
              setContent(e.target.value);
              if (errors.content) {
                setErrors((prev) => ({ ...prev, content: "" }));
              }
            }}
          />
          {errors.content && <small className="error-text">{errors.content}</small>}
        </div>

        <div className="form-group">
          <label htmlFor="post-image">Ảnh minh họa đính kèm (tùy chọn)</label>
          <select
            id="post-image"
            className="form-control"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          >
            {PRESET_IMAGES.map((item) => (
              <option key={item.label} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <div className="composer-footer">
          <span className="composer-hint">
            Tự động lọc thẻ HTML và chuẩn hóa khoảng trắng trước khi đăng.
          </span>
          <button
            type="submit"
            className="btn-primary"
            disabled={isSubmitDisabled}
          >
            {sending ? "Đang gửi bài viết..." : "Đăng bài viết"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default CreatePostForm;
