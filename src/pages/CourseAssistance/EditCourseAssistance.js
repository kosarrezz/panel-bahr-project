import { useParams, useNavigate } from "react-router-dom";
import { Spinner, Card, CardBody } from "reactstrap";
import { useForm, Controller } from "react-hook-form";
import { useEffect, useState } from "react";
import {
  getCourseAssistanceByIdApi,
  updateCourseAssistanceApi,
} from "../../services/courseAssistanceService/courseAssistanceService";
import toast from "react-hot-toast";

const EditCourseAssistance = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      courseId: "",
      userId: "",
    },
  });

  useEffect(() => {
    const fetchId = async () => {
      try {
        const res = await getCourseAssistanceByIdApi(id);
        reset({
          courseId: res.courseId ?? "",
          userId: res.userId ?? "",
        });
      } catch (error) {
        toast.error(
          error?.response?.data?.message || "خطا در دریافت اطلاعات دستیار",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchId();
  }, [id, reset]);

  const onSubmit = async (data) => {
    try {
      const assistanceData = {
        id: id,
        courseId: data.courseId,
        userId: Number(data.userId),
      };

      await updateCourseAssistanceApi(assistanceData);

      toast.success("ویرایش دستیار با موفقیت انجام شد");
      navigate("/CourseAssistanceList");
    } catch (error) {
      toast.error(error?.response?.data?.message || "خطا در ویرایش دستیار");
    }
  };

  if (loading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "300px" }}
      >
        <Spinner color="primary" />
        <span className="ms-1">در حال بارگذاری اطلاعات دستیار...</span>
      </div>
    );
  }

  return (
    <div>
      <Card>
        <CardBody>
          <h4>Edit : {id}</h4>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-1">
              <label htmlFor="courseId">شناسه دوره</label>
              <Controller
                name="courseId"
                control={control}
                rules={{ required: "انتخاب شناسه دوره الزامی است" }}
                render={({ field }) => (
                  <>
                    <input
                      {...field}
                      id="courseId"
                      type="text"
                      className={`form-control ${
                        errors.courseId ? "is-invalid" : ""
                      }`}
                    />
                    {errors.courseId && (
                      <small className="text-danger">
                        {errors.courseId.message}
                      </small>
                    )}
                  </>
                )}
              />
            </div>

            <div className="mb-1">
              <label htmlFor="userId">شناسه دستیار</label>
              <Controller
                name="userId"
                control={control}
                rules={{ required: "شناسه دستیار الزامی است" }}
                render={({ field }) => (
                  <>
                    <input
                      {...field}
                      id="userId"
                      type="text"
                      className={`form-control ${
                        errors.userId ? "is-invalid" : ""
                      }`}
                    />
                    {errors.userId && (
                      <small className="text-danger">
                        {errors.userId.message}
                      </small>
                    )}
                  </>
                )}
              />
            </div>

            <button type="submit" className="btn btn-primary mt-2">
              ذخیره تغییرات
            </button>
            <button
              type="button"
              className="btn btn-outline-secondary mt-2 ms-1"
              onClick={() => navigate("/CourseAssistanceList")}
            >
              انصراف
            </button>
          </form>
        </CardBody>
      </Card>
    </div>
  );
};

export default EditCourseAssistance;
