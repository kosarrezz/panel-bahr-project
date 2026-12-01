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
        const response = await getNewsListApi();
        const newsList = Array.isArray(response) ? response : response?.news;

        if (!Array.isArray(newsList)) {
          throw new Error("ساختار لیست خبرها مشخص نیست");
        }

        const foundNews = newsList.find(
          (item) => String(item.id) === String(id)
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
        toast.error(error.message);
      }
    };

    fetchNewsForEdit();
  }, [id, reset]);

  const onSubmit = async (data) => {
    const payload = {
      id: id,
      title: data.title,
      googleTitle: data.googleTitle,
      googleDescribe: data.googleDescribe,
      miniDescribe: data.miniDescribe,
      keyword: data.keyword,
      describe: data.describe,
      newsCategoryId: data.newsCategoryId,
      isSlider: editingNews?.isSlider ?? false,
    };

    try {
      const result = await updateNewsApi(payload);

      if (result.success === true) {
        toast.success(result.message || "اخبار با موفقیت ویرایش شد");
        navigate("/news");
      } else {
        toast.error(result.message || "خطا در ویرایش خبر");
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "خطا در برقراری ارتباط با سرور"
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
                  id="title"
                  control={control}
                  name="title"
                  rules={{ required: "لطفاً عنوان خبر را وارد کنید" }}
                  render={({ field }) => (
                    <Input
                      placeholder="عنوان خبر"
                      invalid={Boolean(errors.title)}
                      {...field}
                    />
                  )}
                />
                {errors.title && (
                  <FormFeedback>{errors.title.message}</FormFeedback>
                )}
              </Col>

              <Col md="6" className="mb-2">
                <Label className="form-label fw-semibold" for="googleTitle">
                  عنوان دوم <span className="text-danger">*</span>
                </Label>
                <Controller
                  id="googleTitle"
                  control={control}
                  name="googleTitle"
                  rules={{ required: "لطفاً عنوان دوم خبر را وارد کنید" }}
                  render={({ field }) => (
                    <Input
                      placeholder="عنوان دوم"
                      invalid={Boolean(errors.googleTitle)}
                      {...field}
                    />
                  )}
                />
                {errors.googleTitle && (
                  <FormFeedback>{errors.googleTitle.message}</FormFeedback>
                )}
              </Col>

              <Col md="6" className="mb-2">
                <Label className="form-label fw-semibold" for="miniDescribe">
                  توضیحات کوتاه <span className="text-danger">*</span>
                </Label>
                <Controller
                  id="miniDescribe"
                  control={control}
                  name="miniDescribe"
                  rules={{ required: "لطفاً توضیحات کوتاه را وارد کنید" }}
                  render={({ field }) => (
                    <Input
                      type="text"
                      placeholder="توضیحات کوتاه"
                      invalid={Boolean(errors.miniDescribe)}
                      {...field}
                    />
                  )}
                />
                {errors.miniDescribe && (
                  <FormFeedback>{errors.miniDescribe.message}</FormFeedback>
                )}
              </Col>

              <Col md="6" className="mb-2">
                <Label className="form-label fw-semibold" for="googleDescribe">
                  توضیحات تکمیلی <span className="text-danger">*</span>
                </Label>
                <Controller
                  id="googleDescribe"
                  control={control}
                  name="googleDescribe"
                  rules={{ required: "لطفاً توضیحات تکمیلی را وارد کنید" }}
                  render={({ field }) => (
                    <Input
                      type="text"
                      placeholder="توضیحات تکمیلی"
                      invalid={Boolean(errors.googleDescribe)}
                      {...field}
                    />
                  )}
                />
                {errors.googleDescribe && (
                  <FormFeedback>{errors.googleDescribe.message}</FormFeedback>
                )}
              </Col>

              <Col md="6" className="mb-2">
                <Label className="form-label fw-semibold" for="describe">
                  توضیحات اصلی <span className="text-danger">*</span>
                </Label>
                <Controller
                  id="describe"
                  control={control}
                  name="describe"
                  rules={{ required: "لطفاً توضیحات اصلی را وارد کنید" }}
                  render={({ field }) => (
                    <Input
                      type="text"
                      placeholder="توضیحات اصلی"
                      invalid={Boolean(errors.describe)}
                      {...field}
                    />
                  )}
                />
                {errors.describe && (
                  <FormFeedback>{errors.describe.message}</FormFeedback>
                )}
              </Col>

              <Col md="6" className="mb-2">
                <Label className="form-label fw-semibold" for="keyword">
                  کلمات کلیدی <span className="text-danger">*</span>
                </Label>
                <Controller
                  id="keyword"
                  control={control}
                  name="keyword"
                  rules={{ required: "لطفاً کلمات کلیدی را وارد کنید" }}
                  render={({ field }) => (
                    <Input
                      type="text"
                      placeholder="کلمات کلیدی"
                      invalid={Boolean(errors.keyword)}
                      {...field}
                    />
                  )}
                />
                {errors.keyword && (
                  <FormFeedback>{errors.keyword.message}</FormFeedback>
                )}
              </Col>

              <Col md="6" className="mb-2">
                <Label className="form-label fw-semibold" for="newsCategoryId">
                  دسته‌بندی خبر <span className="text-danger">*</span>
                </Label>
                <Controller
                  id="newsCategoryId"
                  control={control}
                  name="newsCategoryId"
                  rules={{ required: "لطفاً دسته‌بندی را وارد کنید" }}
                  render={({ field }) => (
                    <Input
                      type="text"
                      placeholder="شناسه دسته‌بندی"
                      invalid={Boolean(errors.newsCategoryId)}
                      {...field}
                    />
                  )}
                />
                {errors.newsCategoryId && (
                  <FormFeedback>{errors.newsCategoryId.message}</FormFeedback>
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
                disabled={isSubmitting}
              >
                ذخیره تغییرات
              </Button>
            </div>
          </Form>
        </CardBody>
      </Card>
    </div>
  );
};

export default EditNews;
