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
import { useEffect, useState, useRef } from "react";
import {
  getCourseDetailsApi,
  updateCourseApi,
} from "../../services/courses/course.service";
import toast from "react-hot-toast";

const EditCourse = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [imageFile, setImageFile] = useState(null);
  const [currentImage, setCurrentImage] = useState("");
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      title: "",
      describe: "",
      capacity: "",
      cost: "",
      miniDescribe: "",
      startTime: "",
      endTime: "",
      TeacherId: "",
    },
  });

  useEffect(() => {
    const fetchId = async () => {
      try {
        const res = await getCourseDetailsApi(id);
        reset({
          title: res.title ?? "",
          describe: res.describe ?? "",
          miniDescribe: res.miniDescribe ?? "",
          capacity: res.capacity ?? "",
          cost: res.cost ?? "",
          startTime: res.startTime ? res.startTime.slice(0, 10) : "",
          endTime: res.endTime ? res.endTime.slice(0, 10) : "",
          TeacherId: res.teacherId ?? "",
        });
        setCurrentImage(res.imageAddress ?? "");
      } catch (error) {
        toast.error("دریافت اطلاعات دوره انجام نشد");
      } finally {
        setLoading(false);
      }
    };
    fetchId();
  }, [id, reset]);

  const handleImageChange = (event) => {
    const file = event.target.files?.[0] || null;
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreview(null);
    setCurrentImage("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();
      formData.append("Id", id);
      formData.append("Title", data.title);
      formData.append("Describe", data.describe);
      formData.append("MiniDescribe", data.miniDescribe);
      formData.append("Capacity", data.capacity);
      formData.append("Cost", data.cost);
      formData.append("StartTime", data.startTime);
      formData.append("EndTime", data.endTime);
      formData.append("TeacherId", data.TeacherId);

      if (imageFile) {
        formData.append("Image", imageFile);
      }

      await updateCourseApi(formData);
      toast.success("تغییرات دوره با موفقیت ثبت شد");
      navigate("/courses-page");
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "ثبت تغییرات دوره انجام نشد",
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
        <span className="text-muted">در حال بارگذاری اطلاعات دوره...</span>
      </div>
    );
  }

  const renderField = (name, label, options = {}) => (
    <FormGroup className="mb-2">
      <Label for={name} className="fw-semibold">
        {label}
      </Label>
      <Controller
        name={name}
        control={control}
        rules={options.rules}
        render={({ field }) => (
          <Input
            {...field}
            id={name}
            type={options.type || "text"}
            rows={options.rows}
            placeholder={options.placeholder || label}
            invalid={Boolean(errors[name])}
          />
        )}
      />
      {errors[name] && (
        <small className="text-danger d-block mt-50">
          {errors[name].message}
        </small>
      )}
    </FormGroup>
  );

  return (
    <div className="content-body">
      <Card className="shadow-sm">
        <CardBody className="p-2 p-md-3">
          <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-1 mb-2 pb-2 border-bottom">
            <div>
              <h4 className="text-primary mb-50">ویرایش دوره</h4>
              <span className="text-muted small">شناسه دوره: {id}</span>
            </div>
          </div>

          <Form onSubmit={handleSubmit(onSubmit)}>
            <Row>
              <Col md="6">
                {renderField("title", "نام دوره", {
                  rules: { required: "نام دوره الزامی است" },
                })}
              </Col>

              <Col md="6">
                {renderField("miniDescribe", "توضیحات کوتاه دوره", {
                  rules: { required: "توضیحات کوتاه دوره الزامی است" },
                })}
              </Col>

              <Col md="12">
                {renderField("describe", "توضیحات دوره", {
                  rules: { required: "توضیحات دوره الزامی است" },
                  rows: 4,
                  type: "textarea",
                })}
              </Col>

              <Col md="6">
                {renderField("capacity", "ظرفیت دوره", {
                  rules: { required: "ظرفیت دوره الزامی است" },
                  type: "number",
                })}
              </Col>

              <Col md="6">
                {renderField("cost", "قیمت دوره", {
                  rules: { required: "قیمت دوره الزامی است" },
                  type: "number",
                })}
              </Col>

              <Col md="6">
                {renderField("startTime", "شروع دوره", {
                  rules: { required: "تاریخ شروع دوره الزامی است" },
                  type: "date",
                })}
              </Col>

              <Col md="6">
                {renderField("endTime", "پایان دوره", {
                  rules: { required: "تاریخ پایان دوره الزامی است" },
                  type: "date",
                })}
              </Col>

              <Col md="6">
                {renderField("TeacherId", "شناسه استاد", {
                  rules: { required: "شناسه استاد الزامی است" },
                })}
              </Col>

              <Col md="6">
                <FormGroup className="mb-2">
                  <Label for="Image" className="fw-semibold">
                    تصویر دوره
                  </Label>

                  {(imagePreview || currentImage) && (
                    <div className="mb-1 position-relative d-inline-block">
                      <img
                        src={imagePreview || currentImage}
                        alt="تصویر دوره"
                        style={{
                          width: "150px",
                          height: "100px",
                          objectFit: "cover",
                          borderRadius: "6px",
                        }}
                      />
                      <Button
                        color="danger"
                        size="sm"
                        className="position-absolute top-0 start-100 translate-middle rounded-circle p-0 d-flex align-items-center justify-content-center"
                        style={{ width: "24px", height: "24px" }}
                        type="button"
                        onClick={handleRemoveImage}
                      >
                        ×
                      </Button>
                    </div>
                  )}

                  <Input
                    id="Image"
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    onChange={handleImageChange}
                  />

                  {imageFile && (
                    <small className="text-muted d-block mt-50">
                      فایل جدید: {imageFile.name}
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
                onClick={() => navigate("/courses-page")}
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

export default EditCourse;
