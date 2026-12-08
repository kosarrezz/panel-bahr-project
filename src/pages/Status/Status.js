import { useCallback, useEffect, useState } from "react";
import {
  Button,
  Card,
  CardBody,
  Form,
  FormFeedback,
  FormGroup,
  Input,
  Label,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  Spinner,
} from "reactstrap";
import DataTable from "react-data-table-component";
import { Search, Edit, Plus } from "react-feather";
import { useNavigate } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import {
  getStatusListApi,
  updateStatusApi,
} from "../../services/StatusServices/StatusServices";

const Status = () => {
  const navigate = useNavigate();
  const [statuses, setStatuses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingStatus, setEditingStatus] = useState(null);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      statusName: "",
    },
  });

  const fetchStatuses = useCallback(async () => {
    setIsLoading(true);
    setHasError(false);

    try {
      const data = await getStatusListApi();

      if (!Array.isArray(data)) {
        throw new Error("پاسخ لیست وضعیت‌ها معتبر نیست");
      }

      setStatuses(data);
    } catch {
      setStatuses([]);
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStatuses();
  }, [fetchStatuses]);

  const openEditModal = (row) => {
    reset({ statusName: row.statusName });
    setEditingStatus(row);
  };

  const closeEditModal = () => {
    if (!isSubmitting) setEditingStatus(null);
  };

  const onSubmit = async ({ statusName }) => {
    if (!editingStatus) return;

    try {
      await updateStatusApi({
        id: editingStatus.id,
        statusName: statusName.trim(),
      });

      setEditingStatus(null);
      toast.success("تغییرات وضعیت ثبت شد");
      await fetchStatuses();
    } catch {
      toast.error("ثبت تغییرات وضعیت انجام نشد");
    }
  };

  const columns = [
    {
      name: "نام وضعیت",
      selector: (row) => row.statusName ?? "",
      sortable: true,
      minWidth: "200px",
    },
    {
      name: "آدرس آیکن",
      selector: (row) => row.iconAddress ?? "",
      sortable: true,
      minWidth: "150px",
    },
    {
      name: "عملیات",
      width: "100px",
      cell: (row) => (
        <button
          type="button"
          className="btn btn-link p-0 text-primary"
          onClick={() => openEditModal(row)}
          title="ویرایش"
          aria-label={`ویرایش ${row.statusName}`}
          disabled={isSubmitting}
        >
          <Edit size={17} />
        </button>
      ),
    },
  ];

  const query = searchTerm.trim().toLowerCase();

  const filteredStatuses = statuses.filter((status) =>
    (status.statusName ?? "").toLowerCase().includes(query),
  );

  return (
    <>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-1 mb-2">
        <div>
          <h4 className="mb-0 fw-bolder">Status</h4>
          <small className="text-muted">
            {" "}
            مدیریت وضعیت‌های قابل‌استفاده در بخش‌های مختلف پنل.{" "}
          </small>
        </div>

        <div className="d-flex align-items-center gap-1">
          <div
            className="d-flex align-items-center bg-transparent border rounded-pill px-2"
            style={{ width: "260px" }}
          >
            <Search size={16} className="text-muted" />
            <input
              type="search"
              className="form-control border-0 bg-transparent shadow-none text-body"
              placeholder="جستجوی وضعیت..."
              aria-label="جستجوی وضعیت"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <Button
            color="primary"
            onClick={() => navigate("/Status/add")}
            className="d-flex align-items-center gap-50"
          >
            <Plus size={16} />
            <span>افزودن وضعیت</span>
          </Button>
        </div>
      </div>

      <Card>
        <CardBody>
          <DataTable
            columns={columns}
            data={filteredStatuses}
            keyField="id"
            className="react-dataTable"
            responsive
            noHeader
            pagination
            paginationPerPage={10}
            paginationRowsPerPageOptions={[10, 20, 30]}
            progressPending={isLoading}
            progressComponent={
              <div className="d-flex align-items-center gap-2 p-4">
                <Spinner color="primary" />
                <span>در حال بارگذاری وضعیت‌ها...</span>
              </div>
            }
            noDataComponent={
              hasError ? (
                <div className="p-3 text-center">
                  <div className="mb-2">دریافت لیست وضعیت‌ها انجام نشد.</div>
                  <Button
                    color="primary"
                    size="sm"
                    outline
                    onClick={fetchStatuses}
                  >
                    تلاش مجدد
                  </Button>
                </div>
              ) : (
                <div className="p-3">وضعیتی یافت نشد.</div>
              )
            }
          />
        </CardBody>
      </Card>

      <Modal
        isOpen={Boolean(editingStatus)}
        toggle={closeEditModal}
        backdrop={isSubmitting ? "static" : true}
        keyboard={!isSubmitting}
        centered
      >
        <ModalHeader toggle={isSubmitting ? undefined : closeEditModal}>
          ویرایش وضعیت
        </ModalHeader>

        <Form onSubmit={handleSubmit(onSubmit)} noValidate>
          <ModalBody>
            <FormGroup className="mb-0">
              <Label for="editStatusName">نام وضعیت</Label>
              <Controller
                name="statusName"
                control={control}
                rules={{
                  validate: (value) =>
                    value.trim() !== "" || "نام وضعیت را وارد کنید",
                }}
                render={({ field: { ref, ...field } }) => (
                  <Input
                    {...field}
                    innerRef={ref}
                    id="editStatusName"
                    invalid={Boolean(errors.statusName)}
                    disabled={isSubmitting}
                  />
                )}
              />
              <FormFeedback>{errors.statusName?.message}</FormFeedback>
            </FormGroup>
          </ModalBody>

          <ModalFooter>
            <Button
              type="button"
              color="secondary"
              outline
              onClick={closeEditModal}
              disabled={isSubmitting}
            >
              انصراف
            </Button>

            <Button type="submit" color="primary" disabled={isSubmitting}>
              {isSubmitting ? "در حال ذخیره..." : "ذخیره تغییرات"}
            </Button>
          </ModalFooter>
        </Form>
      </Modal>
    </>
  );
};

export default Status;
