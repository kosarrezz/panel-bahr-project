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
  getTerm,
  updateTerm,
} from "../../services/Term.services/TermServices";

import toast from "react-hot-toast";

const EditTerm = () => {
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
      termName: "",
      startDate: "",
      endDate: "",
      expire: false,
    },
  });


  useEffect(() => {
    const fetchTerm = async () => {
      try {
        const res = await getTerm();
    const list = Array.isArray(res) ? res : (res?.data || []);

const currentTerm = list.find(item => String(item.id) === String(id)); 

   if (currentTerm) {

               reset({
            termName: currentTerm.termName || "",
            startDate: currentTerm.startDate ? currentTerm.startDate.slice(0, 10) : "",
            endDate: currentTerm.endDate ? currentTerm.endDate.slice(0, 10) : "",
            expire: Boolean(currentTerm.expire),
          });
   
        } else {
          toast.error("ترم مورد نظر یافت نشد");
          navigate("/Term");
        }
      } catch (error) {
        toast.error("دریافت اطلاعات ترم انجام نشد");
      } finally {
        setLoading(false);
      }
    };

    fetchTerm();
  }, [id, reset, navigate]);


  const onSubmit = async (data) => {
    const payload = {
         id: id,
      termName: data.termName,
      startDate: data.startDate,
      endDate: data.endDate,
       expire: data.expire,
    };

    try {
      await updateTerm(payload);
      toast.success("تغییرات ترم با موفقیت ثبت شد");
      navigate("/Term");
    } catch (error) {
      toast.error("ثبت تغییرات ترم انجام نشد");
    }
  };

  if (loading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center gap-2"
        style={{ minHeight: "300px" }}
      >
        <Spinner color="primary" />
        <span className="text-muted">در حال بارگذاری اطلاعات ترم...</span>
      </div>
    );
  }

  return (
    <div className="content-body">
      <Card className="shadow-sm">
        <CardBody className="p-2 p-md-3">
          <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-1 mb-2 pb-2 border-bottom">
            <div>
              <h4 className="  text-primary mb-50 ">ویرایش ترم</h4>
              <span className="text-muted small">شناسه ترم: {id}</span>
            </div>
          </div>

          <Form onSubmit={handleSubmit(onSubmit)}>
            <Row>
              <Col md="6">
                <FormGroup className="mb-2">
                  <Label for="termName" className="fw-semibold">
                    نام ترم
                  </Label>
                  <Controller
                    name="termName"
                    control={control}
                    rules={{ required: "نام ترم الزامی است" }}
                    render={({ field }) => (
                      <Input
                        {...field}
                        id="termName"
                        placeholder="نام ترم را وارد کنید"
                        invalid={Boolean(errors.termName)}
                      />
                    )}
                  />
                  {errors.termName && (
                    <small className="text-danger d-block mt-50">
                      {errors.termName.message}
                    </small>
                  )}
                </FormGroup>
              </Col>
              <Col md="6">
  <FormGroup className="mb-2">
    <Label for="startDate" className="fw-semibold">
      تاریخ شروع
    </Label>
    <Controller
      name="startDate"
      control={control}
      rules={{ required: "تاریخ شروع الزامی است" }}
      render={({ field }) => (
        <Input
          {...field}
          type="date"
          id="startDate"
          invalid={Boolean(errors.startDate)}
        />
      )}
    />
    {errors.startDate && (
      <small className="text-danger d-block mt-50">
        {errors.startDate.message}
      </small>
    )}
  </FormGroup>
</Col>

<Col md="6">
  <FormGroup className="mb-2">
    <Label for="endDate" className="fw-semibold">
      تاریخ پایان
    </Label>
    <Controller
      name="endDate"
      control={control}
      rules={{ required: "تاریخ پایان الزامی است" }}
      render={({ field }) => (
        <Input
          {...field}
          type="date"
          id="endDate"
          invalid={Boolean(errors.endDate)}
        />
      )}
    />
    {errors.endDate && (
      <small className="text-danger d-block mt-50">
        {errors.endDate.message}
      </small>
    )}
  </FormGroup>
</Col>
<Col md="6">
  <FormGroup className="mb-2">
    <Label className="fw-semibold d-block">
      وضعیت ترم
    </Label>
    <Controller
      name="expire"
      control={control}
      render={({ field }) => (
        <div className="d-flex align-items-center gap-2 mt-50">
          <div className="form-check">
            <Input
              type="radio"
              id="expire-active"
              name="expire"
              checked={field.value === false}
              onChange={() => field.onChange(false)}
            />
            <Label className="form-check-label" for="expire-active">
              فعال
            </Label>
          </div>
          <div className="form-check">
            <Input
              type="radio"
              id="expire-inactive"
              name="expire"
              checked={field.value === true}
              onChange={() => field.onChange(true)}
            />
            <Label className="form-check-label" for="expire-inactive">
           غیرفعال
            </Label>
          </div>
        </div>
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
                onClick={() => navigate("/Term")}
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

export default EditTerm;
