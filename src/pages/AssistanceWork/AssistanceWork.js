import {
  Card,
  CardBody,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Spinner,
  Button,
} from "reactstrap";
import DataTable from "react-data-table-component";
import { useState, useEffect } from "react";
import { Eye, Edit, Search } from "react-feather";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { getAssistanceWorkListApi } from "../../services/AssistanceWork/AssistanceWork";

const AssistanceWork = () => {
  const navigate = useNavigate();
  const [works, setWorks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const [isOpenDetail, setIsOpenDetail] = useState(false);
  const [selectedWork, setSelectedWork] = useState(null);

  const fetchAssistanceWorks = async () => {
    setIsLoading(true);
    setHasError(false);
    try {
      const response = await getAssistanceWorkListApi();
      const data = response?.data || response;
      setWorks(Array.isArray(data) ? data : []);
    } catch (error) {
      setHasError(true);
      toast.error("خطا در دریافت لیست وظایف دستیاران");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAssistanceWorks();
  }, []);

  const filteredWorks = works.filter((item) => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return true;

    const title = (item.worktitle || "").toLowerCase();
    const describe = (item.workDescribe || "").toLowerCase();
    const fName = (item.assistance?.user?.fName || "").toLowerCase();
    const lName = (item.assistance?.user?.lName || "").toLowerCase();
    const fullName = `${fName} ${lName}`.trim();

    return (
      title.includes(query) ||
      describe.includes(query) ||
      fullName.includes(query)
    );
  });

  const handleOpenDetail = (work) => {
    setSelectedWork(work);
    setIsOpenDetail(true);
  };

  const columns = [
    {
      name: "عنوان تسک",
      selector: (row) => row.worktitle || "—",
      sortable: true,
      minWidth: "220px",
    },
    {
      name: "نام دستیار",
      selector: (row) => {
        const first = row.assistance?.user?.fName || "";
        const last = row.assistance?.user?.lName || "";
        const full = `${first} ${last}`.trim();
        return full || "ثبت نشده";
      },
      sortable: true,
      minWidth: "180px",
    },
    {
      name: "تاریخ انجام",
      selector: (row) =>
        row.workDate ? new Date(row.workDate).toLocaleDateString("fa-IR") : "—",
      sortable: true,
      width: "140px",
    },
    {
      name: "توضیحات",
      selector: (row) => row.workDescribe || "—",
      sortable: false,
      minWidth: "260px",
      cell: (row) => (
        <span
          className="text-truncate"
          style={{ maxWidth: "240px" }}
          title={row.workDescribe || ""}
        >
          {row.workDescribe || "—"}
        </span>
      ),
    },
    {
      name: "عملیات",
      width: "120px",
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
            onClick={() => navigate(`/AssistanceWork/edit/${row.id}`)}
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
          <h4 className="mb-0 fw-bolder">Assistance Works</h4>
          <small className="text-muted">
            ثبت و پیگیری تسک‌های محول‌شده به دستیاران.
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
              placeholder="جستجو تسک یا دستیار..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <button
          className="btn btn-primary text-nowrap"
          onClick={() => navigate("/AssistanceWork/add")}
        >
          اضافه کردن تسک+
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
            data={filteredWorks}
            paginationPerPage={10}
            paginationRowsPerPageOptions={[10, 20, 30, 50]}
            customStyles={customStyles}
            progressPending={isLoading}
            progressComponent={
              <div
                className="d-flex justify-content-center align-items-center"
                style={{ minHeight: "300px" }}
              >
                <Spinner color="primary" />
                <span className="ms-1">در حال دریافت وظایف...</span>
              </div>
            }
            noDataComponent={
              hasError ? (
                <div className="p-3 text-center">
                  <div className="mb-2">دریافت اطلاعات با خطا مواجه شد.</div>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary"
                    onClick={fetchAssistanceWorks}
                  >
                    تلاش مجدد
                  </button>
                </div>
              ) : (
                <div className="p-3">تسک‌ی یافت نشد</div>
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
              جزئیات تسک: {selectedWork?.worktitle || "بدون عنوان"}
            </ModalHeader>

            <ModalBody className="p-3">
              {selectedWork && (
                <div className="row g-2">
                  <div className="col-md-6">
                    <div className="d-flex align-items-center justify-content-between p-2 rounded bg-light border">
                      <span className="text-muted small">شناسه تسک:</span>
                      <span className="fw-bolder text-dark small" dir="ltr">
                        {selectedWork.id}
                      </span>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="d-flex align-items-center justify-content-between p-2 rounded bg-light border">
                      <span className="text-muted small">نام دستیار:</span>
                      <span className="fw-bolder text-dark">
                        {`${selectedWork.assistance?.user?.fName || ""} ${
                          selectedWork.assistance?.user?.lName || ""
                        }`.trim() || "ثبت نشده"}
                      </span>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="d-flex align-items-center justify-content-between p-2 rounded bg-light border">
                      <span className="text-muted small">عنوان تسک:</span>
                      <span className="fw-bolder text-dark">
                        {selectedWork.worktitle || "ثبت نشده"}
                      </span>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="d-flex align-items-center justify-content-between p-2 rounded bg-light border">
                      <span className="text-muted small">تاریخ:</span>
                      <span className="fw-bolder text-dark" dir="ltr">
                        {selectedWork.workDate
                          ? new Date(selectedWork.workDate).toLocaleDateString(
                              "fa-IR",
                            )
                          : "ثبت نشده"}
                      </span>
                    </div>
                  </div>

                  <div className="col-md-12">
                    <div className="p-2 rounded bg-light border">
                      <div className="text-muted small mb-1">توضیحات تسک:</div>
                      <div className="fw-normal text-dark">
                        {selectedWork.workDescribe || "توضیحاتی ثبت نشده است."}
                      </div>
                    </div>
                  </div>

                  <div className="col-md-12">
                    <div className="d-flex align-items-center justify-content-between p-2 rounded bg-light border">
                      <span className="text-muted small">شناسه دستیار:</span>
                      <span className="fw-bolder text-dark small" dir="ltr">
                        {selectedWork.assistanceId || "ثبت نشده"}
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
                  navigate(`/AssistanceWork/edit/${selectedWork?.id}`);
                }}
              >
                ویرایش تسک
              </Button>
            </ModalFooter>
          </Modal>
        </CardBody>
      </Card>
    </>
  );
};

export default AssistanceWork;
