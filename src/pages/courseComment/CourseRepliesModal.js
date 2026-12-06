import React, { useState, useEffect } from "react";
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Spinner,
  Badge,
} from "reactstrap";
import { MessageSquare, User, Calendar, BookOpen } from "react-feather";
import { getCourseReplyCommentsAPI } from "../.././services/courseCommentService/courseCommentService";

const CourseRepliesModal = ({ isOpen, toggle, selectedComment }) => {
  const [replies, setReplies] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && selectedComment?.courseId && selectedComment?.id) {
      fetchReplies();
    } else {
      setReplies([]);
    }
  }, [isOpen, selectedComment]);

  const fetchReplies = async () => {
    try {
      setLoading(true);
      const response = await getCourseReplyCommentsAPI(
        selectedComment.courseId,
        selectedComment.id,
      );
      setReplies(Array.isArray(response) ? response : response?.data || []);
    } catch (error) {
      setReplies([]);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "—";
    try {
      return new Date(dateString).toLocaleDateString("fa-IR");
    } catch {
      return dateString;
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      toggle={toggle}
      className="modal-dialog-centered modal-lg"
    >
      <ModalHeader toggle={toggle}>
        <span className="d-flex align-items-center gap-1">
          <MessageSquare size={18} />
          پاسخ‌های دیدگاه
        </span>
      </ModalHeader>

      <ModalBody>
        {selectedComment && (
          <div className="p-2 mb-3 rounded bg-light border">
            {selectedComment.courseTitle && (
              <div className="d-flex align-items-center text-primary mb-1 small fw-bolder">
                <BookOpen size={14} className="me-1" />
                <span>{selectedComment.courseTitle}</span>
              </div>
            )}

            <div className="d-flex justify-content-between align-items-center mb-1">
              <span className="fw-bolder text-dark d-flex align-items-center">
                <User size={14} className="me-1 text-muted" />
                {selectedComment.author ||
                  selectedComment.userFullName ||
                  "کاربر"}
              </span>
              <span className="text-muted small d-flex align-items-center">
                <Calendar size={14} className="me-1" />
                {formatDate(selectedComment.insertDate)}
              </span>
            </div>

            {selectedComment.title && (
              <h6 className="fw-bolder mb-1">{selectedComment.title}</h6>
            )}

            <p
              className="mb-0 text-secondary"
              style={{ whiteSpace: "pre-wrap" }}
            >
              {selectedComment.describe || "بدون متن"}
            </p>
          </div>
        )}

        <h6 className="fw-bolder mb-2 d-flex align-items-center justify-content-between">
          <span>لیست پاسخ‌ها</span>
          <Badge color="light-primary" pill>
            {replies.length} پاسخ
          </Badge>
        </h6>

        {loading ? (
          <div className="text-center py-4">
            <Spinner color="primary" size="sm" className="me-1" />
            <span className="text-muted small">در حال بارگذاری پاسخ‌ها...</span>
          </div>
        ) : replies.length === 0 ? (
          <div className="text-center py-4 text-muted border rounded bg-light">
            هنوز پاسخی برای این کامنت ثبت نشده است.
          </div>
        ) : (
          <div className="d-flex flex-column gap-2">
            {replies.map((reply) => {
              const authorName =
                reply.author && reply.author !== "null null"
                  ? reply.author
                  : reply.title || "ادمین";

              return (
                <div
                  key={reply.id}
                  className="p-2 border rounded bg-white shadow-sm"
                >
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <span className="fw-bold text-primary d-flex align-items-center small">
                      <User size={14} className="me-1" />
                      {authorName}
                    </span>
                    <span className="text-muted small d-flex align-items-center">
                      <Calendar size={13} className="me-1" />
                      {formatDate(reply.insertDate)}
                    </span>
                  </div>

                  <p
                    className="mb-0 text-dark"
                    style={{ whiteSpace: "pre-wrap" }}
                  >
                    {reply.describe || "بدون متن پاسخ"}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </ModalBody>

      <ModalFooter>
        <Button color="secondary" outline onClick={toggle}>
          بستن
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default CourseRepliesModal;
