import {
  Card,
  CardBody,
  Spinner,
  Modal,
  ModalHeader,
  ModalBody,
} from "reactstrap";
import DataTable from "react-data-table-component";
import { useState, useEffect } from "react";
import { Search, Eye, Edit } from "react-feather";
import toast from "react-hot-toast";
import { getCourseAssistanceApi } from "../../services/courseAssistanceService/courseAssistanceService";
import { useNavigate } from "react-router-dom";
import { getDashboardReportApi } from "../../services/report.service/reportservice";
import AssistanceStats from "./AssistanceStats";

const CourseAssistanceList = () => {
  const navigate = useNavigate();
  const [ClassRoomDetail, setClassRoomDetail] = useState(null);
  const [searchTerm, setsearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [classList, setClassList] = useState([]);
  const [isOpenDetail, setIsOpenDetail] = useState(false);
  const [dashboardReport, setDashboardReport] = useState(null);

  const fetchAssistants = async () => {
    setIsLoading(true);
    setHasError(false);
    try {
      const data = await getCourseAssistanceApi();

      if (data?.success === false) {
        throw new Error(data.message || "دریافت  لیست دستیار ها انجام نشد");
      }

      setClassList(Array.isArray(data) ? data : []);
    } catch (error) {
      setHasError(true);

      const errorMessage =
        error?.response?.data?.message || "خطا در دریافت  لیست دستیار ها";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    fetchAssistants();
  }, []);
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const filteredList = classList.filter((item) => {
    const search = debouncedSearchTerm.toLowerCase();
    return (
      item.assistanceName?.toLowerCase().includes(search) ||
      item.courseName?.toLowerCase().includes(search)
    );
  });
  useEffect(() => {
    const fetchReport = async () => {
      try {
        const res = await getDashboardReportApi();
        setDashboardReport(res);
      } catch (err) {
        toast.error("خطا در دریافت آمار");
      }
    };

    fetchReport();
  }, []);
  const formatDate = (dateValue) => {
    if (!dateValue) return "ثبت نشده";

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) return "تاریخ نامعتبر";

    return date.toLocaleDateString("fa-IR");
  };

  const handleOpenDetail = (classList) => {
    setClassRoomDetail(classList);
    setIsOpenDetail(true);
  };

  const columns = [
    {
      name: "نام دستیار",
      selector: (row) => row.assistanceName || "---",
      sortable: true,
    },
    {
      name: "نام دوره",
      selector: (row) => row.courseName || "---",
      sortable: true,
    },
    {
      name: "شناسه دستیار  ",
      selector: (row) => row.userId || "---",
      sortable: true,
    },
    {
      name: "تاریخ ثبت ",
      selector: (row) => row.inserDate || "---",
      cell: (row) => formatDate(row.inserDate),
      sortable: true,
    },

    {
      name: "عملیات",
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
          <span
            role="button"
            className="cursor-pointer text-primary mx-1"
            onClick={() => navigate(`/CourseAssistanceList/edit/${row.id}`)}
            title=" ویرایش"
          >
            <Edit size={17} />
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
    noData: {
      style: {
        backgroundColor: "transparent",
        color: "#b4b7bd",
      },
    },
  };
  return (
    <>
      <AssistanceStats reportData={dashboardReport} />

      <div className="d-flex flex-wrap justify-content-between align-items-center gap-1 mb-2">
        <div>
          <h4 className="mb-0 fw-bolder">Course Assistance</h4>
          <small className="text-muted">
            {" "}
            مدیریت اطلاعات و فعالیت‌های مربوط به دستیاران آموزشی.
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
              placeholder="جستجو دستیارها ..."
              value={searchTerm}
              onChange={(e) => setsearchTerm(e.target.value)}
            />
          </div>
        </div>

        <button
          className="btn btn-primary text-nowrap"
          onClick={() => navigate("/CourseAssistanceList/add")}
        >
          {" "}
          + Add Course Assistance
        </button>
      </div>

      <Card>
        <CardBody>
          <DataTable
            columns={columns}
            className="react-dataTable"
            responsive
            data={filteredList}
            noHeader
            pagination
            sortServer
            customStyles={customStyles}
            progressPending={isLoading}
            progressComponent={
              <div
                className="d-flex justify-content-center align-items-center"
                style={{ minHeight: "300px" }}
              >
                <Spinner color="primary" />
                <span className="ms-1">در حال بارگذاری لیست دستیار ها...</span>
              </div>
            }
            noDataComponent={
              hasError ? (
                <div className="p-3 text-center">
                  <div className="mb-2">
                    دریافت لیست دستیارها با خطا مواجه شد.
                  </div>

                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary"
                    onClick={fetchAssistants}
                  >
                    تلاش مجدد
                  </button>
                </div>
              ) : (
                <div className="p-3">دستیاری یافت نشد</div>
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
              جزئیات دستیار
            </ModalHeader>

            <ModalBody>
              {ClassRoomDetail ? (
                <div className="row gy-2">
                  <div className="col-md-6">
                    <span className="fw-bold">نام دستیار: </span>
                    <span>{ClassRoomDetail.assistanceName || "ثبت نشده"}</span>
                  </div>

                  <div className="col-md-6">
                    <span className="fw-bold">نام دوره: </span>
                    <span>{ClassRoomDetail.courseName || "ثبت نشده"}</span>
                  </div>

                  <div className="col-md-6">
                    <span className="fw-bold">تاریخ ثبت نام : </span>
                    <span>{ClassRoomDetail.inserDate || "ثبت نشده"}</span>
                  </div>

                  <div className="col-md-6">
                    <span className="fw-bold"> شناسه دستیار: </span>
                    <span>{ClassRoomDetail.userId || "ثبت نشده"}</span>
                  </div>
                </div>
              ) : (
                <div className="text-center p-3">اطلاعاتی یافت نشد</div>
              )}
            </ModalBody>
          </Modal>
        </CardBody>
      </Card>
    </>
  );
};
export default CourseAssistanceList;
