import {
  Button,
  Card,
  CardBody,
  Form,
  FormFeedback,
  Input,
  Label,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  Spinner,
} from "reactstrap";
import DataTable from "react-data-table-component";
import { useCallback, useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Eye, Search } from "react-feather";
import toast from "react-hot-toast";
import {
  createCourseLevel,
  getcourseLevel,
} from "../../services/CourseLevelService/CourseLevelService";

const CourseLevel = () => {
  const [courseLevelDetail, setCourseLevelDetail] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [levelsList, setLevelsList] = useState([]);
  const [isOpenDetail, setIsOpenDetail] = useState(false);
  const [isOpenAdd, setIsOpenAdd] = useState(false);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { levelName: "" },
    mode: "onChange",
  });

  const fetchLevels = useCallback(async () => {
    setIsLoading(true);
    setHasError(false);

    try {
      const data = await getcourseLevel();

      if (data?.success === false) {
        throw new Error(data.message || "دریافت لیست سطح‌ها انجام نشد");
      }

      setLevelsList(Array.isArray(data) ? data : []);
    } catch (error) {
      setHasError(true);
      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          "خطا در دریافت لیست سطح‌ها",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLevels();
  }, [fetchLevels]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const filteredList = levelsList.filter((level) =>
    level.levelName?.toLowerCase().includes(debouncedSearchTerm.toLowerCase()),
  );

  const handleOpenDetail = (level) => {
    setCourseLevelDetail(level);
    setIsOpenDetail(true);
  };

  const toggleDetail = () => {
    setIsOpenDetail((isOpen) => !isOpen);
  };

  const closeAddModal = () => {
    reset();
    setIsOpenAdd(false);
  };

  const onSubmit = async ({ levelName }) => {
    try {
      const response = await createCourseLevel({
        id: crypto.randomUUID(),
        levelName: levelName.trim(),
      });

      if (response.data?.success === false) {
        toast.error(response.data.message || "خطا در ثبت سطح دوره");
        return;
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "خطا در ثبت سطح دوره");
      return;
    }

    closeAddModal();
    toast.success("سطح دوره با موفقیت اضافه شد");
    await fetchLevels();
  };

  const columns = [
    {
      name: "نام سطح",
      selector: (row) => row.levelName || "---",
      sortable: true,
    },
    {
      name: "آیکون",
      selector: (row) => row.iconAddress || "---",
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
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-1 mb-2">
        <div>
          <h4 className="mb-0 fw-bolder">Course Level</h4>
          <small className="text-muted">
            مدیریت سطح‌بندی دوره‌ها برای دسته‌بندی بهتر محتوای آموزشی.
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
              placeholder="جستجو سطح‌ها..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>
        </div>

        <button
          type="button"
          className="btn btn-primary text-nowrap"
          onClick={() => setIsOpenAdd(true)}
        >
          + Add Course Level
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
                <span className="ms-1">در حال بارگذاری لیست سطح‌ها...</span>
              </div>
            }
            noDataComponent={
              hasError ? (
                <div className="p-3 text-center">
                  <div className="mb-2">دریافت لیست سطح با خطا مواجه شد.</div>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary"
                    onClick={fetchLevels}
                  >
                    تلاش مجدد
                  </button>
                </div>
              ) : (
                <div className="p-3">سطحی یافت نشد</div>
              )
            }
          />
        </CardBody>
      </Card>

      <Modal
        isOpen={isOpenAdd}
        toggle={isSubmitting ? undefined : closeAddModal}
        backdrop={isSubmitting ? "static" : true}
        keyboard={!isSubmitting}
        centered
      >
        <Form onSubmit={handleSubmit(onSubmit)}>
          <ModalHeader toggle={isSubmitting ? undefined : closeAddModal}>
            افزودن سطح دوره
          </ModalHeader>

          <ModalBody>
            <Label className="form-label" for="levelName">
              نام سطح دوره <span className="text-danger">*</span>
            </Label>

            <Controller
              name="levelName"
              control={control}
              rules={{
                validate: (value) =>
                  !!value.trim() || "لطفاً نام سطح را وارد کنید",
              }}
              render={({ field: { ref, ...field } }) => (
                <Input
                  {...field}
                  id="levelName"
                  type="text"
                  innerRef={ref}
                  placeholder="نام سطح دوره"
                  invalid={!!errors.levelName}
                  disabled={isSubmitting}
                />
              )}
            />

            {errors.levelName && (
              <FormFeedback>{errors.levelName.message}</FormFeedback>
            )}
          </ModalBody>

          <ModalFooter>
            <Button type="submit" color="primary" disabled={isSubmitting}>
              {isSubmitting ? "در حال ثبت..." : "ثبت سطح دوره"}
            </Button>
            <Button
              type="button"
              color="secondary"
              outline
              onClick={closeAddModal}
              disabled={isSubmitting}
            >
              انصراف
            </Button>
          </ModalFooter>
        </Form>
      </Modal>

      <Modal
        isOpen={isOpenDetail}
        toggle={toggleDetail}
        className="modal-dialog-centered modal-lg"
      >
        <ModalHeader toggle={toggleDetail} className="bg-primary text-white">
          جزئیات سطح
        </ModalHeader>

        <ModalBody>
          {courseLevelDetail ? (
            <div className="row gy-2">
              <div className="col-md-6">
                <span className="fw-bold">شناسه: </span>
                <span>{courseLevelDetail.id || "ثبت نشده"}</span>
              </div>

              <div className="col-md-6">
                <span className="fw-bold">نام سطح: </span>
                <span>{courseLevelDetail.levelName || "ثبت نشده"}</span>
              </div>

              <div className="col-md-6">
                <span className="fw-bold">آیکون: </span>
                <span>{courseLevelDetail.iconAddress || "ثبت نشده"}</span>
              </div>
            </div>
          ) : (
            <div className="text-center p-3">اطلاعاتی یافت نشد</div>
          )}
        </ModalBody>
      </Modal>
    </>
  );
};

export default CourseLevel;
