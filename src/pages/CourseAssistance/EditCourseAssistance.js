import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Spinner, Card, CardBody } from "reactstrap";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import {
  getCourseAssistanceByIdApi,
  updateCourseAssistanceApi,
} from "../../services/courseAssistanceService/courseAssistanceService";
import { getCourseListApi } from "../../services/courses/course.service";
import { getUserListApi } from "../../services/user/user-services";

const EditCourseAssistance = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [courses, setCourses] = useState([]);
  const [assistants, setAssistants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      courseId: "",
      userId: "",
    },
  });

  useEffect(() => {
    let ignore = false;

    const loadForm = async () => {
      setLoading(true);
      setLoadError("");

      try {
        const [assistance, courseResponse, userResponse] = await Promise.all([
          getCourseAssistanceByIdApi(id),
          getCourseListApi(),
          getUserListApi(),
        ]);

        if (ignore) return;

        const courseList = Array.isArray(courseResponse?.courseDtos)
          ? courseResponse.courseDtos
          : Array.isArray(courseResponse)
          ? courseResponse
          : [];

        const userList = Array.isArray(userResponse?.listUser)
          ? userResponse.listUser
          : Array.isArray(userResponse)
          ? userResponse
          : [];

        const currentCourseId = String(assistance?.courseId ?? "");
        const currentUserId = String(assistance?.userId ?? "");

        setCourses(courseList);
        setAssistants(userList);

        reset({
          courseId: currentCourseId,
          userId: currentUserId,
        });
      } catch (error) {
        if (!ignore) {
          setLoadError(
            error?.response?.data?.message ||
              "خطا در دریافت اطلاعات فرم ویرایش",
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadForm();

    return () => {
      ignore = true;
    };
  }, [id, reset]);

  const onSubmit = async ({ courseId, userId }) => {
    try {
      await updateCourseAssistanceApi({
        id,
        courseId,
        userId: Number(userId),
      });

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
        <span className="ms-1">در حال بارگذاری فرم ویرایش...</span>
      </div>
    );
  }

  return (
    <Card>
      <CardBody>
        <h4>ویرایش دستیار دوره</h4>

        {loadError ? (
          <div className="text-danger" role="alert">
            {loadError}
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-1">
              <label htmlFor="courseId" className="form-label">
                دوره
              </label>
              <select
                id="courseId"
                className={`form-select ${errors.courseId ? "is-invalid" : ""}`}
                {...register("courseId", {
                  required: "انتخاب دوره الزامی است",
                })}
              >
                <option value="" disabled>
                  {courses.length
                    ? "دوره را انتخاب کنید"
                    : "دوره‌ای دریافت نشد"}
                </option>

                {courses.map((course) => {
                  const courseId = String(course.courseId);

                  return (
                    <option key={courseId} value={courseId}>
                      {course.title || course.courseName || courseId}
                    </option>
                  );
                })}
              </select>

              {errors.courseId && (
                <small className="text-danger">{errors.courseId.message}</small>
              )}
            </div>

            <div className="mb-1">
              <label htmlFor="userId" className="form-label">
                دستیار
              </label>
              <select
                id="userId"
                className={`form-select ${errors.userId ? "is-invalid" : ""}`}
                {...register("userId", {
                  required: "انتخاب دستیار الزامی است",
                })}
              >
                <option value="" disabled>
                  {assistants.length
                    ? "دستیار را انتخاب کنید"
                    : "دست‌یاری دریافت نشد"}
                </option>

                {assistants.map((user) => {
                  const userId = String(user.id);
                  const fullName = `${user.fName ?? ""} ${
                    user.lName ?? ""
                  }`.trim();

                  return (
                    <option key={userId} value={userId}>
                      {fullName || `کاربر ${userId}`}
                    </option>
                  );
                })}
              </select>

              {errors.userId && (
                <small className="text-danger">{errors.userId.message}</small>
              )}
            </div>

            <button
              type="submit"
              className="btn btn-primary mt-2"
              disabled={isSubmitting || !courses.length || !assistants.length}
            >
              {isSubmitting ? "در حال ذخیره..." : "ذخیره تغییرات"}
            </button>

            <button
              type="button"
              className="btn btn-outline-secondary mt-2 ms-1"
              disabled={isSubmitting}
              onClick={() => navigate("/CourseAssistanceList")}
            >
              انصراف
            </button>
          </form>
        )}
      </CardBody>
    </Card>
  );
};

export default EditCourseAssistance;
