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
import { useForm, Controller } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  getNewsListApi,
  updateNewsApi,
} from "../../services/news-services/news-services";
import "@styles/react/libs/react-select/_react-select.scss";

const EditNews = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [editingNews, setEditingNews] = useState(null);

  const defaultValues = {
    title: "",
    googleTitle: "",
    googleDescribe: "",
    miniDescribe: "",
    describe: "",
    keyword: "",
    newsCategoryId: "",
  };

  const {
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues,
    mode: "onChange",
  });

  useEffect(() => {
    if (!id) return;

    const fetchNewsForEdit = async () => {
      try {
        const response = await getNewsListApi({
          PageNumber: 1,
          RowsOfPage: 500,
        });

        const payload = response?.data ?? response;
        const newsList = Array.isArray(payload)
          ? payload
          : payload?.news ?? payload?.news?.news;

        if (!Array.isArray(newsList)) {
          throw new Error("ساختار لیست خبرها مشخص نیست");
        }

        const foundNews = newsList.find(
          (item) => String(item.id) === String(id),
        );

        if (!foundNews) {
          throw new Error("خبر موردنظر در لیست پیدا نشد");
        }

        setEditingNews(foundNews);

        reset({
          title: foundNews.title ?? "",
          googleTitle: foundNews.googleTitle ?? "",
          googleDescribe: foundNews.googleDescribe ?? "",
          miniDescribe: foundNews.miniDescribe ?? "",
          describe: foundNews.describe ?? "",
          keyword: foundNews.keyword ?? "",
          newsCategoryId: foundNews.newsCatregoryId ?? "",
        });
      } catch (error) {
        toast.error(
          error?.response?.data?.message ||
            error.message ||
            "خطا در دریافت اطلاعات خبر",
        );
      }
    };

    fetchNewsForEdit();
  }, [id, reset]);

  const onSubmit = async (data) => {
    if (!editingNews) {
      toast.error("اطلاعات خبر هنوز دریافت نشده است");
      return;
    }

    const formData = new FormData();

    formData.append("Id", editingNews.id || id);
    formData.append("SlideNumber", String(editingNews.slideNumber ?? 1));
    formData.append("Active", String(editingNews.active ?? true));
    formData.append("Title", data.title.trim());
    formData.append("GoogleTitle", data.googleTitle.trim());
    formData.append("GoogleDescribe", data.googleDescribe.trim());
    formData.append("MiniDescribe", data.miniDescribe.trim());
    formData.append("Describe", data.describe.trim());
    formData.append("Keyword", data.keyword.trim());
    formData.append("IsSlider", String(editingNews.isSlider ?? false));
    formData.append("NewsCatregoryId", data.newsCategoryId);

    try {
      const result = await updateNewsApi(formData);
      const response = result?.data ?? result;

      if (response?.success === true) {
        toast.success(response.message || "خبر با موفقیت ویرایش شد");
        navigate("/news");
      } else {
        toast.error(response?.message || "خطا در ویرایش خبر");
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "خطا در برقراری ارتباط با سرور",
      );
    }
  };

  const onError = () => {
    toast.error("لطفاً تمام فیلدهای الزامی را به درستی تکمیل کنید");
  };

  return (
    <div className="content-body">
      <Card className="shadow-sm">
        <CardHeader className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-1 border-bottom pb-1">
          <div>
            <CardTitle tag="h4" className="mb-50 text-primary">
              ویرایش خبر
            </CardTitle>
            <span className="text-muted small">شناسه خبر: {id}</span>
          </div>
        </CardHeader>

        <CardBody className="p-2 p-md-3">
          <Form onSubmit={handleSubmit(onSubmit, onError)}>
            <Row>
              <Col md="6" className="mb-2">
                <Label className="form-label fw-semibold" for="title">
                  عنوان خبر <span className="text-danger">*</span>
                </Label>
                <Controller
                  control={control}
                  name="title"
                  rules={{ required: "لطفاً عنوان خبر را وارد کنید" }}
                  render={({ field }) => (
                    <Input
                      id="title"
                      placeholder="عنوان خبر"
                      invalid={Boolean(errors.title)}
                      {...field}
                    />
                  )}
                />
                {errors.title && (
                  <FormFeedback className="d-block">
                    {errors.title.message}
                  </FormFeedback>
                )}
              </Col>

              <Col md="6" className="mb-2">
                <Label className="form-label fw-semibold" for="googleTitle">
                  عنوان دوم <span className="text-danger">*</span>
                </Label>
                <Controller
                  control={control}
                  name="googleTitle"
                  rules={{ required: "لطفاً عنوان دوم خبر را وارد کنید" }}
                  render={({ field }) => (
                    <Input
                      id="googleTitle"
                      placeholder="عنوان دوم"
                      invalid={Boolean(errors.googleTitle)}
                      {...field}
                    />
                  )}
                />
                {errors.googleTitle && (
                  <FormFeedback className="d-block">
                    {errors.googleTitle.message}
                  </FormFeedback>
                )}
              </Col>

              <Col md="6" className="mb-2">
                <Label className="form-label fw-semibold" for="miniDescribe">
                  توضیحات کوتاه <span className="text-danger">*</span>
                </Label>
                <Controller
                  control={control}
                  name="miniDescribe"
                  rules={{ required: "لطفاً توضیحات کوتاه را وارد کنید" }}
                  render={({ field }) => (
                    <Input
                      id="miniDescribe"
                      placeholder="توضیحات کوتاه"
                      invalid={Boolean(errors.miniDescribe)}
                      {...field}
                    />
                  )}
                />
                {errors.miniDescribe && (
                  <FormFeedback className="d-block">
                    {errors.miniDescribe.message}
                  </FormFeedback>
                )}
              </Col>

              <Col md="6" className="mb-2">
                <Label className="form-label fw-semibold" for="googleDescribe">
                  توضیحات تکمیلی <span className="text-danger">*</span>
                </Label>
                <Controller
                  control={control}
                  name="googleDescribe"
                  rules={{ required: "لطفاً توضیحات تکمیلی را وارد کنید" }}
                  render={({ field }) => (
                    <Input
                      id="googleDescribe"
                      placeholder="توضیحات تکمیلی"
                      invalid={Boolean(errors.googleDescribe)}
                      {...field}
                    />
                  )}
                />
                {errors.googleDescribe && (
                  <FormFeedback className="d-block">
                    {errors.googleDescribe.message}
                  </FormFeedback>
                )}
              </Col>

              <Col md="6" className="mb-2">
                <Label className="form-label fw-semibold" for="describe">
                  توضیحات اصلی <span className="text-danger">*</span>
                </Label>
                <Controller
                  control={control}
                  name="describe"
                  rules={{ required: "لطفاً توضیحات اصلی را وارد کنید" }}
                  render={({ field }) => (
                    <Input
                      id="describe"
                      type="textarea"
                      rows="5"
                      placeholder="توضیحات اصلی"
                      invalid={Boolean(errors.describe)}
                      {...field}
                    />
                  )}
                />
                {errors.describe && (
                  <FormFeedback className="d-block">
                    {errors.describe.message}
                  </FormFeedback>
                )}
              </Col>

              <Col md="6" className="mb-2">
                <Label className="form-label fw-semibold" for="keyword">
                  کلمات کلیدی <span className="text-danger">*</span>
                </Label>
                <Controller
                  control={control}
                  name="keyword"
                  rules={{ required: "لطفاً کلمات کلیدی را وارد کنید" }}
                  render={({ field }) => (
                    <Input
                      id="keyword"
                      placeholder="کلمات کلیدی"
                      invalid={Boolean(errors.keyword)}
                      {...field}
                    />
                  )}
                />
                {errors.keyword && (
                  <FormFeedback className="d-block">
                    {errors.keyword.message}
                  </FormFeedback>
                )}
              </Col>

              <Col md="6" className="mb-2">
                <Label className="form-label fw-semibold" for="newsCategoryId">
                  دسته‌بندی خبر <span className="text-danger">*</span>
                </Label>
                <Controller
                  control={control}
                  name="newsCategoryId"
                  rules={{ required: "لطفاً دسته‌بندی را وارد کنید" }}
                  render={({ field }) => (
                    <Input
                      id="newsCategoryId"
                      placeholder="شناسه دسته‌بندی"
                      invalid={Boolean(errors.newsCategoryId)}
                      {...field}
                    />
                  )}
                />
                {errors.newsCategoryId && (
                  <FormFeedback className="d-block">
                    {errors.newsCategoryId.message}
                  </FormFeedback>
                )}
              </Col>
            </Row>

            <div className="d-flex justify-content-end gap-1 mt-2 pt-2 border-top">
              <Button
                type="button"
                color="secondary"
                outline
                onClick={() => navigate("/news")}
                disabled={isSubmitting}
              >
                انصراف
              </Button>

              <Button
                type="submit"
                color="primary"
                disabled={isSubmitting || !editingNews}
              >
                {isSubmitting ? "در حال ذخیره..." : "ذخیره تغییرات"}
              </Button>
            </div>
          </Form>
        </CardBody>
      </Card>
    </div>
  );
};

export default EditNews;
