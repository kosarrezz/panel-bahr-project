// ** React Imports
import { useNavigate } from "react-router-dom";

// ** Reactstrap Imports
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

// ** Third Party Components
import { useForm, Controller } from "react-hook-form";
import toast from "react-hot-toast";

// ** Services
import { addDepartment } from "../../services/Department.Service/DepartmentService";

const defaultValues = {
  id: "",
  depName: "",
  buildingId: "",
};

const AddDepartment = () => {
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
      id: Number(data.id),
      depName: data.depName.trim(),
      buildingId: data.buildingId.trim(),
    };

    try {
      await addDepartment(payload);
      toast.success("دپارتمان با موفقیت ثبت شد");
      reset();
      navigate("/Department");
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "خطا در برقراری ارتباط با سرور"
      );
    }
  };

  const onError = () => {
    toast.error("لطفاً فیلدهای الزامی را به درستی تکمیل کنید");
  };

  return (
    <Card className="shadow-sm">
      <CardHeader className="border-bottom">
        <CardTitle tag="h4">افزودن دپارتمان جدید</CardTitle>
      </CardHeader>
      <CardBody className="my-2 py-50">
        <Form onSubmit={handleSubmit(onSubmit, onError)}>
          <Row>
            <Col md="6" className="mb-1">
              <Label className="form-label fw-semibold" for="id">
                شناسه عددی  <span className="text-danger">*</span>
              </Label>
              <Controller
                id="id"
                control={control}
                name="id"
                rules={{ required: "لطفاً شناسه را وارد کنید" }}
                render={({ field }) => (
                  <Input
                    type="number"
                    placeholder="مثال: 1"
                    invalid={Boolean(errors.id)}
                    {...field}
                  />
                )}
              />
              {errors.id && <FormFeedback>{errors.id.message}</FormFeedback>}
            </Col>

            <Col md="6" className="mb-1">
              <Label className="form-label fw-semibold" for="depName">
                نام دپارتمان <span className="text-danger">*</span>
              </Label>
              <Controller
                id="depName"
                control={control}
                name="depName"
                rules={{ required: "لطفاً نام دپارتمان را وارد کنید" }}
                render={({ field }) => (
                  <Input
                    placeholder="مثال: دپارتمان فرانت‌اند"
                    invalid={Boolean(errors.depName)}
                    {...field}
                  />
                )}
              />
              {errors.depName && (
                <FormFeedback>{errors.depName.message}</FormFeedback>
              )}
            </Col>

            <Col md="6" className="mb-1">
              <Label className="form-label fw-semibold" for="buildingId">
                شناسه ساختمان  <span className="text-danger">*</span>
              </Label>
              <Controller
                id="buildingId"
                control={control}
                name="buildingId"
                rules={{ required: "لطفاً شناسه ساختمان را وارد کنید" }}
                render={({ field }) => (
                  <Input
                    placeholder="شناسه رشته‌ای ساختمان"
                    invalid={Boolean(errors.buildingId)}
                    {...field}
                  />
                )}
              />
              {errors.buildingId && (
                <FormFeedback>{errors.buildingId.message}</FormFeedback>
              )}
            </Col>

            <Col xs="12" className="mt-2 pt-1 border-top d-flex gap-1 justify-content-end">
              <Button
                type="button"
                color="secondary"
                outline
                onClick={() => navigate("/Department")}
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
                  "ثبت دپارتمان"
                )}
              </Button>
            </Col>
          </Row>
        </Form>
      </CardBody>
    </Card>
  );
};

export default AddDepartment;
