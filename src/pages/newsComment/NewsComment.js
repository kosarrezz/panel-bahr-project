import {
  Card,
  CardBody,
  Spinner,
  Badge,
  Modal,
  ModalHeader,
  ModalBody,
} from "reactstrap";
import DataTable from "react-data-table-component";
import { useState, useEffect } from "react";
import { Search, Eye } from "react-feather";
import { getAdminNewsComments } from "../../services/newsCommentServices/newsCommentServices";
import { getUserListApi } from "../../services/user/user-services";

const NewsComment = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [comments, setComments] = useState([]);
  const [users, setUsers] = useState([]);
  const [isOpenDetail, setIsOpenDetail] = useState(false);
  const [commentDetail, setCommentDetail] = useState(null);

  const fetchData = async () => {
    setIsLoading(true);
    setHasError(false);

    try {
      const [commentsResponse, usersResponse] = await Promise.all([
        getAdminNewsComments(),
        getUserListApi({
          PageNumber: 1,
          RowsOfPage: 50,
          Query: "",
        }),
      ]);

      const receivedComments = Array.isArray(commentsResponse)
        ? commentsResponse
        : [];
      const receivedUsers = Array.isArray(usersResponse?.listUser)
        ? usersResponse.listUser
        : [];
      setComments(receivedComments);
      setUsers(receivedUsers);
    } catch (error) {
      setHasError(true);
      setComments([]);
      setUsers([]);
      console.error("خطا در دریافت اطلاعات:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateValue) => {
    if (!dateValue) return "ثبت نشده";

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) return "تاریخ نامعتبر";

    return date.toLocaleDateString("fa-IR");
  };

  useEffect(() => {
    fetchData();
  }, []);

  const getAuthorName = (userId) => {
    const author = users.find((user) => String(user.id) === String(userId));

    if (!author) return `کاربر #${userId}`;

    return (
      `${author.fName || ""} ${author.lName || ""}`.trim() || `کاربر #${userId}`
    );
  };

  const handleOpenDetail = (commentItem) => {
    setCommentDetail(commentItem);
    setIsOpenDetail(true);
  };

  const filteredComments = comments.filter((item) => {
    const term = searchTerm.trim().toLowerCase();

    if (!term) return true;

    const title = String(item.title ?? "").toLowerCase();
    const describe = String(item.describe ?? "").toLowerCase();
    const newsId = String(item.newsId ?? "").toLowerCase();
    const userId = String(item.userId ?? "").toLowerCase();
    const authorName = getAuthorName(item.userId).toLowerCase();

    return (
      title.includes(term) ||
      describe.includes(term) ||
      newsId.includes(term) ||
      userId.includes(term) ||
      authorName.includes(term)
    );
  });

  const columns = [
    {
      name: "نویسنده نظر",
      selector: (row) => getAuthorName(row.userId),
      sortable: true,
      minWidth: "150px",
      cell: (row) => (
        <span className="fw-bold text-primary">
          {getAuthorName(row.userId)}
        </span>
      ),
    },
    {
      name: "عنوان نظر",
      selector: (row) => row.title || "",
      sortable: true,
      minWidth: "200px",
      cell: (row) => (
        <span className="fw-bolder">{row.title || "بدون عنوان"}</span>
      ),
    },
    {
      name: "متن نظر",
      selector: (row) => row.describe || "",
      sortable: true,
      minWidth: "260px",
      cell: (row) => (
        <span
          className="text-truncate"
          style={{ maxWidth: "250px" }}
          title={row.describe}
        >
          {row.describe || "-"}
        </span>
      ),
    },
    {
      name: "نوع نظر",
      minWidth: "130px",
      cell: (row) => (
        <Badge color={row.parentId ? "light-info" : "light-primary"} pill>
          {row.parentId ? "پاسخ" : "نظر اصلی"}
        </Badge>
      ),
    },
    {
      name: "تاریخ ثبت",
      selector: (row) => row.inserDate || "",
      sortable: true,
      minWidth: "140px",
      cell: (row) => <span>{formatDate(row.inserDate)}</span>,
    },
    {
      name: "عملیات",
      minWidth: "100px",
      cell: (row) => (
        <div className="column-action d-flex align-items-center">
          <span
            role="button"
            className="cursor-pointer text-secondary"
            onClick={() => handleOpenDetail(row)}
            title="مشاهده جزئیات"
          >
            <Eye size={18} />
          </span>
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

  const closeDetail = () => {
    setIsOpenDetail(false);
    setCommentDetail(null);
  };

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-2">
        <div>
          <h4 className="mb-0 fw-bolder">news comments</h4>
          <small className="text-muted">news comments Management</small>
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
              onChange={(e) => setSearchTerm(e.target.value)}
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
            customStyles={customStyles}
            progressPending={isLoading}
            progressComponent={
              <div
                className="d-flex justify-content-center align-items-center"
                style={{ minHeight: "300px" }}
              >
                <Spinner color="primary" />
                <span className="ms-1">در حال بارگذاری کامنت‌ها...</span>
              </div>
            }
            noDataComponent={
              hasError ? (
                <div className="p-3 text-center">
                  <div className="mb-2">دریافت کامنت‌ها با خطا مواجه شد.</div>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary"
                    onClick={fetchData}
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
            toggle={closeDetail}
            className="modal-dialog-centered modal-lg"
          >
            <ModalHeader toggle={closeDetail} className="bg-primary text-white">
              جزئیات کامنت
            </ModalHeader>
            <ModalBody>
              {commentDetail && (
                <div className="row gy-2">
                  <div className="col-md-6">
                    <span className="fw-bold">عنوان نظر: </span>
                    <span>{commentDetail.title || "نامشخص"}</span>
                  </div>
                  <div className="col-md-6">
                    <span className="fw-bold">نویسنده: </span>
                    <span>{getAuthorName(commentDetail.userId)}</span>
                  </div>
                  <div className="col-md-6">
                    <span className="fw-bold">شناسه کاربر: </span>
                    <span>{commentDetail.userId || "نامشخص"}</span>
                  </div>
                  <div className="col-md-6">
                    <span className="fw-bold">شناسه خبر: </span>
                    <span>{commentDetail.newsId || "نامشخص"}</span>
                  </div>
                  <div className="col-md-6">
                    <span className="fw-bold">نوع نظر: </span>
                    <span>{commentDetail.parentId ? "پاسخ" : "نظر اصلی"}</span>
                  </div>
                  <div className="col-md-6">
                    <span className="fw-bold">تاریخ ثبت: </span>
                    <span>{formatDate(commentDetail.inserDate)}</span>
                  </div>
                  <div className="col-12 mt-2">
                    <span className="fw-bold d-block mb-1">متن نظر:</span>
                    <div className="p-2 border rounded bg-light">
                      {commentDetail.describe || "توضیحی ثبت نشده است."}
                    </div>
                  </div>
                </div>
              )}
            </ModalBody>
          </Modal>
        </CardBody>
      </Card>
    </>
  );
};

export default NewsComment;
