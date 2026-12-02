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
import { AddTerms } from "../../services/Term.services/TermServices";
import { getDepartments } from "../../services/Department.Service/DepartmentService";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const defaultValues = {
  termName: "",
  departmentId: "",
  startDate: "",
  endDate: "",
};

const AddTerm = () => {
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
      termName: data.termName.trim(),
      departmentId: Number(data.departmentId),
      startDate: data.startDate,
      endDate: data.endDate,
    };

    try {
      const res = await AddTerms(payload);
      if (res?.success) {
        toast.success(res.message || "ترم با موفقیت ثبت شد");
        reset();
        navigate("/Term");
      } else {
        toast.error("خطا در ثبت ترم");
      }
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
        <CardTitle tag="h4">افزودن ترم جدید</CardTitle>
      </CardHeader>
      <CardBody className="my-2 py-50">
        <Form onSubmit={handleSubmit(onSubmit, onError)}>
          <Row>
            <Col md="6" className="mb-1">
              <Label className="form-label fw-semibold" for="termName">
                نام ترم <span className="text-danger">*</span>
              </Label>
              <Controller
                id="termName"
                control={control}
                name="termName"
                rules={{ required: "لطفاً نام ترم را وارد کنید" }}
                render={({ field }) => (
                  <Input
                    placeholder="مثال: ترم بهاری "
                    invalid={Boolean(errors.termName)}
                    {...field}
                  />
                )}
              />
              {errors.termName && (
                <FormFeedback>{errors.termName.message}</FormFeedback>
              )}
            </Col>

            <Col md="6" className="mb-1">
              <Label className="form-label fw-semibold" for="departmentId">
                انتخاب دپارتمان <span className="text-danger">*</span>
              </Label>
              <Controller
                id="departmentId"
                control={control}
                name="departmentId"
                rules={{ required: "لطفاً دپارتمان را انتخاب کنید" }}
                render={({ field }) => (
                  <Input
                    type="select"
                    invalid={Boolean(errors.departmentId)}
                    {...field}
                  >
                    <option value="">انتخاب کنید...</option>
                    {departmentList?.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.depName || item.departmentName || item.name}
                      </option>
                    ))}
                  </Input>
                )}
              />
              {errors.departmentId && (
                <FormFeedback>{errors.departmentId.message}</FormFeedback>
              )}
            </Col>

            <Col md="6" className="mb-1">
              <Label className="form-label fw-semibold" for="startDate">
                تاریخ شروع<span className="text-danger">*</span>
              </Label>
              <Controller
                id="startDate"
                control={control}
                name="startDate"
                rules={{ required: "لطفاً  تاریخ شروع را وارد کنید" }}
                render={({ field }) => (
                  <Input
                    type="date"
                    placeholder="... "
                    invalid={Boolean(errors.startDate)}
                    {...field}
                  />
                )}
              />
              {errors.startDate && (
                <FormFeedback>{errors.startDate.message}</FormFeedback>
              )}
            </Col>

            <Col md="6" className="mb-1">
              <Label className="form-label fw-semibold" for="endDate">
                تاریخ پایان <span className="text-danger">*</span>
              </Label>
              <Controller
                id="endDate"
                control={control}
                name="endDate"
                rules={{ required: "لطفاً تاریخ پایان را وارد کنید" }}
                render={({ field }) => (
                  <Input
                    type="date"
                    placeholder="..."
                    invalid={Boolean(errors.endDate)}
                    {...field}
                  />
                )}
              />
              {errors.endDate && (
                <FormFeedback>{errors.endDate.message}</FormFeedback>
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
                  "ثبت ترم"
                )}
              </Button>
            </Col>
          </Row>
        </Form>
      </CardBody>
    </Card>
  );
};

export default AddTerm;
