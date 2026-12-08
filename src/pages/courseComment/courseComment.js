import {
  Card,
  CardBody,
  Spinner,
  Badge,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Form,
  Label,
  Input,
  Button,
} from "reactstrap";
import DataTable from "react-data-table-component";
import { useState, useEffect } from "react";
import {
  Search,
  Eye,
  XCircle,
  CheckCircle,
  Trash2,
  CornerUpLeft,
} from "react-feather";
import toast from "react-hot-toast";
import {
  getCourseCommentManagementApi,
  acceptCourseCommentApi,
  deleteCourseCommentApi,
  addReplyCourseCommentApi,
} from "../../services/courseCommentService/courseCommentService";
import CourseRepliesModal from "./CourseRepliesModal";
const CourseComment = () => {
  const [searchTerm, setsearchTerm] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [comments, setComments] = useState([]);
  const [totalCount, setTotalCount] = useState(0);

  const [isOpenDetail, setIsOpenDetail] = useState(false);
  const [commentsDetail, setcommentsDetail] = useState(null);
  const [deleteCommentId, setDeleteCommentId] = useState(null);

  const [replyModal, setReplyModal] = useState(false);
  const [selectedComment, setSelectedComment] = useState(null);
  const [replyTitle, setReplyTitle] = useState("");
  const [replyDescribe, setReplyDescribe] = useState("");
  const [replyLoading, setReplyLoading] = useState(false);

  const [openReplyModal, setOpenReplyModal] = useState(false);

  const fetchCourseComments = async () => {
    setIsLoading(true);
    setHasError(false);
    try {
      const params = {
        PageNumber: 1,
        RowsOfPage: 300,
        SortingCol: "DESC",
        SortType: "InsertDate",
      };

      const data = await getCourseCommentManagementApi(params);

      setComments(data?.comments ?? []);
      setTotalCount(data?.totalCount ?? 0);

      if (data?.success === false) {
        throw new Error(data.message || "دریافت کامنت ها انجام نشد");
      }
    } catch (error) {
      setHasError(true);

      const errorMessage =
        error?.response?.data?.message || "خطا در دریافت کامنت ها";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };
  const handleAcceptComment = async (commentId) => {
    try {
      toast.loading("در حال تأیید نظر...", { id: "accept-comment" });
      const response = await acceptCourseCommentApi(commentId);

      toast.success("نظر با موفقیت تأیید شد", { id: "accept-comment" });
      fetchCourseComments();
    } catch (error) {
      toast.error(error?.response?.data?.message || "خطا در تأیید نظر", {
        id: "accept-comment",
      });
    }
  };

  const confirmDelete = async () => {
    if (!deleteCommentId) return;

    try {
      toast.loading("در حال حذف نظر...", { id: "delete-comment" });
      await deleteCourseCommentApi(deleteCommentId);
      toast.success("نظر با موفقیت حذف شد", { id: "delete-comment" });
      fetchCourseComments();
    } catch (error) {
      toast.error(error?.response?.data?.message || "خطا در حذف نظر", {
        id: "delete-comment",
      });
    } finally {
      setDeleteCommentId(null);
    }
  };

  const handleCloseReplyModal = () => {
    setReplyModal(false);
    setSelectedComment(null);
    setReplyTitle("");
    setReplyDescribe("");
  };
  const handleSendReply = async (e) => {
    e.preventDefault();

    if (!replyTitle.trim() || !replyDescribe.trim()) {
      toast.error("لطفاً عنوان و متن پاسخ را وارد کنید");
      return;
    }

    try {
      setReplyLoading(true);

      const formData = new FormData();
      formData.append("CommentId", selectedComment?.id);
      formData.append("CourseId", selectedComment?.courseId);
      formData.append("Title", replyTitle);
      formData.append("Describe", replyDescribe);

      await addReplyCourseCommentApi(formData);

      toast.success("پاسخ شما با موفقیت ثبت شد");
      fetchCourseComments();
      handleCloseReplyModal();
    } catch (error) {
      toast.error("خطا در ارسال پاسخ، لطفاً دوباره تلاش کنید");
    } finally {
      setReplyLoading(false);
    }
  };

  useEffect(() => {
    fetchCourseComments();
  }, []);

  const handleOpenDetail = (commentItem) => {
    setcommentsDetail(commentItem);
    setIsOpenDetail(true);
  };

  const filteredComments = comments
    .filter((item) => {
      const term = searchTerm.trim().toLowerCase();
      if (!term) return true;

      const courseTitle = item.courseTitle?.toLowerCase() || "";
      const author = item.author?.toLowerCase() || "";
      const title = item.title?.toLowerCase() || "";
      const describe = item.describe?.toLowerCase() || "";

      return (
        courseTitle.includes(term) ||
        author.includes(term) ||
        title.includes(term) ||
        describe.includes(term)
      );
    })
    .sort((a, b) => new Date(b.insertDate) - new Date(a.insertDate));

  const columns = [
    {
      name: "نام دوره",
      selector: (row) => row.courseTitle,
      sortable: true,
      minWidth: "250px",
    },
    {
      name: "نام دانشجو",
      selector: (row) => row.author,
      sortable: true,
      minWidth: "200px",
    },

    {
      name: "وضعیت",
      cell: (row) => (
        <Badge color={row.accept ? "light-success" : "light-warning"} pill>
          {row.accept ? "تایید شده" : "در انتظار تایید"}
        </Badge>
      ),
    },

    {
      name: "عملیات",
      minWidth: "240px",
      cell: (row) => (
        <div className="column-action d-flex align-items-center gap-1">
          <span
            role="button"
            className="cursor-pointer text-secondary"
            onClick={() => handleOpenDetail(row)}
            title="مشاهده جزئیات"
          >
            <Eye size={17} />
          </span>

          {!row.accept ? (
            <span
              role="button"
              className="cursor-pointer text-danger"
              onClick={() => handleAcceptComment(row.id)}
              title="تایید کامنت"
            >
              <XCircle size={17} />
            </span>
          ) : (
            <span
              role="button"
              className="cursor-pointer text-success"
              onClick={() => {}}
              title="تایید شده"
            >
              <CheckCircle size={17} />
            </span>
          )}
          <span
            role="button"
            className="cursor-pointer text-danger"
            onClick={() => setDeleteCommentId(row.id)}
            title="حذف کامنت"
          >
            <Trash2 size={17} />
          </span>
          <span
            className="text-primary cursor-pointer me-1"
            title="پاسخ به کامنت"
            onClick={() => {
              setSelectedComment(row);
              setReplyModal(true);
            }}
          >
            <CornerUpLeft size={17} />
          </span>
          <button
            type="button"
            className="btn btn-sm btn-outline-info me-1"
            title="مشاهده پاسخ‌ها"
            onClick={() => {
              setSelectedComment(row);
              setOpenReplyModal(true);
            }}
          >
            مشاهده پاسخ‌ها
          </button>
        </div>
      ),
    },
  ];

  const customStyles = {
    table: {
      style: {
        backgroundColor: "transparent",
      },
    },
    tableWrapper: {
      style: {
        backgroundColor: "transparent",
      },
    },
    headRow: {
      style: {
        backgroundColor: "transparent",
        color: "#6e6b7b",
        borderBottomColor: "#ebe9f1",
      },
    },
    rows: {
      style: {
        backgroundColor: "transparent",
        color: "#5e5873",
        borderBottomColor: "#ebe9f1",
      },
      highlightOnHoverStyle: {
        backgroundColor: "#f8f8f8",
      },
    },
    pagination: {
      style: {
        backgroundColor: "transparent",
        color: "#5e5873",
        borderTopColor: "#ebe9f1",
      },
    },
    progress: {
      style: {
        backgroundColor: "transparent",
        color: "#d0d2d6",
      },
    },
  };

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-2">
        <div>
          <h4 className="mb-0 fw-bolder">Course comments</h4>
          <small className="text-muted">
            {" "}
            مشاهده و مدیریت دیدگاه‌های ثبت‌شده توسط کاربران.
          </small>
        </div>

        <div className="d-flex align-items-center gap-2">
          <div
            className="d-flex align-items-center bg-transparent border rounded-pill px-2"
            style={{ width: "260px", borderColor: "#404656" }}
          >
            <span className="text-muted ps-1">
              <Search size={16} />
            </span>
            <input
              type="text"
              className="form-control border-0 bg-transparent shadow-none text-body"
              placeholder="جستجو در کامنت..."
              value={searchTerm}
              onChange={(e) => setsearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      <Card>
        <CardBody>
          <DataTable
            columns={columns}
            className="react-dataTable"
            responsive
            noHeader
            pagination
            data={filteredComments}
            sortServer
            customStyles={customStyles}
            progressPending={isLoading}
            progressComponent={
              <div
                className="d-flex justify-content-center align-items-center"
                style={{ minHeight: "300px" }}
              >
                <Spinner color="primary" />
                <span className="ms-1">در حال بارگذاری کامنت ها...</span>
              </div>
            }
            noDataComponent={
              hasError ? (
                <div className="p-3 text-center">
                  <div className="mb-2">دریافت کامنت ها با خطا مواجه شد.</div>

                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary"
                    onClick={fetchCourseComments}
                  >
                    تلاش مجدد
                  </button>
                </div>
              ) : (
                <div className="p-3">کامنت یافت نشد</div>
              )
            }
          />
          <Modal
            isOpen={isOpenDetail}
            toggle={() => setIsOpenDetail(!isOpenDetail)}
            className="modal-dialog-centered modal-lg"
          >
            <ModalHeader
              toggle={() => setIsOpenDetail(!isOpenDetail)}
              className="bg-primary text-white"
            >
              جزئیات کامنت:
            </ModalHeader>
            <ModalBody>
              {commentsDetail ? (
                <div className="row gy-2">
                  <div className="col-md-6">
                    <span className="fw-bold"> نام نویسنده کامنت : </span>
                    <span>{commentsDetail.author}</span>
                  </div>
                  <div className="col-md-6">
                    <span className="fw-bold"> نام دوره کامنت شده : </span>
                    {commentsDetail.courseTitle || "نامشخص"}
                  </div>
                  <div className="col-md-6">
                    <span className="fw-bold"> عنوان کامنت</span>
                    {commentsDetail.title || "نامشخص"}
                  </div>

                  <div className="col-md-6">
                    <span className="fw-bold"> متن کامنت :</span>
                    <span>{commentsDetail.describe || "نامشخص"}</span>
                  </div>

                  <div className="col-md-6">
                    <span className="fw-bold"> تاریخ ثبت :</span>
                    <span>{commentsDetail.insertDate || "نامشخص"}</span>
                  </div>
                  <div className="col-md-6">
                    <span className="fw-bold"> وضعیت تایید </span>
                    {commentsDetail.accept || "نامشخص"}
                  </div>
                </div>
              ) : (
                <div className="text-center p-3">در حال دریافت اطلاعات...</div>
              )}
            </ModalBody>
          </Modal>
          <Modal
            isOpen={!!deleteCommentId}
            toggle={() => setDeleteCommentId(null)}
            className="modal-dialog-centered modal-sm"
          >
            <ModalHeader toggle={() => setDeleteCommentId(null)}>
              تأیید حذف
            </ModalHeader>
            <ModalBody className="text-center py-3">
              <p className="mb-3">آیا از حذف این نظر مطمئن هستید؟</p>
              <div className="d-flex justify-content-center gap-2">
                <Button
                  color="secondary"
                  size="sm"
                  outline
                  onClick={() => setDeleteCommentId(null)}
                >
                  انصراف
                </Button>
                <Button color="danger" size="sm" onClick={confirmDelete}>
                  بله، حذف کن
                </Button>
              </div>
            </ModalBody>
          </Modal>
          <Modal
            isOpen={replyModal}
            toggle={handleCloseReplyModal}
            className="modal-dialog-centered"
          >
            <ModalHeader toggle={handleCloseReplyModal}>
              ارسال پاسخ به کامنت
            </ModalHeader>

            <Form onSubmit={handleSendReply}>
              <ModalBody>
                <div className="mb-2">
                  <Label for="replyTitle" className="form-label">
                    عنوان پاسخ <span className="text-danger">*</span>
                  </Label>
                  <Input
                    id="replyTitle"
                    type="text"
                    placeholder="مثلاً: پاسخ پشتیبانی..."
                    value={replyTitle}
                    onChange={(e) => setReplyTitle(e.target.value)}
                  />
                </div>

                <div className="mb-1">
                  <Label for="replyDescribe" className="form-label">
                    متن پاسخ <span className="text-danger">*</span>
                  </Label>
                  <Input
                    id="replyDescribe"
                    type="textarea"
                    rows="4"
                    placeholder="توضیحات پاسخ خود را بنویسید..."
                    value={replyDescribe}
                    onChange={(e) => setReplyDescribe(e.target.value)}
                  />
                </div>
              </ModalBody>

              <ModalFooter>
                <Button
                  color="secondary"
                  type="button"
                  outline
                  onClick={handleCloseReplyModal}
                  disabled={replyLoading}
                >
                  انصراف
                </Button>
                <Button color="primary" type="submit" disabled={replyLoading}>
                  {replyLoading ? (
                    <>
                      <Spinner size="sm" className="me-50" />
                      در حال ارسال...
                    </>
                  ) : (
                    "ثبت پاسخ"
                  )}
                </Button>
              </ModalFooter>
            </Form>
          </Modal>
          <CourseRepliesModal
            isOpen={openReplyModal}
            toggle={() => setOpenReplyModal(!openReplyModal)}
            selectedComment={selectedComment}
          />
        </CardBody>
      </Card>
    </>
  );
};
export default CourseComment;
