import {
  Card,
  CardBody,
  Spinner,
  Modal,
  ModalHeader,
  ModalBody,
} from "reactstrap";
import DataTable from "react-data-table-component";
import { useEffect, useState } from "react";
import { Search, Eye, Edit } from "react-feather";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { getCourseGroupsApi } from "../../services/CourseGroups/CourseGroupsServices";

const CourseGroups = () => {
  const navigate = useNavigate();

  const [courseGroups, setCourseGroups] = useState([]);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const fetchCourseGroups = async () => {
    setIsLoading(true);
    setHasError(false);

    try {
      const data = await getCourseGroupsApi({
        PageNumber: 1,
        RowsOfPage: 50,
        SortingCol: "DESC",
        SortType: "Expire",
        Query: debouncedSearchTerm,
      });

      if (data?.success === false) {
        throw new Error(data.message || "دریافت گروه‌ها انجام نشد");
      }

      setCourseGroups(
        Array.isArray(data?.courseGroupDtos) ? data.courseGroupDtos : [],
      );
    } catch (error) {
      setHasError(true);
      toast.error(
        error?.response?.data?.message || "خطا در دریافت گروه‌های دوره",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCourseGroups();
  }, [debouncedSearchTerm]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const filteredCourseGroups = courseGroups.filter((group) =>
    group.groupName?.toLowerCase().includes(debouncedSearchTerm.toLowerCase()),
  );

  const openGroupDetail = (group) => {
    setSelectedGroup(group);
    setIsDetailOpen(true);
  };

  const columns = [
    {
      name: "نام گروه",
      selector: (row) => row.groupName || "---",
      sortable: true,
    },
    {
      name: "نام دوره",
      selector: (row) => row.courseName || "---",
      sortable: true,
    },
    {
      name: "مدرس",
      selector: (row) => row.teacherName || "---",
      sortable: true,
    },
    {
      name: "ظرفیت گروه",
      selector: (row) => row.groupCapacity ?? 0,
      sortable: true,
    },
    {
      name: "عملیات",
      cell: (row) => (
        <div className="column-action d-flex align-items-center gap-1">
          <span
            role="button"
            className="cursor-pointer text-secondary"
            onClick={() => openGroupDetail(row)}
            title="مشاهده جزئیات"
          >
            <Eye size={17} />
          </span>

          <span
            role="button"
            className="cursor-pointer text-primary mx-1"
            onClick={() => navigate(`/CourseGroups/edit/${row.id}`)}
            title="ویرایش"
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
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-1 mb-2">
        <div>
          <h4 className="mb-0 fw-bolder"> course Group</h4>
          <small className="text-muted">
            ایجاد و مدیریت گروه‌های مختلف در سامانه.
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
              placeholder="جستجوی گروه..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <button
            className="btn btn-primary text-nowrap"
            onClick={() => navigate("/courseGroups/add")}
          >
            افزودن گروه
          </button>
        </div>
      </div>

      <Card>
        <CardBody>
          <DataTable
            columns={columns}
            className="react-dataTable"
            responsive
            data={filteredCourseGroups}
            noHeader
            pagination
            customStyles={customStyles}
            progressPending={isLoading}
            progressComponent={
              <div
                className="d-flex justify-content-center align-items-center"
                style={{ minHeight: "300px" }}
              >
                <Spinner color="primary" />
                <span className="ms-1">در حال بارگذاری گروه‌ها...</span>
              </div>
            }
            noDataComponent={
              hasError ? (
                <div className="p-3 text-center">
                  <div className="mb-2">دریافت گروه‌ها با خطا مواجه شد.</div>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary"
                    onClick={fetchCourseGroups}
                  >
                    تلاش مجدد
                  </button>
                </div>
              ) : (
                <div className="p-3">گروهی یافت نشد</div>
              )
            }
          />

          <Modal
            isOpen={isDetailOpen}
            toggle={() => setIsDetailOpen(!isDetailOpen)}
            className="modal-dialog-centered modal-lg"
          >
            <ModalHeader
              toggle={() => setIsDetailOpen(!isDetailOpen)}
              className="bg-primary text-white"
            >
              جزئیات گروه دوره
            </ModalHeader>

            <ModalBody>
              {selectedGroup ? (
                <div className="row gy-2">
                  <div className="col-md-6">
                    <span className="fw-bold">نام گروه: </span>
                    <span>{selectedGroup.groupName || "ثبت نشده"}</span>
                  </div>

                  <div className="col-md-6">
                    <span className="fw-bold">نام دوره: </span>
                    <span>{selectedGroup.courseName || "ثبت نشده"}</span>
                  </div>

                  <div className="col-md-6">
                    <span className="fw-bold">مدرس: </span>
                    <span>{selectedGroup.teacherName || "ثبت نشده"}</span>
                  </div>

                  <div className="col-md-6">
                    <span className="fw-bold">ظرفیت گروه: </span>
                    <span>{selectedGroup.groupCapacity ?? 0}</span>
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

export default CourseGroups;
