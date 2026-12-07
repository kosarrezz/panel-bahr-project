import { useNavigate } from "react-router-dom";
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
import { useForm, Controller } from "react-hook-form";
import toast from "react-hot-toast";
import { createAssistanceWorkApi } from "../../services/AssistanceWork/AssistanceWork";

const defaultValues = {
  worktitle: "",
  workDescribe: "",
  assistanceId: "",
  workDate: "",
};

const AddAssistanceWork = () => {
  const navigate = useNavigate();

  const {
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues,
    mode: "onChange",
  });

  const onSubmit = async (data) => {
    const payload = {
      worktitle: data.worktitle.trim(),
      workDescribe: data.workDescribe.trim(),
      assistanceId: data.assistanceId.trim(),
      workDate: new Date(data.workDate).toISOString(),
    };

    try {
      await createAssistanceWorkApi(payload);
      toast.success("تسک با موفقیت ثبت شد");
      reset();
      navigate("/AssistanceWork");
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "خطا در برقراری ارتباط با سرور",
      );
    }
  };

  const onError = () => {
    toast.error("لطفاً فیلدهای الزامی را به درستی تکمیل کنید");
  };

  return (
    <Card className="shadow-sm">
      <CardHeader className="border-bottom">
        <CardTitle tag="h4">افزودن تسک دستیار جدید</CardTitle>
      </CardHeader>
      <CardBody className="my-2 py-50">
        <Form onSubmit={handleSubmit(onSubmit, onError)}>
          <Row>
            <Col md="6" className="mb-1">
              <Label className="form-label fw-semibold" for="worktitle">
                عنوان تسک <span className="text-danger">*</span>
              </Label>
              <Controller
                id="worktitle"
                control={control}
                name="worktitle"
                rules={{ required: "لطفاً عنوان تسک را وارد کنید" }}
                render={({ field }) => (
                  <Input
                    placeholder="مثال: بررسی تمرین‌ها"
                    invalid={Boolean(errors.worktitle)}
                    {...field}
                  />
                )}
              />
              {errors.worktitle && (
                <FormFeedback>{errors.worktitle.message}</FormFeedback>
              )}
            </Col>

            <Col md="6" className="mb-1">
              <Label className="form-label fw-semibold" for="assistanceId">
                شناسه دستیار <span className="text-danger">*</span>
              </Label>
              <Controller
                id="assistanceId"
                control={control}
                name="assistanceId"
                rules={{ required: "لطفاً شناسه دستیار را وارد کنید" }}
                render={({ field }) => (
                  <Input
                    placeholder="شناسه دستیار"
                    invalid={Boolean(errors.assistanceId)}
                    {...field}
                  />
                )}
              />
              {errors.assistanceId && (
                <FormFeedback>{errors.assistanceId.message}</FormFeedback>
              )}
            </Col>

            <Col md="6" className="mb-1">
              <Label className="form-label fw-semibold" for="workDate">
                تاریخ انجام <span className="text-danger">*</span>
              </Label>
              <Controller
                id="workDate"
                control={control}
                name="workDate"
                rules={{ required: "لطفاً تاریخ انجام را انتخاب کنید" }}
                render={({ field }) => (
                  <Input
                    type="date"
                    invalid={Boolean(errors.workDate)}
                    {...field}
                  />
                )}
              />
              {errors.workDate && (
                <FormFeedback>{errors.workDate.message}</FormFeedback>
              )}
            </Col>

            <Col md="12" className="mb-1">
              <Label className="form-label fw-semibold" for="workDescribe">
                توضیحات تسک <span className="text-danger">*</span>
              </Label>
              <Controller
                id="workDescribe"
                control={control}
                name="workDescribe"
                rules={{ required: "لطفاً توضیحات تسک را وارد کنید" }}
                render={({ field }) => (
                  <Input
                    type="textarea"
                    rows="4"
                    placeholder="توضیحات کامل تسک"
                    invalid={Boolean(errors.workDescribe)}
                    {...field}
                  />
                )}
              />
              {errors.workDescribe && (
                <FormFeedback>{errors.workDescribe.message}</FormFeedback>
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
                onClick={() => navigate("/AssistanceWork")}
                disabled={isSubmitting}
              >
                انصراف
              </Button>
              <Button color="primary" type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Spinner size="sm" className="me-50" />
                    در حال ثبت...
                  </>
                ) : (
                  "ثبت تسک"
                )}
              </Button>
            </Col>
          </Row>
        </Form>
      </CardBody>
    </Card>
  );
};

export default AddAssistanceWork;
