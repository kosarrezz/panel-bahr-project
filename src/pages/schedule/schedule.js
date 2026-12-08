import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Calendar, Clock, BookOpen, Plus, Search } from "react-feather";
import { getAdminSchedulesApi } from "../../services/schedule-services/schedule-services";

const Schedule = () => {
  const navigate = useNavigate();

  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const rowsPerPage = 10;

  useEffect(() => {
    const fetchSchedules = async () => {
      try {
        const response = await getAdminSchedulesApi();
        const data = Array.isArray(response) ? response : response?.data;
        setSchedules(Array.isArray(data) ? data : []);
      } catch (error) {
        setSchedules([]);
      } finally {
        setLoading(false);
      }
    };

    fetchSchedules();
  }, []);

  const toPersianDate = (dateString) => {
    if (!dateString) return "-";

    try {
      return new Intl.DateTimeFormat("fa-IR", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }).format(new Date(dateString));
    } catch {
      return dateString;
    }
  };

  const filteredSchedules = schedules.filter((item) => {
    const groupName = item?.coursegroup?.groupName || "";
    const searchText = search.trim().toLowerCase();

    return (
      groupName.toLowerCase().includes(searchText) ||
      String(item?.id || "")
        .toLowerCase()
        .includes(searchText) ||
      String(item?.courseGroupId || "")
        .toLowerCase()
        .includes(searchText)
    );
  });

  const totalPages = Math.ceil(filteredSchedules.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const currentSchedules = filteredSchedules.slice(
    startIndex,
    startIndex + rowsPerPage,
  );

  const handleSearch = (event) => {
    setSearch(event.target.value);
    setCurrentPage(1);
  };

  return (
    <div className="card">
      <div className="card-header d-flex justify-content-between align-items-center gap-2 flex-wrap">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-1 mb-2">
          <h4 className="mb-0">
            برنامه‌ریزی و مدیریت جلسه‌های آموزشی و اطلاعات مربوط به آن‌ها.
          </h4>

          <span className="badge rounded-pill bg-light-primary text-primary">
            تعداد کل: {filteredSchedules.length}
          </span>
        </div>

        <div className="d-flex align-items-center gap-2 flex-wrap">
          <div className="input-group" style={{ width: "280px" }}>
            <span className="input-group-text">
              <Search size={16} />
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="جست‌وجوی نام گروه..."
              value={search}
              onChange={handleSearch}
            />
          </div>

          <button
            type="button"
            className="btn btn-primary"
            onClick={() => navigate("/schedule/add")}
          >
            <Plus size={16} className="me-1" />
            افزودن جلسه
          </button>
        </div>
      </div>

      <div className="card-body">
        <div
          style={{
            border: "1px solid #ebe9f1",
            borderRadius: "10px",
            overflow: "hidden",
          }}
        >
          <div
            className="d-none d-md-grid"
            style={{
              gridTemplateColumns:
                "minmax(180px, 1.5fr) minmax(130px, 1fr) minmax(150px, 1fr) minmax(170px, 1.2fr)",
              alignItems: "center",
              gap: "16px",
              padding: "14px 18px",
              backgroundColor: "#f8f8f8",
              color: "#6e6b7b",
              fontSize: "13px",
              fontWeight: "600",
            }}
          >
            <div>نام گروه دوره</div>
            <div>تاریخ جلسه</div>
            <div>ساعت برگزاری</div>
            <div>شناسه گروه</div>
          </div>

          {loading ? (
            <div className="text-center text-muted py-4">
              در حال دریافت اطلاعات جلسات...
            </div>
          ) : currentSchedules.length === 0 ? (
            <div className="text-center text-muted py-4">جلسه‌ای پیدا نشد.</div>
          ) : (
            currentSchedules.map((row, index) => (
              <div
                key={row?.id || index}
                className="schedule-row"
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "minmax(180px, 1.5fr) minmax(130px, 1fr) minmax(150px, 1fr) minmax(170px, 1.2fr)",
                  alignItems: "center",
                  gap: "16px",
                  padding: "14px 18px",
                  borderTop: "1px solid #ebe9f1",
                  transition: "background-color 0.2s ease",
                }}
              >
                <div className="d-flex align-items-center gap-3">
                  <div
                    className="d-flex align-items-center justify-content-center text-primary"
                    style={{
                      width: "40px",
                      height: "40px",
                      flex: "0 0 40px",
                      borderRadius: "10px",
                      backgroundColor: "rgba(0, 207, 232, 0.12)",
                    }}
                  >
                    <BookOpen size={19} />
                  </div>

                  <div style={{ minWidth: 0 }}>
                    <div
                      className="fw-bold"
                      style={{
                        color: "#5e5873",
                        fontSize: "14px",
                        marginBottom: "4px",
                      }}
                    >
                      {row?.coursegroup?.groupName || "نامشخص"}
                    </div>
                    <div
                      className="text-muted"
                      style={{ fontSize: "11px", wordBreak: "break-all" }}
                    >
                      شناسه جلسه: {row?.id || "-"}
                    </div>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-2">
                  <Calendar size={16} className="text-primary flex-shrink-0" />
                  <span style={{ color: "#6e6b7b", fontSize: "13px" }}>
                    {toPersianDate(row?.startDate)}
                  </span>
                </div>

                <div>
                  <span
                    className="d-inline-flex align-items-center gap-2 text-primary"
                    style={{
                      padding: "7px 10px",
                      borderRadius: "8px",
                      backgroundColor: "rgba(0, 207, 232, 0.1)",
                      fontSize: "12px",
                      fontWeight: "600",
                      whiteSpace: "nowrap",
                    }}
                  >
                    <Clock size={14} />
                    {row?.startTime || "00:00"} تا {row?.endTime || "00:00"}
                  </span>
                </div>

                <div style={{ minWidth: 0 }}>
                  <div
                    className="text-muted"
                    style={{
                      fontSize: "11px",
                      marginBottom: "4px",
                    }}
                  >
                    شناسه گروه
                  </div>
                  <div
                    title={row?.courseGroupId || ""}
                    style={{
                      color: "#6e6b7b",
                      fontSize: "12px",
                      direction: "ltr",
                      textAlign: "right",
                      overflowWrap: "anywhere",
                    }}
                  >
                    {row?.courseGroupId || "-"}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {!loading && filteredSchedules.length > rowsPerPage && (
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mt-3">
            <span className="text-muted" style={{ fontSize: "13px" }}>
              نمایش {startIndex + 1} تا{" "}
              {Math.min(startIndex + rowsPerPage, filteredSchedules.length)} از{" "}
              {filteredSchedules.length} جلسه
            </span>

            <div className="d-flex align-items-center gap-2">
              <button
                type="button"
                className="btn btn-outline-primary btn-sm"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((page) => page - 1)}
              >
                قبلی
              </button>

              <span className="text-muted" style={{ fontSize: "13px" }}>
                صفحه {currentPage} از {totalPages}
              </span>

              <button
                type="button"
                className="btn btn-outline-primary btn-sm"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((page) => page + 1)}
              >
                بعدی
              </button>
            </div>
          </div>
        )}
      </div>

      <style>
        {`
          .schedule-row:hover {
            background-color: rgba(0, 207, 232, 0.04);
          }

          @media (max-width: 767px) {
            .schedule-row {
              grid-template-columns: 1fr !important;
              gap: 12px !important;
            }
          }
        `}
      </style>
    </div>
  );
};

export default Schedule;
