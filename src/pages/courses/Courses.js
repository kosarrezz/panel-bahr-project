import {
  Card,
  CardBody,
  Badge,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Spinner,
  Button,
} from "reactstrap";
import DataTable from "react-data-table-component";
import { useState, useEffect } from "react";
import {
  getCourseListApi,
  activeAndDeactiveCourseApi,
  getCourseDetailsApi,
} from "../../services/courses/course.service";
import { getDashboardReportApi } from "../../services/report.service/reportservice";

import { Eye, Edit, XCircle, Search, CheckCircle } from "react-feather";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import CourseStats from "./CourseStats";

const renderDescription = (describeString) => {
  if (!describeString) return "توضیحاتی ثبت نشده";
  try {
    const parsed =
      typeof describeString === "string"
        ? JSON.parse(describeString)
        : describeString;

    if (parsed && parsed.blocks && Array.isArray(parsed.blocks)) {
      return parsed.blocks.map((blocks) => blocks.data?.text).join("");
    }
    return describeString;
  } catch (e) {
    return describeString;
  }
};

const Courses = () => {
  const navigate = useNavigate();

  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);

  const [searchTerm, setsearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [courses, setCourses] = useState([]);
  const [isOpenDetail, setIsOpenDetail] = useState(false);
  const [courseDetail, setCourseDetail] = useState(null);

  const [dashboardReport, setDashboardReport] = useState(null);

  const fetchCourses = async () => {
    setIsLoading(true);
    setHasError(false);
    try {
      const data = await getCourseListApi({
        PageNumber: currentPage,
        RowsOfPage: rowsPerPage,
        SortingCol: "title",
        Query: debouncedSearchTerm,
      });

      if (data?.success === false) {
        throw new Error(data.message || "دریافت دوره ها انجام نشد");
      }

      setCourses(data.courseDtos);
      setTotalRows(data.totalCount);
    } catch (error) {
      setHasError(true);

      const errorMessage =
        error?.response?.data?.message || "خطا در دریافت دوره ها";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    fetchCourses();
  }, [currentPage, rowsPerPage, debouncedSearchTerm]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);
  const handleToggleCourseStatus = async (newStatus, courseId) => {
    try {
      const res = await activeAndDeactiveCourseApi(newStatus, courseId);
      if (res.success) {
        toast.success(
          res.message || (newStatus ? "دوره فعال شد" : "دوره غیرفعال شد"),
        );
        await fetchCourses();
      } else {
        toast.error(res.message || "خطا در غیرفعال کردن دوره");
      }
    } catch (error) {
      const serverMessage = error?.response?.data?.message;
      toast.error(serverMessage || "خطا در برقراری ارتباط با سرور");
    }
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
  const handleOpenDetail = async (courseId) => {
    try {
      const res = await getCourseDetailsApi(courseId);
      if (res) {
        setCourseDetail(res);
        setIsOpenDetail(true);
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "دریافت جزئیات دوره با خطا مواجه شد",
      );
    }
  };

  const columns = [
    {
      name: "دوره",
      minWidth: "300px",

      cell: (row) => (
        <div className=" d-flex align-items-center py-1 ">
          <img
            src={row.tumbImageAddress || "https://via.placeholder.com/50"}
            alt={row.title}
            className="rounded me-2"
            width="40"
            height="40"
            onError={(e) => {
              e.target.src = "https://via.placeholder.com/50";
            }}
          />
          <div className="d-flex flex-column">
            <span className="fw-bolder">{row.title}</span>
            <small className="text-muted">{row.fullName || "بدون مدرس"}</small>
          </div>
        </div>
      ),
    },
    {
      name: "ظرفیت",
      selector: (row) => `${row.capacity || 0}نفر`,
      sortable: true,
    },
    {
      name: "قیمت",
      selector: (row) => `${row.cost?.toLocaleString("fa-IR")} تومان`,
    },
    {
      name: "وضعیت",
      cell: (row) => (
        <Badge color={row.isActive ? "light-success" : "light-danger"} pill>
          {row.isActive ? "فعال" : "غیر فعال"}
        </Badge>
      ),
    },
    {
      name: "عملیات",
      minWidth: "130px",
      cell: (row) => (
        <div className="column-action d-flex align-items-center gap-1">
          <span
            role="button"
            className="cursor-pointer text-secondary"
            onClick={() => {
              navigate(`/courses/detail/${row.courseId}`);
            }}
            title="مشاهده جزئیات"
          >
            <Eye size={17} />
          </span>
          <span
            role="button"
            className="cursor-pointer text-primary mx-1"
            onClick={() => navigate(`/courses/edit/${row.courseId}`)}
            title=" ویرایش"
          >
            <Edit size={17} />
          </span>
          {row.isActive ? (
            <span
              role="button"
              className="cursor-pointer text-danger"
              onClick={() => handleToggleCourseStatus(false, row.courseId)}
              title="غیرفعال کردن دوره"
            >
              <XCircle size={17} />
            </span>
          ) : (
            <span
              role="button"
              className="cursor-pointer text-success"
              onClick={() => handleToggleCourseStatus(true, row.courseId)}
              title="فعال کردن دوره"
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
      <CourseStats reportData={dashboardReport} totalCourses={totalRows} />

      <div className="d-flex flex-wrap justify-content-between align-items-center gap-1 mb-2">
        <div>
          <h4 className="mb-0 fw-bolder">Courses</h4>
          <small className="text-muted">
            {" "}
            مشاهده و مدیریت دوره‌های آموزشی و اطلاعات مربوط به آن‌ها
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
              placeholder="جستجو دوره..."
              value={searchTerm}
              onChange={(e) => setsearchTerm(e.target.value)}
            />
          </div>
        </div>

        <button
          className="btn btn-primary text-nowrap"
          onClick={() => navigate("/courses/add")}
        >
          {" "}
          + Add Course
        </button>
      </div>

      <Card>
        <CardBody>
          <DataTable
            columns={columns}
            className="react-dataTable"
            responsive
            noHeader
            pagination
            data={courses}
            sortServer
            paginationServer
            paginationTotalRows={totalRows}
            paginationPerPage={rowsPerPage}
            onChangePage={(page) => setCurrentPage(page)}
            onChangeRowsPerPage={(newPerPage, page) => {
              setRowsPerPage(newPerPage);
              setCurrentPage(page);
            }}
            customStyles={customStyles}
            progressPending={isLoading}
            progressComponent={
              <div
                className="d-flex justify-content-center align-items-center"
                style={{ minHeight: "300px" }}
              >
                <Spinner color="primary" />
                <span className="ms-1">در حال بارگذاری دوره‌ها...</span>
              </div>
            }
            noDataComponent={
              hasError ? (
                <div className="p-3 text-center">
                  <div className="mb-2">دریافت دوره‌ها با خطا مواجه شد.</div>

                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary"
                    onClick={fetchCourses}
                  >
                    تلاش مجدد
                  </button>
                </div>
              ) : (
                <div className="p-3">دوره‌ای یافت نشد</div>
              )
            }
          />
        </CardBody>
      </Card>
    </>
  );
};
export default Courses;
