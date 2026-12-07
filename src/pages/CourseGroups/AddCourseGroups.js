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
import { useNavigate } from "react-router-dom";
import { getCourseListApi } from "../../services/courses/course.service";
import { createCourseGroupApi } from "../../services/CourseGroups/CourseGroupsServices";

const defaultValues = {
  groupName: "",
  courseId: "",
  groupCapacity: "",
};

const AddCourseGroup = () => {
  const [courseList, setCourseList] = useState([]);
  const navigate = useNavigate();

  const fetchCourses = async () => {
    try {
      const response = await getCourseListApi();
      setCourseList(response.courseDtos);
    } catch (error) {
      toast.error("خطا در بارگذاری لیست دوره‌ها");
    }
  };

  useEffect(() => {
    fetchCourses();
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
    const formData = new FormData();

    formData.append("GroupName", data.groupName);
    formData.append("CourseId", data.courseId);
    formData.append("GroupCapacity", data.groupCapacity);

    try {
      await createCourseGroupApi(formData);
      toast.success("گروه دوره با موفقیت ایجاد شد");
      reset();
      navigate("/courseGroups");
    } catch (error) {
      toast.error(error?.response?.data?.message || "خطا در ثبت گروه جدید");
    }
  };

  const onError = () => {
    toast.error("لطفاً تمام فیلدهای الزامی را تکمیل کنید");
  };

  return (
    <Card>
      <CardHeader className="border-bottom">
        <CardTitle tag="h4">افزودن گروه دوره جدید</CardTitle>
      </CardHeader>

      <CardBody className="my-2 py-50">
        <Form onSubmit={handleSubmit(onSubmit, onError)}>
          <Row>
            <Col md="6" className="mb-1">
              <Label className="form-label" for="groupName">
                نام گروه <span className="text-danger">*</span>
              </Label>
              <Controller
                control={control}
                name="groupName"
                rules={{ required: "لطفاً نام گروه را وارد کنید" }}
                render={({ field }) => (
                  <Input
                    id="groupName"
                    placeholder="نام گروه"
                    invalid={Boolean(errors.groupName)}
                    {...field}
                  />
                )}
              />
              {errors.groupName && (
                <FormFeedback>{errors.groupName.message}</FormFeedback>
              )}
            </Col>

            <Col md="6" className="mb-1">
              <Label className="form-label" for="groupCapacity">
                ظرفیت گروه <span className="text-danger">*</span>
              </Label>
              <Controller
                control={control}
                name="groupCapacity"
                rules={{ required: "لطفاً ظرفیت گروه را وارد کنید" }}
                render={({ field }) => (
                  <Input
                    id="groupCapacity"
                    type="number"
                    placeholder="ظرفیت گروه"
                    invalid={Boolean(errors.groupCapacity)}
                    {...field}
                  />
                )}
              />
              {errors.groupCapacity && (
                <FormFeedback>{errors.groupCapacity.message}</FormFeedback>
              )}
            </Col>

            <Col md="6" className="mb-1">
              <Label className="form-label" for="courseId">
                انتخاب دوره <span className="text-danger">*</span>
              </Label>
              <Controller
                control={control}
                name="courseId"
                rules={{ required: "لطفاً دوره را انتخاب کنید" }}
                render={({ field }) => (
                  <Input
                    id="courseId"
                    type="select"
                    invalid={Boolean(errors.courseId)}
                    {...field}
                  >
                    <option value="">انتخاب کنید...</option>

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

            <Col xs="12" className="mt-2">
              <Button type="submit" className="me-1" color="primary">
                ثبت گروه
              </Button>
              <Button
                type="button"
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

export default AddCourseGroup;
