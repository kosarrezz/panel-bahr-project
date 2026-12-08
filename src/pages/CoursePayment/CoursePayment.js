import { useEffect, useMemo, useState } from "react";
import {
  Button,
  Card,
  CardBody,
  Input,
  Modal,
  ModalBody,
  ModalHeader,
  Spinner,
} from "reactstrap";
import DataTable from "react-data-table-component";
import { Eye } from "react-feather";
import toast from "react-hot-toast";
import { getCoursePaymentAdminsAndTeachersApi } from "../../services/coursePaymentService/coursePaymentService";
import { getCourseListApi } from "../../services/courses/course.service";

const formatDate = (value) => {
  if (!value) return "ثبت نشده";

  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "تاریخ نامعتبر"
    : date.toLocaleString("fa-IR");
};

const formatAmount = (value) => {
  if (value == null || value === "") return "ثبت نشده";

  const amount = Number(value);
  return Number.isFinite(amount)
    ? amount.toLocaleString("fa-IR")
    : String(value);
};

const CoursePayment = () => {
  const [payments, setPayments] = useState([]);
  const [courses, setCourses] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isCoursesLoading, setIsCoursesLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);

  const fetchPayments = async () => {
    setIsLoading(true);
    setHasError(false);

    try {
      const list = await getCoursePaymentAdminsAndTeachersApi();

      if (!Array.isArray(list)) {
        throw new Error("پاسخ سرویس پرداخت‌ها آرایه نیست.");
      }

      setPayments(
        [...list].sort(
          (a, b) => new Date(b.PeymentDate) - new Date(a.PeymentDate),
        ),
      );
    } catch (error) {
      setHasError(true);
      toast.error("دریافت لیست پرداخت‌ها با خطا مواجه شد.");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchCourses = async () => {
    try {
      const response = await getCourseListApi({
        PageNumber: 1,
        RowsOfPage: 200,
      });

      if (!Array.isArray(response?.courseDtos)) {
        throw new Error("فیلد courseDtos در پاسخ سرویس دوره‌ها آرایه نیست.");
      }

      setCourses(response.courseDtos);
    } catch (error) {
    } finally {
      setIsCoursesLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
    fetchCourses();
  }, []);

  const getCourseTitle = (courseId) => {
    if (isCoursesLoading) return "در حال دریافت...";

    const course = courses.find(
      (item) =>
        String(item.courseId).toLowerCase() === String(courseId).toLowerCase(),
    );

    return course?.title ?? "نام دوره پیدا نشد";
  };

  const filteredPayments = useMemo(() => {
    const search = searchValue.trim().toLowerCase();

    if (!search) return payments;

    return payments.filter(
      (payment) =>
        String(payment.PaymentInvoiceNumber ?? "")
          .toLowerCase()
          .includes(search) ||
        String(payment.studentId ?? "")
          .toLowerCase()
          .includes(search),
    );
  }, [payments, searchValue]);

  const columns = [
    {
      name: "دوره",
      selector: (row) => getCourseTitle(row.courseId),
      sortable: true,
      minWidth: "180px",
    },
    {
      name: "شماره فاکتور",
      selector: (row) => row.PaymentInvoiceNumber ?? "",
      sortable: true,
      minWidth: "150px",
    },
    {
      name: "مبلغ پرداختی",
      selector: (row) => Number(row.Paid),
      cell: (row) => formatAmount(row.Paid),
      sortable: true,
      minWidth: "140px",
    },
    {
      name: "تاریخ پرداخت",
      selector: (row) => row.PeymentDate ?? "",
      cell: (row) => formatDate(row.PeymentDate),
      sortable: true,
      minWidth: "190px",
    },
    {
      name: "جزئیات",
      cell: (row) => (
        <button
          type="button"
          className="btn btn-link text-secondary p-0"
          title="مشاهده جزئیات"
          aria-label="مشاهده جزئیات پرداخت"
          onClick={() => setSelectedPayment(row)}
        >
          <Eye size={17} />
        </button>
      ),
      width: "100px",
    },
  ];

  const closeModal = () => setSelectedPayment(null);

  return (
    <>
      <div className="mb-2">
        <h4 className="mb-0 fw-bolder">لیست پرداخت‌های دوره</h4>
        <small className="text-muted">
          بررسی و مدیریت اطلاعات پرداخت‌ها و تراکنش‌های کاربران.{" "}
        </small>
      </div>

      <Card>
        <CardBody>
          <Input
            type="text"
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
            placeholder="جست‌وجو بر اساس شماره فاکتور یا شناسه دانشجو"
            className="mb-2"
          />

          <DataTable
            keyField="id"
            columns={columns}
            data={filteredPayments}
            className="react-dataTable"
            responsive
            noHeader
            pagination
            paginationPerPage={10}
            paginationRowsPerPageOptions={[10, 15, 20, 25, 30]}
            progressPending={isLoading}
            progressComponent={
              <div className="d-flex justify-content-center align-items-center gap-1 p-3">
                <Spinner color="primary" size="sm" />
                <span>در حال بارگذاری پرداخت‌ها...</span>
              </div>
            }
            noDataComponent={
              hasError ? (
                <div className="p-3 text-center">
                  <div className="mb-2">دریافت پرداخت‌ها با خطا مواجه شد.</div>
                  <Button
                    color="primary"
                    size="sm"
                    outline
                    onClick={fetchPayments}
                  >
                    تلاش مجدد
                  </Button>
                </div>
              ) : (
                <div className="p-3 text-center">
                  {searchValue.trim()
                    ? "پرداختی با این جست‌وجو پیدا نشد."
                    : "پرداختی ثبت نشده است."}
                </div>
              )
            }
          />
        </CardBody>
      </Card>

      <Modal
        isOpen={Boolean(selectedPayment)}
        toggle={closeModal}
        className="modal-dialog-centered modal-lg"
      >
        <ModalHeader toggle={closeModal}>جزئیات پرداخت</ModalHeader>

        <ModalBody>
          {selectedPayment && (
            <div className="row g-2">
              <div className="col-md-6">
                <div className="border rounded p-2">
                  شناسه پرداخت: {selectedPayment.id}
                </div>
              </div>
              <div className="col-md-6">
                <div className="border rounded p-2">
                  نام دوره: {getCourseTitle(selectedPayment.courseId)}
                </div>
              </div>
              <div className="col-md-6">
                <div className="border rounded p-2">
                  شناسه دانشجو: {selectedPayment.studentId}
                </div>
              </div>
              <div className="col-md-6">
                <div className="border rounded p-2">
                  شماره فاکتور: {selectedPayment.PaymentInvoiceNumber}
                </div>
              </div>
              <div className="col-md-6">
                <div className="border rounded p-2">
                  مبلغ پرداختی: {formatAmount(selectedPayment.Paid)}
                </div>
              </div>
              <div className="col-md-6">
                <div className="border rounded p-2">
                  تاریخ پرداخت: {formatDate(selectedPayment.PeymentDate)}
                </div>
              </div>
              <div className="col-md-6">
                <div className="border rounded p-2">
                  تاریخ ثبت: {formatDate(selectedPayment.instertDate)}
                </div>
              </div>
              <div className="col-md-6">
                <div className="border rounded p-2">
                  تصویر رسید: {selectedPayment.paymentImage || "ثبت نشده"}
                </div>
              </div>
            </div>
          )}
        </ModalBody>
      </Modal>
    </>
  );
};

export default CoursePayment;
