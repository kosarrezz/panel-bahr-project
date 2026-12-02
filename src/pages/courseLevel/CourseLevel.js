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
import { Search, Eye } from "react-feather";
import toast from "react-hot-toast";
import { getcourseLevel  } from "../../services/CourseLevelService/CourseLevelService";
import { useNavigate } from "react-router-dom";
import { getDashboardReportApi } from "../../services/report.service/reportservice";

const CourseLevel = () => {
  const navigate = useNavigate();
  const [CourseLevelDetail, setCourseLevelDetail] = useState(null);
  const [searchTerm, setsearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [levelsList , setlevelsList ] = useState([]);
  const [isOpenDetail, setIsOpenDetail] = useState(false);
  const [dashboardReport, setDashboardReport] = useState(null);



const fetchLevels  = async () => {
    setIsLoading(true);
    setHasError(false);
    //ارسالیapi
    try {
  const data = await getcourseLevel();

      if (data?.success === false) {
        throw new Error(data.message || "دریافت  لیست سطح ها انجام نشد");
      }
   console.log(data);

      setlevelsList(Array.isArray(data) ? data : []);
    } catch (error) {
      setHasError(true);

      const errorMessage =
        error?.response?.data?.message || "خطا در دریافت  لیست سطح ها";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };
  //سرح
    useEffect(() => {
     fetchLevels ();
   }, []); 
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

const filteredList = levelsList.filter((item) => {
  const search = debouncedSearchTerm.toLowerCase();
  return (
    item.levelName?.toLowerCase().includes(search)
  );
});
  //کارت های بالا
useEffect(() => {
    const fetchReport = async () => {
      try {
        const res = await getDashboardReportApi();
        setDashboardReport(res);
      } catch (err) {
        console.error(err);
      }
    };

    fetchReport();
  }, []);
  //جزییات سطح
  const handleOpenDetail = (level) => {
    setCourseLevelDetail(level);
    setIsOpenDetail(true);
  };

  //محتوای توی جدولل

  const columns = [
    {
      name: "شناسه ",
      width:"350px",
      selector: (row) => row.id || "---",
      sortable: true,
    },
    {
      name: "نام سطح",
      selector: (row) => row.levelName || "---",
      sortable: true,
    },
             {
      name: " آیکون  ",
      selector: (row) => row.iconAddress  || "---",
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
          <h4 className="mb-0 fw-bolder">Course Level</h4>
          <small className="text-muted"> Course Level Management </small>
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
              placeholder= "جستجو سطح ها ..."
              value={searchTerm}
              onChange={(e) => setsearchTerm(e.target.value)}
            />
          </div>
        </div>

        <button
          className="btn btn-primary text-nowrap"
          onClick={() => navigate("/courseLevel/add")}
        >
          {" "}
          + Add  Course Level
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
                <span className="ms-1">در حال بارگذاری لیست سطح ها...</span>
              </div>
            }
            noDataComponent={
              hasError ? (
                <div className="p-3 text-center">
                  <div className="mb-2">دریافت لیست سطح با خطا مواجه شد.</div>

                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary"
                 onClick={fetchLevels}                  >
                    تلاش مجدد
                  </button>
                </div>
              ) : (
                <div className="p-3">سطحی یافت نشد</div>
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
    جزئیات سطح
  </ModalHeader>

  <ModalBody>
    {CourseLevelDetail ? (
      <div className="row gy-2">
        <div className="col-md-6">
          <span className="fw-bold">شناسه : </span>
          <span>{CourseLevelDetail.id || "ثبت نشده"}</span>
        </div>

      

        <div className="col-md-6">
          <span className="fw-bold">نام سطح: </span>
          <span>
            {CourseLevelDetail.levelName || "ثبت نشده"}
          </span>
        </div>

        <div className="col-md-6">
          <span className="fw-bold">  آیکون :</span>
          <span>{CourseLevelDetail.iconAddress || "ثبت نشده" }</span>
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
export default CourseLevel;