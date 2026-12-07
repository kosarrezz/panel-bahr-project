import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Card, CardBody, Spinner } from "reactstrap";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";

import {
  getCourseGroupsApi,
  updateCourseGroupApi,
} from "../../services/CourseGroups/CourseGroupsServices";

const EditCourseGroup = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [courseList, setCourseList] = useState([]);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      groupName: "",
      capacity: "",
      courseId: "",
      teacherId: "",
    },
  });

  useEffect(() => {
    const fetchGroupData = async () => {
      try {
        setLoading(true);

        const response = await getCourseGroupsApi({
          PageNumber: 1,
          RowsOfPage: 100,
          SortingCol: "DESC",
          SortType: "Expire",
          Query: "",
        });

        const groupsArray = response?.courseGroupDtos || [];

        const currentGroup = groupsArray.find(
          (item) => String(item.id) === String(id),
        );

        if (!currentGroup) {
          toast.error("گروه دوره مورد نظر یافت نشد");
          navigate("/CourseGroups");
          return;
        }

        const courses = groupsArray
          .map((group) => group.course)
          .filter(
            (course, index, array) =>
              course &&
              array.findIndex((item) => item.courseId === course.courseId) ===
                index,
          );

        setCourseList(courses);

        reset({
          groupName: currentGroup.groupName ?? "",
          capacity: currentGroup.groupCapacity ?? "",
          courseId: currentGroup.CourseId ?? "",
          teacherId: currentGroup.TeacherId ?? "",
        });
      } catch (error) {
        toast.error("خطا در دریافت اطلاعات گروه دوره");
      } finally {
        setLoading(false);
      }
    };

    fetchGroupData();
  }, [id, reset, navigate]);

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();

      formData.append("Id", id);
      formData.append("GroupName", data.groupName);
      formData.append("CourseId", data.courseId);
      formData.append("GroupCapacity", String(Number(data.capacity)));

      await updateCourseGroupApi(formData);

      toast.success("ویرایش گروه دوره با موفقیت انجام شد");
      navigate("/CourseGroups");
    } catch (error) {
      toast.error(error?.response?.data?.message || "خطا در ویرایش گروه دوره");
    }
  };

  if (loading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "300px" }}
      >
        <Spinner color="primary" />
        <span className="ms-1">در حال بارگذاری اطلاعات گروه دوره...</span>
      </div>
    );
  }

  return (
    <Card>
      <CardBody>
        <h4>ویرایش گروه دوره: {id}</h4>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-1">
            <label htmlFor="courseId">انتخاب دوره</label>
            <Controller
              name="courseId"
              control={control}
              rules={{ required: "انتخاب دوره الزامی است" }}
              render={({ field }) => (
                <>
                  <select
                    {...field}
                    id="courseId"
                    className={`form-select ${
                      errors.courseId ? "is-invalid" : ""
                    }`}
                  >
                    <option value="">انتخاب دوره...</option>
                    {courseList.map((item) => (
                      <option key={item.courseId} value={item.courseId}>
                        {item.title}
                      </option>
                    ))}
                  </select>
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
            <label htmlFor="groupName">نام گروه</label>
            <Controller
              name="groupName"
              control={control}
              rules={{ required: "نام گروه الزامی است" }}
              render={({ field }) => (
                <>
                  <input
                    {...field}
                    id="groupName"
                    className={`form-control ${
                      errors.groupName ? "is-invalid" : ""
                    }`}
                  />
                  {errors.groupName && (
                    <small className="text-danger">
                      {errors.groupName.message}
                    </small>
                  )}
                </>
              )}
            />
          </div>

          <div className="mb-1">
            <label htmlFor="capacity">ظرفیت</label>
            <Controller
              name="capacity"
              control={control}
              rules={{ required: "ظرفیت گروه الزامی است" }}
              render={({ field }) => (
                <>
                  <input
                    {...field}
                    type="text"
                    id="capacity"
                    className={`form-control ${
                      errors.capacity ? "is-invalid" : ""
                    }`}
                  />
                  {errors.capacity && (
                    <small className="text-danger">
                      {errors.capacity.message}
                    </small>
                  )}
                </>
              )}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary mt-2"
            disabled={isSubmitting}
          >
            {isSubmitting ? "در حال ذخیره..." : "ذخیره تغییرات"}
          </button>

          <button
            type="button"
            className="btn btn-outline-secondary mt-2 ms-1"
            onClick={() => navigate("/CourseGroups")}
          >
            انصراف
          </button>
        </form>
      </CardBody>
    </Card>
  );
};

export default EditCourseGroup;
