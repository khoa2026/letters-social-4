import Avatar from "./Avatar";
import { IconSparkles, IconTag, IconTrending } from "./Icons";
import { FEATURE_HIGHLIGHTS, TOPICS } from "../data/posts";

function RightSidebar({
  posts,
  selectedTopic,
  onSelectTopic,
  onExploreMore,
  onSelectAuthor,
  showAnnotations,
  onToggleAnnotations,
  focusedCallout,
  onFocusCallout,
}) {
  const topPosts = [...posts]
    .sort((a, b) => b.likes - a.likes)
    .slice(0, 3);

  return (
    <aside className="right-sidebar" aria-label="Thông tin nổi bật">
      {/* Nổi bật */}
      <section className="editorial-card widget-card">
        <div className="widget-header">
          <h3 className="widget-title">
            <span className="widget-icon">
              <IconTrending size={17} />
            </span>
            Nổi bật
          </h3>
          <span className="post-index-tag">TOP 3</span>
        </div>

        <div className="trending-list">
          {topPosts.map((post, idx) => (
            <button
              key={post.id}
              type="button"
              className="trending-item"
              onClick={() => onSelectAuthor(post.author)}
              title={`Xem bài viết của ${post.author}`}
            >
              <span className="trending-rank">0{idx + 1}</span>
              <Avatar name={post.author} tone={post.avatarTone} size="sm" />
              <div className="trending-info">
                <div className="trending-name">{post.author}</div>
                <div className="trending-meta">
                  {post.likes} lượt thích · {post.topic}
                </div>
              </div>
            </button>
          ))}
        </div>

        <button
          type="button"
          className="widget-more-btn"
          onClick={onExploreMore}
        >
          Khám phá thêm →
        </button>
      </section>

      {/* Chủ đề lớp học */}
      <section className="editorial-card widget-card">
        <div className="widget-header">
          <h3 className="widget-title">
            <span className="widget-icon">
              <IconTag size={16} />
            </span>
            Chủ đề lớp học
          </h3>
        </div>

        <div className="topic-cloud">
          <button
            type="button"
            className={`topic-chip ${selectedTopic === "Tất cả" ? "active" : ""}`}
            onClick={() => onSelectTopic("Tất cả")}
          >
            Tất cả
          </button>
          {TOPICS.map((topic) => (
            <button
              key={topic}
              type="button"
              className={`topic-chip ${selectedTopic === topic ? "active" : ""}`}
              onClick={() => onSelectTopic(topic)}
            >
              #{topic}
            </button>
          ))}
        </div>
      </section>

      {/* Điểm nổi bật */}
      <section className="editorial-card widget-card">
        <div className="widget-header">
          <h3 className="widget-title">
            <span className="widget-icon">
              <IconSparkles size={16} />
            </span>
            Điểm nổi bật
          </h3>
          <button
            type="button"
            className={`widget-mini-toggle ${showAnnotations ? "is-on" : ""}`}
            onClick={onToggleAnnotations}
          >
            {showAnnotations ? "Đang hiện" : "Đã ẩn"}
          </button>
        </div>

        <div className="highlights-legend">
          <span className="legend-pill">
            <span className="legend-dot legend-dot-practice" />
            Cam đất · Bài thực hành
          </span>
          <span className="legend-pill">
            <span className="legend-dot legend-dot-extension" />
            Xanh rêu · Phần mở rộng
          </span>
        </div>

        <ol className="highlights-list">
          {FEATURE_HIGHLIGHTS.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                className={`highlight-row ${
                  focusedCallout === item.id ? "is-active-item" : ""
                }`}
                onClick={() => onFocusCallout(item.id)}
                title={`Đi tới chú thích số ${item.id}: ${item.title}`}
              >
                <span className={`highlight-num ${item.type}`}>{item.id}</span>
                <div className="highlight-text">
                  <strong>{item.title}</strong>
                  <span>{item.description}</span>
                </div>
              </button>
            </li>
          ))}
        </ol>
      </section>
    </aside>
  );
}

export default RightSidebar;
