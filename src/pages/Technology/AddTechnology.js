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
import { AddTechnologys } from "../../services/Technology/TechnologyServices";
import { getDepartments } from "../../services/Department.Service/DepartmentService";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const defaultValues = {
  techName: "",
  describe: "",
  iconAddress: "",
  parentId: 0,
};

const AddTechnology = () => {
  const navigate = useNavigate();
  const [departmentList, setDepartmentList] = useState([]);
  useEffect(() => {
    const fetchDepartments = async () => {
      const res = await getDepartments();
      if (res) {
        setDepartmentList(res);
      }
    };
    fetchDepartments();
  }, []);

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
      techName: data.techName.trim(),
      describe: data.describe.trim(),
      iconAddress: data.iconAddress.trim(),
      parentId: Number(data.parentId) || 0,
    };

    try {
      const res = await AddTechnologys(payload);
      if (res) {
        toast.success("تکنولوژی با موفقیت ثبت شد");
        reset();
        navigate("/Technology");
      } else {
        toast.error("خطا در ثبت تکنولوژی");
      }
    } catch (error) {
      toast.error("خطا در برقراری ارتباط با سرور");
    }
  };
  const onError = () => {
    toast.error("لطفاً فیلدهای الزامی را به درستی تکمیل کنید");
  };

  return (
    <Card className="shadow-sm">
      <CardHeader className="border-bottom">
        <CardTitle tag="h4">افزودن تکنولوژی جدید</CardTitle>
      </CardHeader>
      <CardBody className="my-2 py-50">
        <Form onSubmit={handleSubmit(onSubmit, onError)}>
          <Row>
            <Col md="6" className="mb-1">
              <Label className="form-label fw-semibold" for="techName">
                نام تکنولوژی <span className="text-danger">*</span>
              </Label>
              <Controller
                id="techName"
                control={control}
                name="techName"
                rules={{ required: "لطفاً نام تکنولوژی را وارد کنید" }}
                render={({ field }) => (
                  <Input
                    placeholder="مثال: ری اکت  "
                    invalid={Boolean(errors.techName)}
                    {...field}
                  />
                )}
              />
              {errors.techName && (
                <FormFeedback>{errors.techName.message}</FormFeedback>
              )}
            </Col>
            <Col md="6" className="mb-1">
              <Label className="form-label fw-semibold" for="iconAddress">
                آیکون تکنولوژی <span className="text-danger">*</span>
              </Label>
              <Controller
                id="iconAddress"
                control={control}
                name="iconAddress"
                rules={{ required: "لطفاً آیکون تکنولوژی را وارد کنید" }}
                render={({ field }) => (
                  <Input
                    placeholder="مثال: ... "
                    invalid={Boolean(errors.iconAddress)}
                    {...field}
                  />
                )}
              />
              {errors.iconAddress && (
                <FormFeedback>{errors.iconAddress.message}</FormFeedback>
              )}
            </Col>
            <Col md="6" className="mb-1">
              <Label className="form-label fw-semibold" for="parentId">
                شناسه والد <span className="text-danger">*</span>
              </Label>
              <Controller
                id="parentId"
                control={control}
                name="parentId"
                rules={{ required: "لطفاً شناسه والد را وارد کنید" }}
                render={({ field }) => (
                  <Input
                    placeholder="..."
                    type="number"
                    invalid={Boolean(errors.parentId)}
                    {...field}
                  />
                )}
              />
              {errors.parentId && (
                <FormFeedback>{errors.parentId.message}</FormFeedback>
              )}
            </Col>
            <Col md="6" className="mb-1">
              <Label className="form-label fw-semibold" for="describe">
                توضیحات<span className="text-danger">*</span>
              </Label>
              <Controller
                id="describe"
                control={control}
                name="describe"
                rules={{ required: "لطفاً توضیحات  را وارد کنید" }}
                render={({ field }) => (
                  <Input
                    placeholder=".... "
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
                onClick={() => navigate("/Term")}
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
                  "ثبت تکنولوژی"
                )}
              </Button>
            </Col>
          </Row>
        </Form>
      </CardBody>
    </Card>
  );
};

export default AddTechnology;
