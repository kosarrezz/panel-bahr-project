import { useParams, useNavigate } from "react-router-dom";
import {
  Spinner,
  Card,
  CardBody,
  Row,
  Col,
  Form,
  FormGroup,
  Label,
  Input,
  Button,
} from "reactstrap";
import { useForm, Controller } from "react-hook-form";
import { useEffect, useState } from "react";
import {
  getDepartmentById,
  updateDepartment,
} from "../../services/Department.Service/DepartmentService";
import { getBuildingListApi } from "../../services/buildingService/buildingService";
import toast from "react-hot-toast";

const EditDepartment = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [buildings, setBuildings] = useState([]);
  const navigate = useNavigate();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      buildingId: "",
      managerId: "",
    },
  });

  useEffect(() => {
    let ignore = false;

    const fetchData = async () => {
      try {
        const [departmentRes, buildingRes] = await Promise.all([
          getDepartmentById(id),
          getBuildingListApi(),
        ]);

        if (ignore) return;

        const rawBuildings = Array.isArray(buildingRes)
          ? buildingRes
          : Array.isArray(buildingRes?.data)
          ? buildingRes.data
          : [];

        const currentBuildingId = String(departmentRes?.buildingId ?? "");

        let finalBuildings = [...rawBuildings];
        if (
          currentBuildingId &&
          !finalBuildings.some(
            (b) => String(b.id || b.buildingId) === currentBuildingId,
          )
        ) {
          finalBuildings.unshift({
            id: currentBuildingId,
            buildingName: "ساختمان فعلی",
            workDate: "",
          });
        }

        setBuildings(finalBuildings);

        reset({
          name: departmentRes?.name || "",
          managerId:
            departmentRes?.managerId === null ||
            departmentRes?.managerId === undefined ||
            departmentRes?.managerId === "null"
              ? ""
              : departmentRes.managerId,
          buildingId: currentBuildingId,
        });
      } catch (error) {
        if (!ignore) {
          toast.error("دریافت اطلاعات دپارتمان یا ساختمان‌ها انجام نشد");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      ignore = true;
    };
  }, [id, reset]);

  const onSubmit = async (data) => {
    const payload = {
      id: Number(id),
      name: data.name.trim(),
      managerId: data.managerId === "" ? null : Number(data.managerId),
      buildingId: data.buildingId,
    };

    try {
      await updateDepartment(payload);
      toast.success("تغییرات دپارتمان با موفقیت ثبت شد");
      navigate("/Department");
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "ثبت تغییرات دپارتمان انجام نشد",
      );
    }
  };

  if (loading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center gap-2"
        style={{ minHeight: "300px" }}
      >
        <Spinner color="primary" />
        <span className="text-muted">در حال بارگذاری اطلاعات دپارتمان...</span>
      </div>
    );
  }

  return (
    <div className="content-body">
      <Card className="shadow-sm">
        <CardBody className="p-2 p-md-3">
          <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-1 mb-2 pb-2 border-bottom">
            <div>
              <h4 className="text-primary mb-50">ویرایش دپارتمان</h4>
              <span className="text-muted small">شناسه دپارتمان: {id}</span>
            </div>
          </div>

          <Form onSubmit={handleSubmit(onSubmit)}>
            <Row>
              <Col md="6">
                <FormGroup className="mb-2">
                  <Label for="name" className="fw-semibold">
                    نام دپارتمان <span className="text-danger">*</span>
                  </Label>
                  <Controller
                    name="name"
                    control={control}
                    rules={{
                      required: "نام دپارتمان الزامی است",
                      validate: (value) =>
                        value.trim().length > 0 ||
                        "نام دپارتمان نمی‌تواند خالی باشد",
                    }}
                    render={({ field }) => (
                      <Input
                        {...field}
                        id="name"
                        placeholder="نام دپارتمان را وارد کنید"
                        invalid={Boolean(errors.name)}
                      />
                    )}
                  />
                  {errors.name && (
                    <small className="text-danger d-block mt-50">
                      {errors.name.message}
                    </small>
                  )}
                </FormGroup>
              </Col>

              <Col md="6">
                <FormGroup className="mb-2">
                  <Label for="buildingId" className="fw-semibold">
                    ساختمان <span className="text-danger">*</span>
                  </Label>
                  <Controller
                    name="buildingId"
                    control={control}
                    rules={{ required: "انتخاب ساختمان الزامی است" }}
                    render={({ field }) => (
                      <Input
                        {...field}
                        id="buildingId"
                        type="select"
                        invalid={Boolean(errors.buildingId)}
                      >
                        <option value="" disabled>
                          {buildings.length > 0
                            ? "ساختمان مورد نظر را انتخاب کنید"
                            : "ساختمانی دریافت نشد"}
                        </option>
                        {buildings.map((b) => {
                          const bId = String(b.id || b.buildingId);
                          const title =
                            b.buildingName ||
                            b.name ||
                            b.workDate ||
                            `ساختمان (${bId.slice(0, 8)}...)`;
                          return (
                            <option key={bId} value={bId}>
                              {title}
                            </option>
                          );
                        })}
                      </Input>
                    )}
                  />
                  {errors.buildingId && (
                    <small className="text-danger d-block mt-50">
                      {errors.buildingId.message}
                    </small>
                  )}
                </FormGroup>
              </Col>
            </Row>

            <div className="d-flex flex-wrap justify-content-end gap-1 mt-2 pt-2 border-top">
              <Button
                color="secondary"
                outline
                type="button"
                onClick={() => navigate("/Department")}
                disabled={isSubmitting}
              >
                انصراف
              </Button>
              <Button color="primary" type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Spinner size="sm" className="me-50" />
                    در حال ذخیره...
                  </>
                ) : (
                  "ذخیره تغییرات"
                )}
              </Button>
            </div>
          </Form>
        </CardBody>
      </Card>
    </div>
  );
};

export default EditDepartment;
