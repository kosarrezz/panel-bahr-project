import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  Badge,
  Spinner,
  Button,
  Input,
  InputGroup,
  InputGroupText,
} from "reactstrap";
import DataTable from "react-data-table-component";
import { Calendar, Clock, BookOpen, Plus, Search } from "react-feather";
import { getAdminSchedulesApi } from "../../services/schedule-services/schedule-services";

const Schedule = () => {
  const navigate = useNavigate();

  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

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
    return groupName.toLowerCase().includes(search.trim().toLowerCase());
  });

  const columns = [
    {
      name: "نام گروه دوره",
      selector: (row) => row?.coursegroup?.groupName,
      sortable: true,
      cell: (row) => (
        <div className="d-flex align-items-center py-1">
          <BookOpen size={18} className="text-primary me-2" />
          <div>
            <div className="fw-bold">
              {row?.coursegroup?.groupName || "نامشخص"}
            </div>
            <small className="text-muted">شناسه جلسه: {row?.id || "-"}</small>
          </div>
        </div>
      ),
    },
    {
      name: "تاریخ جلسه",
      selector: (row) => row?.startDate,
      sortable: true,
      cell: (row) => (
        <div className="text-muted">
          <Calendar size={15} className="me-1 text-primary" />
          {toPersianDate(row?.startDate)}
        </div>
      ),
    },
    {
      name: "ساعت برگزاری",
      cell: (row) => (
        <Badge color="light-info" className="px-2 py-1">
          <Clock size={13} className="me-1" />
          {row?.startTime || "00:00"} تا {row?.endTime || "00:00"}
        </Badge>
      ),
    },
    {
      name: "شناسه گروه",
      selector: (row) => row?.courseGroupId,
      sortable: true,
      cell: (row) => (
        <span className="text-muted">{row?.courseGroupId || "-"}</span>
      ),
    },
  ];

  return (
    <Card>
      <CardHeader className="d-flex justify-content-between align-items-center gap-2 flex-wrap">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-1 mb-2">
          <CardTitle tag="h4" className="mb-0">
            برنامه و زمان‌بندی جلسات
          </CardTitle>
          <Badge color="light-primary" pill>
            تعداد کل: {filteredSchedules.length}
          </Badge>
        </div>

        <div className="d-flex align-items-center gap-2 flex-wrap">
          <InputGroup style={{ width: "280px" }}>
            <InputGroupText>
              <Search size={16} />
            </InputGroupText>
            <Input
              type="text"
              placeholder="جست‌وجوی نام گروه..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </InputGroup>

          <Button
            type="button"
            color="primary"
            onClick={() => navigate("/schedule/add")}
          >
            <Plus size={16} className="me-1" />
            افزودن جلسه
          </Button>
        </div>
      </CardHeader>

      <CardBody>
        <DataTable
          columns={columns}
          data={filteredSchedules}
          keyField="id"
          pagination
          paginationPerPage={10}
          noHeader
          progressPending={loading}
          progressComponent={
            <div className="py-4">
              <Spinner color="primary" />
            </div>
          }
          noDataComponent={<div className="p-3">جلسه‌ای پیدا نشد.</div>}
        />
      </CardBody>
    </Card>
  );
};

export default Schedule;
