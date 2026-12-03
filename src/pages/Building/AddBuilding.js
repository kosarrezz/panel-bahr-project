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
} from "reactstrap";

// ** Third Party Components
import { useForm, Controller } from "react-hook-form";
import toast from "react-hot-toast";

// ** Services
import { createBuildingApi } from "../../services/buildingService/buildingService";

import { useNavigate } from "react-router-dom";

const defaultValues = {
  buildingName: "",
  floor: "",
  latitude: "",
  longitude: "",
};

const AddBuilding = () => {
  // ** States
  const navigate = useNavigate();

  // ** Hooks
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
    const buildingData = {
      buildingName: data.buildingName,
      floor: Number(data.floor),
      latitude: String(data.latitude),
      longitude: String(data.longitude),
    };

    try {
      const result = await createBuildingApi(buildingData);
      if (result?.success) {
        toast.success(result?.message || "ساختمان با موفقیت ایجاد شد");
        reset();
        navigate("/building");
      } else {
        toast.error(result?.message || "خطا در ثبت ساختمان");
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "خطا در برقراری ارتباط با سرور",
      );
    }
  };

  const onError = (formErrors) => {
    toast.error("لطفاً تمام فیلدهای الزامی را به درستی تکمیل کنید");
  };

  return (
    <Card>
      <CardHeader className="border-bottom">
        <CardTitle tag="h4">افزودن ساختمان جدید</CardTitle>
      </CardHeader>
      <CardBody className="my-2 py-50">
        <Form onSubmit={handleSubmit(onSubmit, onError)}>
          <Row>
            <Col md="6" className="mb-1">
              <Label className="form-label" for="buildingName">
                نام ساختمان <span className="text-danger">*</span>
              </Label>
              <Controller
                id="buildingName"
                control={control}
                name="buildingName"
                rules={{ required: "لطفاً نام ساختمان را وارد کنید" }}
                render={({ field }) => (
                  <Input
                    placeholder="نام ساختمان"
                    invalid={errors.buildingName && true}
                    {...field}
                  />
                )}
              />
              {errors.buildingName && (
                <FormFeedback>{errors.buildingName.message}</FormFeedback>
              )}
            </Col>

            <Col md="6" className="mb-1">
              <Label className="form-label" for="floor">
                تعداد طبقات <span className="text-danger">*</span>
              </Label>
              <Controller
                id="floor"
                control={control}
                name="floor"
                rules={{ required: "لطفاً  تعداد طبقات ساختمان را وارد کنید" }}
                render={({ field }) => (
                  <Input
                    type="number"
                    placeholder="مثال: 5"
                    invalid={errors.floor && true}
                    {...field}
                  />
                )}
              />
              {errors.floor && (
                <FormFeedback>{errors.floor.message}</FormFeedback>
              )}
            </Col>

            <Col md="6" className="mb-1">
              <Label className="form-label" for="latitude">
                عرض جغرافیایی <span className="text-danger">*</span>
              </Label>
              <Controller
                id="latitude"
                control={control}
                name="latitude"
                rules={{ required: "لطفاً  عرض جغرافیایی را وارد کنید" }}
                render={({ field }) => (
                  <Input
                    type="number"
                    step="any"
                    placeholder=" عرض جغرافیایی "
                    invalid={errors.latitude && true}
                    {...field}
                  />
                )}
              />
              {errors.latitude && (
                <FormFeedback>{errors.latitude.message}</FormFeedback>
              )}
            </Col>

            <Col md="6" className="mb-1">
              <Label className="form-label" for="longitude">
                طول جغرافیایی <span className="text-danger">*</span>
              </Label>
              <Controller
                id="longitude"
                control={control}
                name="longitude"
                rules={{ required: "لطفاً  طول جغرافیایی را وارد کنید" }}
                render={({ field }) => (
                  <Input
                    type="number"
                    step="any"
                    placeholder=" طول جغرافیایی "
                    invalid={errors.longitude && true}
                    {...field}
                  />
                )}
              />
              {errors.longitude && (
                <FormFeedback>{errors.longitude.message}</FormFeedback>
              )}
            </Col>

            <Col xs="12" className="mt-2">
              <Button type="submit" className="me-1" color="primary">
                {" "}
                ثبت ساختمان{" "}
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

export default AddBuilding;
