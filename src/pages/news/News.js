import { Card, CardBody, Spinner } from "reactstrap";
import DataTable from "react-data-table-component";
import { useState, useEffect } from "react";
import { Search, Eye, Edit, CheckCircle, XCircle } from "react-feather";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { Modal, ModalHeader, ModalBody, ModalFooter, Button } from "reactstrap";
import {
  activeAndDeactiveNewsApi,
  getNewsListApi,
} from "../../services/news-services/news-services";
import NewsStats from "./Newstats";
import { getDashboardReportApi } from "../../services/report.service/reportservice";

const News = () => {
  const navigate = useNavigate();
  const [NewsDetail, setNewsDetail] = useState(null);
  const [searchTerm, setsearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [News, setNews] = useState([]);
  const [isOpenDetail, setIsOpenDetail] = useState(false);
  const [updatingNewsId, setUpdatingNewsId] = useState(null);

  const [dashboardReport, setDashboardReport] = useState(null);

  const fetchNews = async () => {
    setIsLoading(true);
    setHasError(false);
    try {
      const data = await getNewsListApi({
        PageNumber: 1,
        RowsOfPage: 500,
        SortingCol: "InsertDate",
        SortType: "DESC",
        Query: debouncedSearch,
      });
      if (data?.success === false) {
        throw new Error(data.message || "دریافت اخبار ها انجام نشد");
      }

      setNews(data?.news ?? []);
    } catch (error) {
      setHasError(true);

      const errorMessage =
        error?.response?.data?.message || "خطا در دریافت اخبار ها";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, [debouncedSearch]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const formatDate = (dateValue) => {
    if (!dateValue) return "ثبت نشده";

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) return "تاریخ نامعتبر";

    return date.toLocaleDateString("fa-IR");
  };

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const res = await getDashboardReportApi();
        setDashboardReport(res);
      } catch (err) {}
    };
    fetchReport();
  }, []);

  const handleOpenDetail = (news) => {
    setNewsDetail(news);
    setIsOpenDetail(true);
  };
  const handleToggleNewsStatus = async (newStatus, id) => {
    if (updatingNewsId === id) return;

    const oldNews = News.find((item) => item.id === id);
    if (!oldNews) return;

    setUpdatingNewsId(id);
    setNews((currentNews) =>
      currentNews.map((item) =>
        item.id === id ? { ...item, active: newStatus } : item,
      ),
    );

    try {
      const res = await activeAndDeactiveNewsApi({
        Active: newStatus,
        Id: id,
      });

      if (res?.success === false) {
        throw new Error(res.message || "تغییر وضعیت خبر انجام نشد");
      }

      toast.success(newStatus ? "خبر فعال شد" : "خبر غیرفعال شد");
    } catch (error) {
      setNews((currentNews) =>
        currentNews.map((item) =>
          item.id === id ? { ...item, active: oldNews.active } : item,
        ),
      );

      toast.error(
        error?.response?.data?.message ||
          error.message ||
          "خطا در تغییر وضعیت خبر",
      );
    } finally {
      setUpdatingNewsId(null);
    }
  };

  const columns = [
    {
      name: "تصویر",
      selector: (row) => row.currentImageAddress,
      cell: (row) => (
        <img
          src={row.currentImageAddress || "مسیر_عکس_پیشفرض"}
          alt="news"
          style={{
            width: "40px",
            height: "40px",
            objectFit: "cover",
            borderRadius: "50%",
          }}
        />
      ),
      width: "90px",
    },

    {
      name: "عنوان خبر",
      selector: (row) => row.title,
      sortable: true,
      width: "210px",
      cell: (row) => (
        <span className="text-truncate d-inline-block w-100" title={row.title}>
          {row.title}
        </span>
      ),
    },
    {
      name: " عنوان دوم",
      selector: (row) => row.googleTitle,
      sortable: true,
      width: "190px",
      cell: (row) => (
        <span
          className="text-truncate d-inline-block w-100"
          title={row.googleTitle}
        >
          {row.googleTitle}
        </span>
      ),
    },
    {
      name: " تاریخ ایجاد ",
      selector: (row) => row.insertDate,
      cell: (row) => formatDate(row.insertDate),
      sortable: true,
      width: "140px",
    },
    {
      name: "   تاریخ آپدیت ",
      selector: (row) => row.updateDate,
      cell: (row) => formatDate(row.updateDate),
      sortable: true,
      width: "140px",
    },
    {
      name: " نویسنده خبر ",
      selector: (row) => row.addUserFullName,
      sortable: true,
      width: "180px",
    },
    {
      name: "عملیات",
      minWidth: "110px",
      cell: (row) => (
        <div className="d-flex gap-1">
          <Eye
            size={16}
            style={{ cursor: "pointer" }}
            onClick={() => handleOpenDetail(row)}
          />
          <span
            role="button"
            className="cursor-pointer text-primary mx-1"
            onClick={() => {
              navigate(`/news/edit/${row.id}`);
            }}
            title=" ویرایش"
          >
            <Edit size={17} />
          </span>
          {row.active ? (
            <span
              role="button"
              className="cursor-pointer text-danger"
              onClick={() => handleToggleNewsStatus(false, row.id)}
              title="غیرفعال کردن اخبار"
            >
              <XCircle size={17} />
            </span>
          ) : (
            <span
              role="button"
              className="cursor-pointer text-success"
              onClick={() => handleToggleNewsStatus(true, row.id)}
              title="فعال کردن اخبار"
            >
              <CheckCircle size={17} />
            </span>
          )}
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
    noData: {
      style: {
        backgroundColor: "transparent",
        color: "#b4b7bd",
      },
    },
  };

  return (
    <>
      <NewsStats reportData={dashboardReport} totalNews={News?.length} />

      <div className="d-flex flex-wrap justify-content-between align-items-center gap-1 mb-2">
        <div>
          <h4 className="mb-0 fw-bolder">News</h4>
          <small className="text-muted">
            ثبت و مدیریت اخبار و اطلاعیه‌های منتشرشده در سایت.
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
              placeholder="جستجو اخبار..."
              value={searchTerm}
              onChange={(e) => setsearchTerm(e.target.value)}
            />
          </div>
        </div>

        <button
          className="btn btn-primary text-nowrap"
          onClick={() => navigate("/news/add")}
        >
          + Add News
        </button>
      </div>

      <Card>
        <CardBody>
          <DataTable
            className="react-dataTable"
            columns={columns}
            keyField="id"
            responsive
            noHeader
            pagination
            data={News}
            sortServer
            customStyles={customStyles}
            progressPending={isLoading}
            progressComponent={
              <div
                className="d-flex justify-content-center align-items-center"
                style={{ minHeight: "300px" }}
              >
                <Spinner color="primary" />
                <span className="ms-1">در حال بارگذاری اخبارها...</span>
              </div>
            }
            noDataComponent={
              hasError ? (
                <div className="p-3 text-center">
                  <div className="mb-2">دریافت اخبار با خطا مواجه شد.</div>

                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary"
                    onClick={fetchNews}
                  >
                    تلاش مجدد
                  </button>
                </div>
              ) : (
                <div className="p-3">اخباری یافت نشد</div>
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
              className="bg-transparent pb-0"
            >
              <div className="d-flex align-items-center gap-1">
                <span className="fs-5 fw-bolder text-primary">جزئیات خبر</span>
                {NewsDetail?.title && (
                  <span className="badge bg-light-primary text-primary">
                    {NewsDetail.title}
                  </span>
                )}
              </div>
            </ModalHeader>

            <ModalBody className="pt-2">
              {NewsDetail ? (
                <div className="row g-2">
                  <div className="col-12 col-md-6">
                    <div className="p-1 border rounded bg-light">
                      <span className="text-muted d-block small mb-50">
                        نام خبر
                      </span>
                      <span className="fw-semibold text-dark">
                        {NewsDetail.title || "ثبت نشده"}
                      </span>
                    </div>
                  </div>

                  <div className="col-12 col-md-6">
                    <div className="p-1 border rounded bg-light">
                      <span className="text-muted d-block small mb-50">
                        عنوان
                      </span>
                      <span className="fw-semibold text-dark">
                        {NewsDetail.googleTitle || "نامشخص"}
                      </span>
                    </div>
                  </div>

                  <div className="col-12 col-md-6">
                    <div className="p-1 border rounded bg-light">
                      <span className="text-muted d-block small mb-50">
                        عنوان دوم
                      </span>
                      <span className="fw-semibold text-dark">
                        {NewsDetail.googleDescribe || "نامشخص"}
                      </span>
                    </div>
                  </div>

                  <div className="col-12 col-md-6">
                    <div className="p-1 border rounded bg-light">
                      <span className="text-muted d-block small mb-50">
                        نویسنده خبر
                      </span>
                      <span className="fw-semibold text-dark">
                        {NewsDetail.addUserFullName || "نامشخص"}
                      </span>
                    </div>
                  </div>

                  <div className="col-12 col-md-6">
                    <div className="p-1 border rounded bg-light">
                      <span className="text-muted d-block small mb-50">
                        تاریخ انتشار
                      </span>
                      <span className="fw-semibold text-dark">
                        {NewsDetail.insertDate || "نامشخص"}
                      </span>
                    </div>
                  </div>

                  <div className="col-12 col-md-6">
                    <div className="p-1 border rounded bg-light">
                      <span className="text-muted d-block small mb-50">
                        تاریخ آپدیت
                      </span>
                      <span className="fw-semibold text-dark">
                        {NewsDetail.updateDate || "نامشخص"}
                      </span>
                    </div>
                  </div>

                  <div className="col-12">
                    <div className="p-1 border rounded bg-light">
                      <span className="text-muted d-block small mb-50">
                        توضیحات کوتاه
                      </span>
                      <span className="fw-semibold text-dark">
                        {NewsDetail.miniDescribe || "نامشخص"}
                      </span>
                    </div>
                  </div>

                  <div className="col-12">
                    <div className="p-1 border rounded bg-light">
                      <span className="text-muted d-block small mb-50">
                        توضیحات کامل
                      </span>
                      <span className="fw-semibold text-dark">
                        {NewsDetail.describe || "نامشخص"}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-3 text-muted">
                  در حال دریافت اطلاعات...
                </div>
              )}
            </ModalBody>

            <ModalFooter className="d-flex justify-content-between">
              <Button
                color="secondary"
                outline
                onClick={() => setIsOpenDetail(false)}
              >
                بستن
              </Button>

              <Button
                color="primary"
                onClick={() => {
                  setIsOpenDetail(false);
                  navigate(`/news/edit/${NewsDetail?.id}`);
                }}
                disabled={!NewsDetail?.id}
              >
                ویرایش خبر
              </Button>
            </ModalFooter>
          </Modal>
        </CardBody>
      </Card>
    </>
  );
};

export default News;
