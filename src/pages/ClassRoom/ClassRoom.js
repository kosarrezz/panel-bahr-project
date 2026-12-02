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
import { Search, Eye, Edit } from "react-feather";
import toast from "react-hot-toast";
import { getClassRoomList } from "../../services/classRoomService/classRoomService";
import { useNavigate } from "react-router-dom";
import ClassRommStats from './ClassRommStats'
/*import { getDashboardReportApi } from "../../services/report.service/reportservice";*/

const ClassRoom = () => {
  const navigate = useNavigate();
  const [ClassRoomDetail, setClassRoomDetail] = useState(null);
  const [searchTerm, setsearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [classList, setClassList] = useState([]);
  const [isOpenDetail, setIsOpenDetail] = useState(false);
  const [dashboardReport, setDashboardReport] = useState(null);



  const fetchClassRoom = async () => {
    setIsLoading(true);
    setHasError(false);
    //ارسالیapi
    try {
      const data = await getClassRoomList({
        PageNumber: 1,
        RowsOfPage: 50,
        Query: debouncedSearchTerm,
      });

      if (data?.success === false) {
        throw new Error(data.message || "دریافت کلاس ها انجام نشد");
      }
   console.log(data);

setClassList(Array.isArray(data) ? data : []);
    } catch (error) {
      setHasError(true);

      const errorMessage =
        error?.response?.data?.message || "خطا در دریافت کلاس ها";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };
  //سرح
  useEffect(() => {
    fetchClassRoom();
  }, [debouncedSearchTerm]);
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

const filteredClassList = classList.filter((item) =>
    item.classRoomName?.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
  );
  //کارت های بالا
  /*useEffect(() => {
    const fetchReport = async () => {
      try {
        const res = await getDashboardReportApi();
        setDashboardReport(res);
      } catch (err) {
      }
    };
      }, []);
    fetchReport();*/

  //جزییات کلاس
  const handleOpenDetail = (classList) => {
    setClassRoomDetail(classList);
    setIsOpenDetail(true);
  };

  //محتوای توی جدولل

  const columns = [
    {
      name: "نام کلاس",
      selector: (row) => row.classRoomName || "---",
      sortable: true,
    },
    {
      name: "ظرفیت",
      selector: (row) => row.capacity || 0,
      sortable: true,
    },
    {
      name: "ساختمان",
      selector: (row) => row.building?.buildingName || "نامشخص",
    },
    {
      name: "وضعیت",
      cell: (row) => (
        <Badge color={row.building?.active ? "light-success" : "light-danger"} pill>
          {row.building?.active ? "فعال" : "غیر فعال"}
        </Badge>
      ),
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
            onClick={() => navigate(`/classRoom/edit/${row.id}`)}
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
         <ClassRommStats classRoomList={classList} />
      <div className="d-flex justify-content-between align-items-center mb-2">
        <div>
          <h4 className="mb-0 fw-bolder">ClassRoom</h4>
          <small className="text-muted"> classRoom Management </small>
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
              placeholder="جستجو کلاس..."
              value={searchTerm}
              onChange={(e) => setsearchTerm(e.target.value)}
            />
          </div>
        </div>

        <button
          className="btn btn-primary text-nowrap"
          onClick={() => navigate("/classRoom/add")}
        >
          {" "}
          + Add ClassRoom
        </button>
      </div>

      <Card>
        <CardBody>
          <DataTable
            columns={columns}
            className="react-dataTable"
            responsive
 data={filteredClassList}              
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
                    onClick={fetchClassRoom}
                  >
                    تلاش مجدد
                  </button>
                </div>
              ) : (
                <div className="p-3">دوره‌ای یافت نشد</div>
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
    جزئیات کلاس
  </ModalHeader>

  <ModalBody>
    {ClassRoomDetail ? (
      <div className="row gy-2">
        <div className="col-md-6">
          <span className="fw-bold">نام کلاس: </span>
          <span>{ClassRoomDetail.classRoomName || "ثبت نشده"}</span>
        </div>

        <div className="col-md-6">
          <span className="fw-bold">ظرفیت: </span>
          <span>{ClassRoomDetail.capacity ?? 0}</span>
        </div>

        <div className="col-md-6">
          <span className="fw-bold">نام ساختمان: </span>
          <span>
            {ClassRoomDetail.building?.buildingName || "ثبت نشده"}
          </span>
        </div>

        <div className="col-md-6">
          <span className="fw-bold">طبقه ساختمان: </span>
          <span>{ClassRoomDetail.building?.floor ?? 0}</span>
        </div>

        <div className="col-md-6">
          <span className="fw-bold">وضعیت ساختمان: </span>
          <Badge
            color={
              ClassRoomDetail.building?.active
                ? "light-success"
                : "light-danger"
            }
            pill
          >
            {ClassRoomDetail.building?.active ? "فعال" : "غیرفعال"}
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
}
export default ClassRoom;