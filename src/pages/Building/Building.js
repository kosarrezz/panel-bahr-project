import {
  Card,
  CardBody,
  Badge,
  Spinner,
  Modal,
  ModalHeader,
  ModalBody,
} from "reactstrap";
import DataTable from "react-data-table-component";
import { useState, useEffect } from "react";
import { getBuildingListApi } from "../../services/buildingService/buildingService";
import { Eye, Edit, XCircle, Search, CheckCircle } from "react-feather";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import BuildingStats from "./BuildingStats";

const Building = () => {
  const navigate = useNavigate();

  const [searchTerm, setsearchTerm] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [Building, setBuilding] = useState([]);
  const [isOpenDetail, setIsOpenDetail] = useState(false);
  const [BuildingDetail, setBuildingDetail] = useState(null);

  const fetchBuilding = async () => {
    setIsLoading(true);
    setHasError(false);
    try {
      const data = await getBuildingListApi();
      console.log("building API response:", data);
      console.log("is array:", Array.isArray(data));

      if (data?.success === false) {
        throw new Error(data.message || "دریافت ساختمان ها انجام نشد");
      }

      setBuilding(Array.isArray(data) ? data : []);
    } catch (error) {
      setHasError(true);

      const errorMessage =
        error?.response?.data?.message || "خطا در دریافت ساختمان ها";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    fetchBuilding();
  }, []);

  const handleOpenDetail = (building) => {
    setBuildingDetail(building);
    setIsOpenDetail(true);
  };

  const columns = [
    {
      name: "نام ساختمان",
      selector: (row) => `${row.buildingName}`,
    },
    {
      name: "طبقه ساختمان",
      selector: (row) => `${row.floor}`,
    },
    {
      name: "عرض ساختمان",
      minWidth: "170px",

      selector: (row) => `${row.latitude}`,
    },
    {
      name: "طول ساختمان",
      minWidth: "170px",

      selector: (row) => `${row.longitude}`,
    },

    {
      name: "وضعیت",
      minWidth: "70px",

      cell: (row) => (
        <Badge color={row.active ? "light-success" : "light-danger"} pill>
          {row.active ? "فعال" : "غیرفعال"}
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
            onClick={() => navigate(`/building/edit/${row.id}`)}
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
  const filteredBuildings = Building.filter((item) =>
    item?.buildingName?.toLowerCase().includes(searchTerm.toLowerCase().trim()),
  );

  return (
    <>
      <BuildingStats buildingList={Building} />
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-1 mb-2">
        <div>
          <h4 className="mb-0 fw-bolder">Building</h4>
          <small className="text-muted">
            {" "}
            ثبت و مدیریت اطلاعات ساختمان‌های تعریف‌شده در سامانه.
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
              placeholder="جستجو ساختمان..."
              value={searchTerm}
              onChange={(e) => setsearchTerm(e.target.value)}
            />
          </div>
        </div>

        <button
          className="btn btn-primary text-nowrap"
          onClick={() => navigate("/building/add")}
        >
          {" "}
          + Add Building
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
            data={filteredBuildings}
            keyField="id"
            customStyles={customStyles}
            progressPending={isLoading}
            progressComponent={
              <div
                className="d-flex justify-content-center align-items-center"
                style={{ minHeight: "300px" }}
              >
                <Spinner color="primary" />
                <span className="ms-1">در حال بارگذاری ساختمان...</span>
              </div>
            }
            noDataComponent={
              hasError ? (
                <div className="p-3 text-center">
                  <div className="mb-2">دریافت ساختمان با خطا مواجه شد.</div>

                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary"
                    onClick={fetchBuilding}
                  >
                    تلاش مجدد
                  </button>
                </div>
              ) : (
                <div className="p-3">ساختمان یافت نشد</div>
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
              جزئیات ساختمان
            </ModalHeader>
            <ModalBody>
              {BuildingDetail ? (
                <div className="row gy-2">
                  <div className="col-md-6">
                    <span className="fw-bold">نام ساختمان: </span>
                    <span>{BuildingDetail.buildingName || "ثبت نشده"}</span>
                  </div>

                  <div className="col-md-6">
                    <span className="fw-bold">تعداد طبقات: </span>
                    <span>{BuildingDetail.floor ?? 0}</span>
                  </div>
                  <div className="col-md-6">
                    <span className="fw-bold">طول ساختمان: </span>
                    <span>{BuildingDetail.longitude || "ثبت نشده"}</span>
                  </div>

                  <div className="col-md-6">
                    <span className="fw-bold">عرض ساختمان: </span>
                    <span>{BuildingDetail.latitude ?? 0}</span>
                  </div>

                  <div className="col-md-6">
                    <span className="fw-bold">وضعیت: </span>
                    <Badge
                      color={
                        BuildingDetail.active ? "light-success" : "light-danger"
                      }
                      pill
                    >
                      {BuildingDetail.active ? "فعال" : "غیرفعال"}
                    </Badge>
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
export default Building;
