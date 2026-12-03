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
import { useEffect } from "react";
import { createCourseLevel } from "../../services/CourseLevelService/CourseLevelService";
import { getcourseLevel } from "../../services/CourseLevelService/CourseLevelService";
import { useNavigate } from "react-router-dom";

const defaultValues = {
  levelName: "",
  id: crypto.randomUUID(),
};

const AddCourseLevel = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const courseRes = await getcourseLevel();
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
    const levelData = {
      id: data.id,
      levelName: data.levelName,
    };

    try {
      await createCourseLevel(levelData);
      toast.success(" سطح دوره با موفقیت  اضافه شد");
      reset({
        levelName: "",
        id: crypto.randomUUID(),
      });
      navigate("/courseLevel");
    } catch (error) {
      toast.error(error?.response?.data?.message || "خطا در ثبت سطح دوره");
    }
  };

  const onError = (formErrors) => {
    toast.error("لطفاً تمام فیلدهای الزامی را به درستی تکمیل کنید");
  };

  return (
    <Card>
      <CardHeader className="border-bottom">
        <CardTitle tag="h4">افزودن سطح دوره</CardTitle>
      </CardHeader>
      <CardBody className="my-2 py-50">
        <Form onSubmit={handleSubmit(onSubmit, onError)}>
          <Row>
            <Col md="6" className="mb-1">
              <Label className="form-label" for="levelName">
                نام سطح دوره <span className="text-danger">*</span>
              </Label>
              <Controller
                id="levelName"
                control={control}
                name="levelName"
                rules={{ required: "لطفاً نام سطح را وارد کنید" }}
                render={({ field }) => (
                  <Input
                    type="text"
                    placeholder="مثال: مقدماتی، متوسط، دشوار..."
                    invalid={!!errors.levelName}
                    {...field}
                  />
                )}
              />
              {errors.levelName && (
                <FormFeedback>{errors.levelName.message}</FormFeedback>
              )}
            </Col>

            <Col md="6" className="mb-1">
              <Label className="form-label" for="id">
                شناسه یکتا (UUID) <span className="text-danger">*</span>
              </Label>
              <Controller
                id="id"
                control={control}
                name="id"
                rules={{
                  required: "لطفاً شناسه را وارد کنید",
                }}
                render={({ field }) => (
                  <Input
                    type="text"
                    dir="ltr"
                    placeholder="xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx"
                    invalid={!!errors.id}
                    {...field}
                  />
                )}
              />
              {errors.id && <FormFeedback>{errors.id.message}</FormFeedback>}
            </Col>

            <Col xs="12" className="mt-2">
              <Button type="submit" className="me-1" color="primary">
                ثبت سطح دوره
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

export default AddCourseLevel;
