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
import { getTerm } from "../../services/Term.services/TermServices";
import { Eye, Edit, Search } from "react-feather";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Term = () => {
  const navigate = useNavigate();
  const [Term, setTerm] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");

  const [isOpenDetail, setIsOpenDetail] = useState(false);
  const [selectedTerm, setselectedTerm] = useState(null);

  const fetchTerm = async () => {
    setIsLoading(true);
    setHasError(false);
    try {
      const data = await getTerm();
      setTerm(Array.isArray(data) ? data : []);
    } catch (error) {
      setHasError(true);
      toast.error("خطا در دریافت لیست ترم");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTerm();
  }, []);

  const filteredTerm = Term.filter((item) => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return true;

    const termName = (item.termName || "").toLowerCase();
    return termName.includes(query);
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const handleOpenDetail = (termItem) => {
    setselectedTerm(termItem);
    setIsOpenDetail(true);
  };

  const columns = [
    {
      name: "شناسه",
      selector: (row) => row.id,
      sortable: true,
      width: "220px",
    },
    {
      name: "نام ترم",
      selector: (row) => row.termName || "بدون نام",
      sortable: true,
      minWidth: "200px",
    },
    {
      name: "تاریخ شروع ",
      selector: (row) => row.startDate || "ثبت نشده",
      sortable: true,
      minWidth: "200px",
    },
    {
      name: "تاریخ پایان",
      selector: (row) => row.endDate ?? "ثبت نشده",
      sortable: true,
      width: "220px",
    },
    {
      name: "وضعیت",
      sortable: true,
      width: "140px",
      cell: (row) =>
        row.expire ? (
          <Badge color="light-danger" pill>
            منقضی شده
          </Badge>
        ) : (
          <Badge color="light-success" pill>
            فعال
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
            onClick={() => navigate(`/Term/edit/${row.id}`)}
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
      <div className="d-flex justify-content-between align-items-center mb-2">
        <div>
          <h4 className="mb-0 fw-bolder">Term</h4>
          <small className="text-muted"> Term Management </small>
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
              placeholder="جستجو ترم..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <button
          className="btn btn-primary text-nowrap"
          onClick={() => navigate("/Term/add")}
        >
          {" "}
          + Add Term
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
            data={filteredTerm}
            customStyles={customStyles}
            progressPending={isLoading}
            progressComponent={
              <div
                className="d-flex justify-content-center align-items-center"
                style={{ minHeight: "300px" }}
              >
                <Spinner color="primary" />
                <span className="ms-1">در حال بارگذاری ترم...</span>
              </div>
            }
            noDataComponent={
              hasError ? (
                <div className="p-3 text-center">
                  <div className="mb-2">دریافت ترم با خطا مواجه شد.</div>

                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary"
                    onClick={fetchTerm}
                  >
                    تلاش مجدد
                  </button>
                </div>
              ) : (
                <div className="p-3">ترم یافت نشد</div>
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
              جزئیات ترم: {selectedTerm?.termName || "بدون نام"}
            </ModalHeader>

            <ModalBody className="p-3">
              {selectedTerm && (
                <div className="row g-2">
                  <div className="col-md-6">
                    <div className="d-flex align-items-center justify-content-between p-2 rounded bg-light border">
                      <span className="text-muted small">شناسه ترم:</span>
                      <span className="fw-bolder text-dark">
                        {selectedTerm.id}
                      </span>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="d-flex align-items-center justify-content-between p-2 rounded bg-light border">
                      <span className="text-muted small">نام ترم:</span>
                      <span className="fw-bolder text-dark">
                        {selectedTerm.termName || "ثبت نشده"}
                      </span>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="d-flex align-items-center justify-content-between p-2 rounded bg-light border">
                      <span className="text-muted small">تاریخ شروع:</span>
                      <span className="fw-bolder text-dark" dir="ltr">
                        {selectedTerm.startDate
                          ? new Date(selectedTerm.startDate).toLocaleDateString(
                              "fa-IR",
                            )
                          : "ثبت نشده"}
                      </span>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="d-flex align-items-center justify-content-between p-2 rounded bg-light border">
                      <span className="text-muted small">تاریخ پایان:</span>
                      <span className="fw-bolder text-dark" dir="ltr">
                        {selectedTerm.endDate
                          ? new Date(selectedTerm.endDate).toLocaleDateString(
                              "fa-IR",
                            )
                          : "ثبت نشده"}
                      </span>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="d-flex align-items-center justify-content-between p-2 rounded bg-light border">
                      <span className="text-muted small">وضعیت دوره:</span>
                      <Badge
                        color={
                          selectedTerm.expire ? "light-danger" : "light-success"
                        }
                        pill
                        className="px-2 py-1"
                      >
                        {selectedTerm.expire ? "منقضی شده" : "فعال"}
                      </Badge>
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
                  navigate(`/Term/edit/${selectedTerm?.id}`);
                }}
              >
                ویرایش ترم
              </Button>
            </ModalFooter>
          </Modal>
        </CardBody>
      </Card>
    </>
  );
};

export default Term;
