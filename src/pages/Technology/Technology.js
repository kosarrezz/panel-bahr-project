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
import { getTechnologies } from "../../services/Technology/TechnologyServices";
import { Eye, Edit, Search } from "react-feather";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Technology = () => {
  const navigate = useNavigate();
  const [technology, setTechnology] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [searchTechnology, setSearchTechnology] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");

  const [isOpenDetail, setIsOpenDetail] = useState(false);
  const [selectedTech, setselectedTech] = useState(null);

  const fetchTechnology = async () => {
    setIsLoading(true);
    setHasError(false);
    try {
      const data = await getTechnologies();
      setTechnology(Array.isArray(data) ? data : []);
    } catch (error) {
      setHasError(true);
      toast.error("خطا در دریافت لیست تکنولوژی");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTechnology();
  }, []);

  const filteredTechnology = technology.filter((item) => {
    const query = debouncedSearchTerm.trim().toLowerCase();
    if (!query) return true;

    const techName = (item.techName || "").toLowerCase();
    return techName.includes(query);
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTechnology);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTechnology]);

  const handleOpenDetail = (technologyItem) => {
    setselectedTech(technologyItem);
    setIsOpenDetail(true);
  };

  const columns = [
    {
      name: "نام تکنولوؤی",
      selector: (row) => row.techName || "بدون نام",
      sortable: true,
      minWidth: "200px",
    },
    {
      name: " توضیحات تکنولوژی ",
      selector: (row) => row.describe || "ثبت نشده",
      sortable: true,
      minWidth: "20px",
      wrap: true,
    },

    {
      name: "آیکون ",
      minWidth: "120px",
      cell: (row) =>
        row.iconAddress ? (
          <img
            src={row.iconAddress}
            alt={row.techName}
            style={{ width: "28px", height: "28px", objectFit: "contain" }}
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />
        ) : (
          <span className="text-muted small">ندارد</span>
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
            onClick={() => navigate(`/Technology/edit/${row.id}`)}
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
          <h4 className="mb-0 fw-bolder">Technology</h4>
          <small className="text-muted">
            {" "}
            مدیریت فناوری‌ها و مهارت‌های مرتبط با دوره‌های آموزشی.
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
              placeholder="جستجو تکنولوژی..."
              value={searchTechnology}
              onChange={(e) => setSearchTechnology(e.target.value)}
            />
          </div>
        </div>

        <button
          className="btn btn-primary text-nowrap"
          onClick={() => navigate("/Technology/add")}
        >
          {" "}
          + Add Technology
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
            data={filteredTechnology}
            customStyles={customStyles}
            progressPending={isLoading}
            progressComponent={
              <div
                className="d-flex justify-content-center align-items-center"
                style={{ minHeight: "300px" }}
              >
                <Spinner color="primary" />
                <span className="ms-1">در حال بارگذاری تکنولوژی...</span>
              </div>
            }
            noDataComponent={
              hasError ? (
                <div className="p-3 text-center">
                  <div className="mb-2">دریافت تکنولوژی با خطا مواجه شد.</div>

                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary"
                    onClick={fetchTechnology}
                  >
                    تلاش مجدد
                  </button>
                </div>
              ) : (
                <div className="p-3">تکنولوژی یافت نشد</div>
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
              جزئیات تکنولوژی: {selectedTech?.techName || "بدون نام"}
            </ModalHeader>

            <ModalBody className="p-3">
              {selectedTech && (
                <div className="row g-2">
                  <div className="col-md-6">
                    <div className="d-flex align-items-center justify-content-between p-2 rounded bg-light border">
                      <span className="text-muted small">شناسه تکنولوژِی:</span>
                      <span className="fw-bolder text-dark">
                        {selectedTech.id}
                      </span>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="d-flex align-items-center justify-content-between p-2 rounded bg-light border">
                      <span className="text-muted small">نام تکنولوژِی:</span>
                      <span className="fw-bolder text-dark">
                        {selectedTech.techName || "ثبت نشده"}
                      </span>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex align-items-center justify-content-between p-2 rounded bg-light border">
                      <span className="text-muted small">توضیحات :</span>
                      <span className="fw-bolder text-dark">
                        {selectedTech.describe || "ثبت نشده"}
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
                  navigate(`/Technology/edit/${selectedTech?.id}`);
                }}
              >
                ویرایش تکنولوژی
              </Button>
            </ModalFooter>
          </Modal>
        </CardBody>
      </Card>
    </>
  );
};

export default Technology;
