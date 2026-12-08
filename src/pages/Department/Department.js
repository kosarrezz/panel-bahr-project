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
import { getDepartments } from "../../services/Department.Service/DepartmentService";
import { Eye, Edit, Search } from "react-feather";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Department = () => {
  const navigate = useNavigate();
  const [departments, setDepartments] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");

  const [isOpenDetail, setIsOpenDetail] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState(null);

  const fetchDepartments = async () => {
    setIsLoading(true);
    setHasError(false);
    try {
      const data = await getDepartments();
      setDepartments(Array.isArray(data) ? data : []);
    } catch (error) {
      setHasError(true);
      toast.error("خطا در دریافت لیست دپارتمان‌ها");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const filteredDepartments = departments.filter((item) => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return true;

    const depName = (item.name || "").toLowerCase();
    const buildingName = (item.building?.buildingName || "").toLowerCase();

    return depName.includes(query) || buildingName.includes(query);
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const handleOpenDetail = (department) => {
    setSelectedDepartment(department);
    setIsOpenDetail(true);
  };

  const columns = [
    {
      name: "شناسه",
      selector: (row) => row.id,
      sortable: true,
      width: "90px",
    },
    {
      name: "نام دپارتمان",
      selector: (row) => row.name || "بدون نام",
      sortable: true,
      minWidth: "200px",
    },
    {
      name: "نام ساختمان",
      selector: (row) => row.building?.buildingName || "ثبت نشده",
      sortable: true,
      minWidth: "200px",
    },
    {
      name: "طبقه",
      selector: (row) => row.building?.floor ?? "—",
      sortable: true,
      width: "110px",
    },
    {
      name: "وضعیت ساختمان",
      sortable: true,
      width: "140px",
      cell: (row) =>
        row.building?.active ? (
          <Badge color="light-success" pill>
            فعال
          </Badge>
        ) : (
          <Badge color="light-danger" pill>
            غیرفعال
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
            onClick={() => handleOpenDetail(row)}
            title="مشاهده جزئیات"
          >
            <Eye size={17} />
          </span>
          <span
            role="button"
            className="cursor-pointer text-primary mx-1"
            onClick={() => navigate(`/Department/edit/${row.id}`)}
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
          <h4 className="mb-0 fw-bolder">Departments</h4>
          <small className="text-muted">
            {" "}
            تعریف و مدیریت دپارتمان‌ها و دسته‌بندی‌های آموزشی.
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
              placeholder="جستجو دپارتمان..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <button
          className="btn btn-primary text-nowrap"
          onClick={() => navigate("/Department/add")}
        >
          {" "}
          + Add Departments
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
            data={filteredDepartments}
            paginationPerPage={45}
            paginationRowsPerPageOptions={[10, 20, 30, 50]}
            customStyles={customStyles}
            progressPending={isLoading}
            progressComponent={
              <div
                className="d-flex justify-content-center align-items-center"
                style={{ minHeight: "300px" }}
              >
                <Spinner color="primary" />
                <span className="ms-1">در حال بارگذاری دپارتمان...</span>
              </div>
            }
            noDataComponent={
              hasError ? (
                <div className="p-3 text-center">
                  <div className="mb-2">دریافت دپارتمان با خطا مواجه شد.</div>

                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary"
                    onClick={fetchDepartments}
                  >
                    تلاش مجدد
                  </button>
                </div>
              ) : (
                <div className="p-3">دپارتمان یافت نشد</div>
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
              جزئیات دپارتمان:{" "}
              {selectedDepartment?.depName ||
                selectedDepartment?.name ||
                "بدون نام"}
            </ModalHeader>

            <ModalBody className="p-3">
              {selectedDepartment && (
                <div className="row g-2">
                  <div className="col-md-6">
                    <div className="d-flex align-items-center justify-content-between p-2 rounded bg-light border">
                      <span className="text-muted small">شناسه دپارتمان:</span>
                      <span className="fw-bolder text-dark">
                        {selectedDepartment.id}
                      </span>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="d-flex align-items-center justify-content-between p-2 rounded bg-light border">
                      <span className="text-muted small">نام دپارتمان:</span>
                      <span className="fw-bolder text-dark">
                        {selectedDepartment.depName ||
                          selectedDepartment.name ||
                          "ثبت نشده"}
                      </span>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="d-flex align-items-center justify-content-between p-2 rounded bg-light border">
                      <span className="text-muted small">نام ساختمان:</span>
                      <span className="fw-bolder text-dark">
                        {selectedDepartment.buildingName ||
                          selectedDepartment.building?.buildingName ||
                          "ثبت نشده"}
                      </span>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="d-flex align-items-center justify-content-between p-2 rounded bg-light border">
                      <span className="text-muted small">طبقه:</span>
                      <span className="fw-bolder text-dark">
                        {selectedDepartment.building?.floor ?? "ثبت نشده"}
                      </span>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="d-flex align-items-center justify-content-between p-2 rounded bg-light border">
                      <span className="text-muted small">وضعیت ساختمان:</span>
                      <Badge
                        color={
                          selectedDepartment.building?.active
                            ? "light-success"
                            : "light-danger"
                        }
                        pill
                        className="px-2 py-1"
                      >
                        {selectedDepartment.building?.active
                          ? "فعال"
                          : "غیرفعال"}
                      </Badge>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="d-flex align-items-center justify-content-between p-2 rounded bg-light border">
                      <span className="text-muted small">شناسه مدیر :</span>
                      <span className="fw-bolder text-dark">
                        {selectedDepartment.managerId ?? "تعیین نشده"}
                      </span>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="d-flex align-items-center justify-content-between p-2 rounded bg-light border">
                      <span className="text-muted small">
                        مختصات جغرافیایی:
                      </span>
                      <span className="fw-bolder text-dark small" dir="ltr">
                        {selectedDepartment.building?.latitude &&
                        selectedDepartment.building?.longitude
                          ? `${selectedDepartment.building.latitude}, ${selectedDepartment.building.longitude}`
                          : "ثبت نشده"}
                      </span>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="d-flex align-items-center justify-content-between p-2 rounded bg-light border">
                      <span className="text-muted small">شناسه ساختمان:</span>
                      <span className="fw-bolder text-dark small" dir="ltr">
                        {selectedDepartment.buildingId || "ثبت نشده"}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </ModalBody>

            <ModalFooter className="d-flex justify-content-between">
              <Button
                color="primary"
                size="sm"
                onClick={() => {
                  setIsOpenDetail(false);
                  navigate(`/departments/edit/${selectedDepartment?.id}`);
                }}
              >
                ویرایش دپارتمان
              </Button>
            </ModalFooter>
          </Modal>
        </CardBody>
      </Card>
    </>
  );
};

export default Department;
