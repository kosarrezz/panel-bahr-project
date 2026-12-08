import { useCallback, useEffect, useState } from "react";
import { Card, CardBody, Badge, Spinner } from "reactstrap";
import DataTable from "react-data-table-component";
import { Search, Eye, Edit } from "react-feather";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { getUserListApi } from "../../services/user/user-services";
import { getDashboardReportApi } from "../../services/report.service/reportservice";
import UserStats from "./UsersStats";

const customStyles = {
  table: {
    style: { backgroundColor: "transparent" },
  },
  tableWrapper: {
    style: { backgroundColor: "transparent" },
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

const Users = () => {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [dashboardReport, setDashboardReport] = useState(null);

  const fetchUsers = useCallback(async () => {
    setIsLoading(true);
    setHasError(false);

    try {
      const data = await getUserListApi({
        PageNumber: 1,
        RowsOfPage: 50,
        Query: debouncedSearchTerm,
      });

      if (data?.success === false) {
        throw new Error(data.message || "دریافت کاربران انجام نشد");
      }

      setUsers(Array.isArray(data?.listUser) ? data.listUser : []);
    } catch (error) {
      setHasError(true);
      setUsers([]);
      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          "خطا در دریافت کاربران",
      );
    } finally {
      setIsLoading(false);
    }
  }, [debouncedSearchTerm]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const report = await getDashboardReportApi();
        setDashboardReport(report);
      } catch (error) {}
    };

    fetchReport();
  }, []);

  const columns = [
    {
      name: "نام و نام خانوادگی",
      minWidth: "150px",
      cell: (row) => {
        const fullName =
          `${row.fName || ""} ${row.lName || ""}`.trim() || "بدون نام";
        const firstLetter = row.fName ? row.fName.charAt(0) : "U";

        return (
          <div className="d-flex align-items-center py-1">
            {row.tumbImageAddress || row.currentPictureAddress ? (
              <img
                src={row.tumbImageAddress || row.currentPictureAddress}
                alt={fullName}
                className="rounded me-2"
                width="40"
                height="40"
              />
            ) : (
              <div
                className="avatar bg-light-primary rounded me-2 d-flex align-items-center justify-content-center fw-bolder"
                style={{ width: "40px", height: "40px" }}
              >
                <span>{firstLetter}</span>
              </div>
            )}

            <span className="fw-bolder">{fullName}</span>
          </div>
        );
      },
    },
    {
      name: "نام کاربری",
      selector: (row) => row.userName || "---",
      sortable: true,
      width: "280px",
    },
    {
      name: "شماره تماس",
      selector: (row) => row.phoneNumber || "---",
      sortable: true,
      width: "190px",
    },
    {
      name: "ایمیل",
      selector: (row) => row.gmail || "ثبت نشده",
      width: "280px",
    },
    {
      name: "وضعیت",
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
            onClick={() => navigate(`/user/detail/${row.id}`)}
            title="مشاهده جزئیات"
          >
            <Eye size={17} />
          </span>
          <span
            role="button"
            className="cursor-pointer text-primary mx-1"
            onClick={() => navigate(`/users/edit/${row.id}`)}
            title="ویرایش"
          >
            <Edit size={17} />
          </span>
        </div>
      ),
    },
  ];

  return (
    <>
      <UserStats reportData={dashboardReport} />

      <div className="d-flex flex-wrap justify-content-between align-items-center gap-1 mb-2">
        <div>
          <h4 className="mb-0 fw-bolder">Users</h4>
          <small className="text-muted">
            مشاهده فهرست کاربران و دسترسی به اطلاعات و عملیات مربوط به هر کاربر.{" "}
          </small>
        </div>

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
            placeholder="جستجو کاربر..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        <button
          type="button"
          className="btn btn-primary text-nowrap"
          onClick={() => navigate("/users/add")}
        >
          + Add Users
        </button>
      </div>

      <Card>
        <CardBody>
          <DataTable
            columns={columns}
            data={users}
            className="react-dataTable"
            responsive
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
                <span className="ms-1">در حال بارگذاری کاربران...</span>
              </div>
            }
            noDataComponent={
              hasError ? (
                <div className="p-3 text-center">
                  <div className="mb-2">دریافت کاربران با خطا مواجه شد.</div>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary"
                    onClick={fetchUsers}
                  >
                    تلاش مجدد
                  </button>
                </div>
              ) : (
                <div className="p-3">کاربری یافت نشد</div>
              )
            }
          />
        </CardBody>
      </Card>
    </>
  );
};

export default Users;
