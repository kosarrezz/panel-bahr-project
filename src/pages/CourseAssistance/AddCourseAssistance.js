import {
  Row,
  Col,
  Form,
  Input,
  Label,
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  FormFeedback,
} from "reactstrap";
import { useForm, Controller } from "react-hook-form";
import toast from "react-hot-toast";
import { useState, useEffect } from "react";
import { createCourseAssistanceApi } from "../../services/courseAssistanceService/courseAssistanceService";
import { getCourseListApi } from "../../services/courses/course.service";
import { getUserListApi } from "../../services/user/user-services";
import { useNavigate } from "react-router-dom";

const defaultValues = {
  courseId: "",
  userId: "",
};

const allowedRoles = ["teacher", "admin", "superadmin"];

const AddCourseAssistance = () => {
  const [courseList, setCourseList] = useState([]);
  const [assistantCandidates, setAssistantCandidates] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const courseRes = await getCourseListApi();
        const rawCourses = courseRes?.courseDtos || [];
        setCourseList(rawCourses);

        const userRes = await getUserListApi();
        const rawUsers = userRes?.listUser || [];
        const filteredUsers = rawUsers.filter(
          (user) =>
            Array.isArray(user.roles) &&
            user.roles.some((role) => allowedRoles.includes(role)),
        );

        setAssistantCandidates(filteredUsers);
      } catch (error) {
        toast.error("خطا در بارگذاری دوره‌ها یا کاربران");
      }
    };

    fetchInitialData();
  }, []);

  const {
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues,
    mode: "onChange",
  });

  const onSubmit = async (data) => {
    const assistanceData = {
      courseId: data.courseId,
      userId: Number(data.userId),
    };

    try {
      await createCourseAssistanceApi(assistanceData);
      toast.success(" دستیار با موفقیت به دوره اضافه شد");
      reset();
      navigate("/CourseAssistanceList");
    } catch (error) {
      toast.error(error?.response?.data?.message || "خطا در ثبت دستیار جدید");
    }
  };

  const onError = (formErrors) => {
    toast.error("لطفاً تمام فیلدهای الزامی را به درستی تکمیل کنید");
  };

  return (
    <Card>
      <CardHeader className="border-bottom">
        <CardTitle tag="h4">افزودن دستیار جدید</CardTitle>
      </CardHeader>
      <CardBody className="my-2 py-50">
        <Form onSubmit={handleSubmit(onSubmit, onError)}>
          <Row>
            <Col md="6" className="mb-1">
              <Label className="form-label" for="courseId">
                انتخاب دوره <span className="text-danger">*</span>
              </Label>
              <Controller
                id="courseId"
                control={control}
                name="courseId"
                rules={{ required: "لطفاً دوره را انتخاب کنید" }}
                render={({ field }) => (
                  <Input type="select" invalid={!!errors.courseId} {...field}>
                    <option value="">دوره را انتخاب کنید...</option>
                    {courseList.map((course) => (
                      <option key={course.courseId} value={course.courseId}>
                        {course.title}
                      </option>
                    ))}
                  </Input>
                )}
              />
              {errors.courseId && (
                <FormFeedback>{errors.courseId.message}</FormFeedback>
              )}
            </Col>

            <Col md="6" className="mb-1">
              <Label className="form-label" for="userId">
                انتخاب دستیار دوره <span className="text-danger">*</span>
              </Label>
              <Controller
                id="userId"
                control={control}
                name="userId"
                rules={{ required: "لطفاً دستیار را انتخاب کنید" }}
                render={({ field }) => (
                  <Input type="select" invalid={!!errors.userId} {...field}>
                    <option value="">دستیار را انتخاب کنید...</option>

                    {assistantCandidates.map((user) => (
                      <option key={user.id} value={user.id}>
                        {user.fname} {user.lname}
                      </option>
                    ))}
                  </Input>
                )}
              />
              {errors.userId && (
                <FormFeedback>{errors.userId.message}</FormFeedback>
              )}
            </Col>

            <Col xs="12" className="mt-2">
              <Button type="submit" className="me-1" color="primary">
                ثبت دستیار
              </Button>
              <Button
                type="reset"
                color="secondary"
                outline
                onClick={() => reset()}
              >
                انصراف
              </Button>
            </Col>
          </Row>
        </Form>
      </CardBody>
    </Card>
  );
};

export default AddCourseAssistance;
