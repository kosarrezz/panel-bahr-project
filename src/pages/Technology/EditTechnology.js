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
  getTechnologies,
  updateTechnologies,
} from "../../services/Technology/TechnologyServices";

import toast from "react-hot-toast";

const EditTechnology = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      id,
      techName: "",
      parentId: "",
      describe: "",
      iconAddress: "",
    },
  });

  useEffect(() => {
    const fetchTerm = async () => {
      try {
        const res = await getTechnologies();
        const list = Array.isArray(res) ? res : res?.data || [];

        const currentTechnology = list.find(
          (item) => String(item.id) === String(id),
        );

        if (currentTechnology) {
          reset({
            techName: currentTechnology.techName || "",
            parentId: currentTechnology.parentId || "",
            describe: currentTechnology.describe || "",
            iconAddress: currentTechnology.iconAddress || "",
          });
        } else {
          toast.error("تکنولوژی مورد نظر یافت نشد");
          navigate("/Technology");
        }
      } catch (error) {
        toast.error("دریافت اطلاعات تکنولوژی انجام نشد");
      } finally {
        setLoading(false);
      }
    };

    fetchTerm();
  }, [id, reset, navigate]);

  const onSubmit = async (data) => {
    const payload = {
      id: Number(id),
      techName: data.techName,
      describe: data.describe,
      iconAddress: data.iconAddress,
      parentId: data.parentId ? Number(data.parentId) : 0,
    };

    try {
      await updateTechnologies(payload);
      toast.success("تغییرات تکنولوژی با موفقیت ثبت شد");
      navigate("/Technology");
    } catch (error) {
      toast.error("ثبت تغییرات تکنولوژی انجام نشد");
    }
  };

  if (loading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center gap-2"
        style={{ minHeight: "300px" }}
      >
        <Spinner color="primary" />
        <span className="text-muted">در حال بارگذاری اطلاعات تکنولوژی...</span>
      </div>
    );
  }

  return (
    <div className="content-body">
      <Card className="shadow-sm">
        <CardBody className="p-2 p-md-3">
          <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-1 mb-2 pb-2 border-bottom">
            <div>
              <h4 className="  text-primary mb-50 ">ویرایش تکنولوژی</h4>
              <span className="text-muted small">شناسه تکنولوژی: {id}</span>
            </div>
          </div>

          <Form onSubmit={handleSubmit(onSubmit)}>
            <Row>
              <Col md="6">
                <FormGroup className="mb-2">
                  <Label for="techName" className="fw-semibold">
                    نام تکنولوژی
                  </Label>
                  <Controller
                    name="techName"
                    control={control}
                    rules={{ required: "نام تکنولوژی الزامی است" }}
                    render={({ field }) => (
                      <Input
                        {...field}
                        id="techName"
                        placeholder="نام تکنولوژی را وارد کنید"
                        invalid={Boolean(errors.techName)}
                      />
                    )}
                  />
                  {errors.techName && (
                    <small className="text-danger d-block mt-50">
                      {errors.techName.message}
                    </small>
                  )}
                </FormGroup>
              </Col>

              <Col md="6">
                <FormGroup className="mb-2">
                  <Label for="iconAddress" className="fw-semibold">
                    لینک / آدرس آیکون
                  </Label>
                  <Controller
                    name="iconAddress"
                    control={control}
                    rules={{ required: "لینک آیکون  الزامی است" }}
                    render={({ field }) => (
                      <Input
                        {...field}
                        id="iconAddress"
                        placeholder="https://..."
                        invalid={Boolean(errors.iconAddress)}
                      />
                    )}
                  />
                  {errors.iconAddress && (
                    <small className="text-danger d-block mt-50">
                      {errors.iconAddress.message}
                    </small>
                  )}
                </FormGroup>
              </Col>

              <Col md="12">
                <FormGroup className="mb-2">
                  <Label for="describe" className="fw-semibold">
                    توضیحات تکنولوژی
                  </Label>
                  <Controller
                    name="describe"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        type="textarea"
                        rows="4"
                        id="describe"
                        placeholder="توضیحات مربوط به این تکنولوژی را وارد کنید..."
                      />
                    )}
                  />
                </FormGroup>
              </Col>
            </Row>

            <div className="d-flex flex-wrap justify-content-end gap-1 mt-2 pt-2 border-top">
              <Button
                color="secondary"
                outline
                type="button"
                onClick={() => navigate("/Technology")}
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

export default EditTechnology;
