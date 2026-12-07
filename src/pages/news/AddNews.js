import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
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
} from "reactstrap";
import {
  createNewsApi,
  getNewsCategoryListApi,
} from "../../services/news-services/news-services";

const defaultValues = {
  title: "",
  googleTitle: "",
  googleDescribe: "",
  keyword: "",
  newsCategoryId: "",
  miniDescribe: "",
  describe: "",
};

const AddNews = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues, mode: "onChange" });

  useEffect(() => {
    const getCategories = async () => {
      try {
        const result = await getNewsCategoryListApi();
        setCategories(result);
      } catch {
        toast.error("دریافت دسته‌بندی‌های خبر ناموفق بود");
      }
    };

    getCategories();
  }, []);

  const onSubmit = async (data) => {
    const formData = new FormData();
    formData.append("Title", data.title);
    formData.append("GoogleTitle", data.googleTitle);
    formData.append("MiniDescribe", data.miniDescribe);
    formData.append("Describe", data.describe);
    formData.append("Keyword", data.keyword);
    formData.append("GoogleDescribe", data.googleDescribe);
    formData.append("NewsCatregoryId", data.newsCategoryId);

    try {
      const result = await createNewsApi(formData);

      if (result?.success) {
        toast.success(result.message || "خبر با موفقیت ثبت شد");
        navigate("/news");
      } else {
        toast.error(result?.message || "خطا در ثبت خبر");
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "خطا در برقراری ارتباط با سرور",
      );
    }
  };

  const onError = () => {
    toast.error("لطفاً فیلدهای الزامی را تکمیل کنید");
  };

  return (
    <Card>
      <CardHeader className="border-bottom">
        <CardTitle tag="h4">افزودن خبر جدید</CardTitle>
      </CardHeader>
      <CardBody className="my-2 py-50">
        <Form onSubmit={handleSubmit(onSubmit, onError)}>
          <Row>
            <Col md="6" className="mb-1">
              <Label className="form-label" for="title">
                نام خبر <span className="text-danger">*</span>
              </Label>
              <Controller
                name="title"
                control={control}
                rules={{ required: "لطفاً نام خبر را وارد کنید" }}
                render={({ field: { ref, ...field } }) => (
                  <Input
                    {...field}
                    id="title"
                    innerRef={ref}
                    placeholder="نام خبر"
                    invalid={Boolean(errors.title)}
                  />
                )}
              />
              {errors.title && (
                <FormFeedback>{errors.title.message}</FormFeedback>
              )}
            </Col>

            <Col md="6" className="mb-1">
              <Label className="form-label" for="googleTitle">
                عنوان اول <span className="text-danger">*</span>
              </Label>
              <Controller
                name="googleTitle"
                control={control}
                rules={{ required: "لطفاً عنوان اول را وارد کنید" }}
                render={({ field: { ref, ...field } }) => (
                  <Input
                    {...field}
                    id="googleTitle"
                    innerRef={ref}
                    placeholder="عنوان اول"
                    invalid={Boolean(errors.googleTitle)}
                  />
                )}
              />
              {errors.googleTitle && (
                <FormFeedback>{errors.googleTitle.message}</FormFeedback>
              )}
            </Col>

            <Col md="6" className="mb-1">
              <Label className="form-label" for="googleDescribe">
                عنوان دوم <span className="text-danger">*</span>
              </Label>
              <Controller
                name="googleDescribe"
                control={control}
                rules={{ required: "لطفاً عنوان دوم را وارد کنید" }}
                render={({ field: { ref, ...field } }) => (
                  <Input
                    {...field}
                    id="googleDescribe"
                    innerRef={ref}
                    placeholder="عنوان دوم"
                    invalid={Boolean(errors.googleDescribe)}
                  />
                )}
              />
              {errors.googleDescribe && (
                <FormFeedback>{errors.googleDescribe.message}</FormFeedback>
              )}
            </Col>

            <Col md="6" className="mb-1">
              <Label className="form-label" for="keyword">
                کلمات کلیدی <span className="text-danger">*</span>
              </Label>
              <Controller
                name="keyword"
                control={control}
                rules={{ required: "لطفاً کلمات کلیدی را وارد کنید" }}
                render={({ field: { ref, ...field } }) => (
                  <Input
                    {...field}
                    id="keyword"
                    innerRef={ref}
                    placeholder="کلمات کلیدی"
                    invalid={Boolean(errors.keyword)}
                  />
                )}
              />
              {errors.keyword && (
                <FormFeedback>{errors.keyword.message}</FormFeedback>
              )}
            </Col>

            <Col md="6" className="mb-1">
              <Label className="form-label" for="newsCategoryId">
                دسته‌بندی خبر <span className="text-danger">*</span>
              </Label>
              <Controller
                name="newsCategoryId"
                control={control}
                rules={{ required: "لطفاً دسته‌بندی خبر را انتخاب کنید" }}
                render={({ field: { ref, ...field } }) => (
                  <Input
                    {...field}
                    id="newsCategoryId"
                    innerRef={ref}
                    type="select"
                    invalid={Boolean(errors.newsCategoryId)}
                  >
                    <option value="">انتخاب دسته‌بندی</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.categoryName}
                      </option>
                    ))}
                  </Input>
                )}
              />
              {errors.newsCategoryId && (
                <FormFeedback>{errors.newsCategoryId.message}</FormFeedback>
              )}
            </Col>

            <Col md="6" className="mb-1">
              <Label className="form-label" for="miniDescribe">
                توضیحات کوتاه <span className="text-danger">*</span>
              </Label>
              <Controller
                name="miniDescribe"
                control={control}
                rules={{ required: "لطفاً توضیحات کوتاه را وارد کنید" }}
                render={({ field: { ref, ...field } }) => (
                  <Input
                    {...field}
                    id="miniDescribe"
                    innerRef={ref}
                    placeholder="توضیحات کوتاه"
                    invalid={Boolean(errors.miniDescribe)}
                  />
                )}
              />
              {errors.miniDescribe && (
                <FormFeedback>{errors.miniDescribe.message}</FormFeedback>
              )}
            </Col>

            <Col md="6" className="mb-1">
              <Label className="form-label" for="describe">
                توضیحات کامل <span className="text-danger">*</span>
              </Label>
              <Controller
                name="describe"
                control={control}
                rules={{ required: "لطفاً توضیحات کامل را وارد کنید" }}
                render={({ field: { ref, ...field } }) => (
                  <Input
                    {...field}
                    id="describe"
                    innerRef={ref}
                    placeholder="توضیحات کامل"
                    invalid={Boolean(errors.describe)}
                  />
                )}
              />
              {errors.describe && (
                <FormFeedback>{errors.describe.message}</FormFeedback>
              )}
            </Col>

            <Col xs="12" className="mt-2">
              <Button
                type="submit"
                className="me-1"
                color="primary"
                disabled={isSubmitting}
              >
                ثبت خبر
              </Button>
              <Button
                type="button"
                color="secondary"
                outline
                disabled={isSubmitting}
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

export default AddNews;
