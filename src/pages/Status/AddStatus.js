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
  Spinner,
} from "reactstrap";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { addStatusApi } from "../../services/StatusServices/StatusServices";

const AddStatus = () => {
  const navigate = useNavigate();

  const {
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      statusName: "",
      describe: "",
      statusNumber: "",
    },
    mode: "onChange",
  });

  const onSubmit = async (data) => {
    const payload = {
      statusName: data.statusName.trim(),
      describe: data.describe.trim(),
      statusNumber: Number(data.statusNumber),
    };

    try {
      const response = await addStatusApi(payload);

      if (response?.success) {
        toast.success(response.message || "وضعیت با موفقیت ثبت شد");
        reset();
        navigate("/Status");
      } else {
        toast.error(response?.message || "ثبت وضعیت انجام نشد");
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "خطا در برقراری ارتباط با سرور",
      );
    }
  };

  const onError = () => {
    toast.error("لطفاً فیلدها را به‌درستی تکمیل کنید");
  };

  return (
    <Card className="shadow-sm">
      <CardHeader className="border-bottom">
        <CardTitle tag="h4">افزودن وضعیت</CardTitle>
      </CardHeader>

      <CardBody className="my-2 py-50">
        <Form onSubmit={handleSubmit(onSubmit, onError)}>
          <Row>
            <Col md="6" className="mb-1">
              <Label for="statusName" className="form-label fw-semibold">
                نام وضعیت <span className="text-danger">*</span>
              </Label>

              <Controller
                name="statusName"
                control={control}
                rules={{ required: "نام وضعیت را وارد کنید" }}
                render={({ field }) => (
                  <Input
                    id="statusName"
                    invalid={Boolean(errors.statusName)}
                    {...field}
                  />
                )}
              />

              {errors.statusName && (
                <FormFeedback>{errors.statusName.message}</FormFeedback>
              )}
            </Col>

            <Col md="6" className="mb-1">
              <Label for="statusNumber" className="form-label fw-semibold">
                شماره وضعیت <span className="text-danger">*</span>
              </Label>

              <Controller
                name="statusNumber"
                control={control}
                rules={{
                  required: "شماره وضعیت را وارد کنید",
                  validate: (value) =>
                    Number.isInteger(Number(value)) ||
                    "شماره وضعیت باید عدد صحیح باشد",
                }}
                render={({ field }) => (
                  <Input
                    id="statusNumber"
                    type="number"
                    step="1"
                    invalid={Boolean(errors.statusNumber)}
                    {...field}
                  />
                )}
              />

              {errors.statusNumber && (
                <FormFeedback>{errors.statusNumber.message}</FormFeedback>
              )}
            </Col>

            <Col xs="12" className="mb-1">
              <Label for="describe" className="form-label fw-semibold">
                توضیحات <span className="text-danger">*</span>
              </Label>

              <Controller
                name="describe"
                control={control}
                rules={{ required: "توضیحات را وارد کنید" }}
                render={({ field }) => (
                  <Input
                    id="describe"
                    type="textarea"
                    rows="4"
                    invalid={Boolean(errors.describe)}
                    {...field}
                  />
                )}
              />

              {errors.describe && (
                <FormFeedback>{errors.describe.message}</FormFeedback>
              )}
            </Col>

            <Col
              xs="12"
              className="mt-2 pt-1 border-top d-flex gap-1 justify-content-end"
            >
              <Button
                type="button"
                color="secondary"
                outline
                onClick={() => navigate("/Status")}
                disabled={isSubmitting}
              >
                انصراف
              </Button>

              <Button type="submit" color="primary" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Spinner size="sm" className="me-50" />
                    در حال ثبت...
                  </>
                ) : (
                  "ثبت وضعیت"
                )}
              </Button>
            </Col>
          </Row>
        </Form>
      </CardBody>
    </Card>
  );
};

export default AddStatus;
