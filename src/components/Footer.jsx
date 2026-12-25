import { useRef, useState } from "react";
import CalloutWrap from "./CalloutWrap";
import { IconEnvelope } from "./Icons";

function Footer({
  onFeedbackSent,
  showAnnotations = false,
  focusedCallout = null,
}) {
  const feedbackRef = useRef(null);
  const [notice, setNotice] = useState("");
  const [isError, setIsError] = useState(false);

  function handleFeedbackSubmit(e) {
    e.preventDefault();
    const rawValue = feedbackRef.current.value.trim();

    if (!rawValue) {
      setIsError(true);
      setNotice("Vui lòng nhập nội dung góp ý trước khi gửi.");
      feedbackRef.current.focus();
      return;
    }

    setIsError(false);
    setNotice(`Đã ghi nhận góp ý: "${rawValue}"`);
    feedbackRef.current.value = "";
    if (onFeedbackSent) {
      onFeedbackSent(rawValue);
    }
  }

  return (
    <footer className="footer-wrap">
      <CalloutWrap
        number={8}
        type="practice"
        title="Góp ý nhanh"
        description="Đọc nội dung bằng useRef khi gửi."
        active={showAnnotations}
        focused={focusedCallout === 8}
        layout="inline-top"
        className="callout-wrap-block"
      >
        <div className="editorial-card feedback-postcard">
          <form onSubmit={handleFeedbackSubmit} className="feedback-form">
            <span className="feedback-icon-badge" aria-hidden="true">
              <IconEnvelope size={18} />
            </span>
            <input
              ref={feedbackRef}
              type="text"
              className="feedback-input"
              placeholder="Góp ý nhanh cho lớp học... (đọc bằng useRef)"
              aria-label="Góp ý nhanh cho lớp học"
            />
            <button type="submit" className="btn-primary">
              Gửi góp ý
            </button>
          </form>

          {notice && (
            <p className={`feedback-notice ${isError ? "is-error" : ""}`}>
              {notice}
            </p>
          )}
        </div>
      </CalloutWrap>

      <p className="footer-meta">
        © 2026 | Letters Social Mini · Lớp Ứng dụng Web · Editorial Stationery Edition
      </p>
    </footer>
  );
}

export default Footer;
