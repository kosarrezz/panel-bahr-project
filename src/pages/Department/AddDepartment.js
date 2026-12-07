import { useEffect, useState } from "react";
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

import { addDepartment } from "../../services/Department.Service/DepartmentService";
import { getBuildingListApi } from "../../services/buildingService/buildingService";

const defaultValues = {
  id: "",
  depName: "",
  buildingId: "",
};

const AddDepartment = () => {
  const navigate = useNavigate();
  const [buildings, setBuildings] = useState([]);
  const [loadingBuildings, setLoadingBuildings] = useState(true);

  const {
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues,
    mode: "onChange",
  });

  useEffect(() => {
    let ignore = false;

    const fetchBuildings = async () => {
      setLoadingBuildings(true);

      try {
        const response = await getBuildingListApi();

        if (ignore) return;

        const list = Array.isArray(response)
          ? response
          : response?.buildingDtos || response?.listBuilding || [];

        setBuildings(list);
      } catch (error) {
        if (!ignore) {
          toast.error(
            error?.response?.data?.message ||
              "دریافت لیست ساختمان‌ها انجام نشد",
          );
          setBuildings([]);
        }
      } finally {
        if (!ignore) setLoadingBuildings(false);
      }
    };

    fetchBuildings();

    return () => {
      ignore = true;
    };
  }, []);

  const onSubmit = async (data) => {
    const payload = {
      id: Number(data.id),
      depName: data.depName.trim(),
      buildingId: data.buildingId,
    };

    try {
      await addDepartment(payload);
      toast.success("دپارتمان با موفقیت ثبت شد");
      navigate("/Department");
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
        <CardTitle tag="h4">افزودن دپارتمان جدید</CardTitle>
      </CardHeader>

      <CardBody className="my-2 py-50">
        <Form onSubmit={handleSubmit(onSubmit, onError)}>
          <Row>
            <Col md="6" className="mb-1">
              <Label className="form-label fw-semibold" for="id">
                شناسه عددی <span className="text-danger">*</span>
              </Label>
              <Controller
                control={control}
                name="id"
                rules={{
                  required: "لطفاً شناسه را وارد کنید",
                  valueAsNumber: true,
                }}
                render={({ field }) => (
                  <Input
                    {...field}
                    id="id"
                    type="number"
                    placeholder="مثال: 1"
                    invalid={Boolean(errors.id)}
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
                control={control}
                name="depName"
                rules={{
                  required: "لطفاً نام دپارتمان را وارد کنید",
                  validate: (value) =>
                    value.trim().length > 0 ||
                    "نام دپارتمان نمی‌تواند خالی باشد",
                }}
                render={({ field }) => (
                  <Input
                    {...field}
                    id="depName"
                    placeholder="مثال: دپارتمان فرانت‌اند"
                    invalid={Boolean(errors.depName)}
                  />
                )}
              />
              {errors.depName && (
                <FormFeedback>{errors.depName.message}</FormFeedback>
              )}
            </Col>

            <Col md="6" className="mb-1">
              <Label className="form-label fw-semibold" for="buildingId">
                ساختمان <span className="text-danger">*</span>
              </Label>
              <Controller
                control={control}
                name="buildingId"
                rules={{ required: "لطفاً ساختمان را انتخاب کنید" }}
                render={({ field }) => (
                  <Input
                    {...field}
                    id="buildingId"
                    type="select"
                    invalid={Boolean(errors.buildingId)}
                    disabled={loadingBuildings || buildings.length === 0}
                  >
                    <option value="">
                      {loadingBuildings
                        ? "در حال دریافت لیست ساختمان‌ها..."
                        : buildings.length
                        ? "ساختمان را انتخاب کنید"
                        : "ساختمانی دریافت نشد"}
                    </option>
                    {buildings.map((building) => {
                      const buildingId = building?.id || building?.buildingId;
                      const buildingName =
                        building?.buildingName ||
                        building?.name ||
                        `ساختمان ${buildingId}`;

                      if (!buildingId) return null;

                      return (
                        <option
                          key={String(buildingId)}
                          value={String(buildingId)}
                        >
                          {buildingName}
                        </option>
                      );
                    })}
                  </Input>
                )}
              />
              {errors.buildingId && (
                <FormFeedback>{errors.buildingId.message}</FormFeedback>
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
                onClick={() => navigate("/Department")}
                disabled={isSubmitting}
              >
                انصراف
              </Button>

              <Button
                color="primary"
                type="submit"
                disabled={isSubmitting || loadingBuildings || !buildings.length}
              >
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
