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
import { updateUser, getUserListApi } from "../../services/user/user-services";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import "@styles/react/libs/react-select/_react-select.scss";

const AddUsers = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = location.state?.user;
  const { id } = useParams();
  const [currentUser, setCurrentUser] = useState(null);

  const defaultValues = {
    firstName: user?.FName || "",
    lastName: user?.LName || "",
    gmail: user?.gmail || "",
    phoneNumber: user?.phoneNumber || "",
    role: user?.isTeacher ? "teacher" : "student",
    nationalCode: user?.nationalCode || "",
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
    const fetchUserForEdit = async () => {
      try {
        const response = await getUserListApi();
        const usersArray = response?.listUser || response?.users || response;
        const foundUser = Array.isArray(usersArray)
          ? usersArray.find((item) => String(item.id) === String(id))
          : null;

        if (foundUser) {
          setCurrentUser(foundUser);
          reset({
            firstName: foundUser.fName || "",
            lastName: foundUser.lName || "",
            gmail: foundUser.gmail || "",
            phoneNumber: foundUser.phoneNumber || "",
            role: foundUser.isTeacher ? "teacher" : "student",
            nationalCode: foundUser.nationalCode || "",
          });
        }
      } catch (error) {}
    };

    if (id) {
      fetchUserForEdit();
    }
  }, [id, reset]);

  const onSubmit = async (data) => {
    const payload = {
      id: Number(id),
      fName: data.firstName,
      lName: data.lastName,
      userName: data.gmail,
      gmail: data.gmail,
      phoneNumber: data.phoneNumber,
      active: currentUser?.active ?? true,
      isDelete: currentUser?.isDelete ?? false,
      isStudent: data.role === "student",
      isTecher: data.role === "teacher",
      insertDate: currentUser?.insertDate,
      birthDay: currentUser?.birthDay,
      nationalCode: data.nationalCode,
      recoveryEmail: currentUser?.recoveryEmail,
      currentPictureAddress: currentUser?.currentPictureAddress,
      userAbout: currentUser?.userAbout,
    };

    try {
      const result = await updateUser(id, payload);

      if (result?.success) {
        toast.success(result?.message || "کاربر با موفقیت ویرایش شد");
        reset(defaultValues);
        navigate("/users");
      } else {
        toast.error(result?.message || "خطا در ثبت کاربر");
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
              ویرایش اطلاعات کاربر
            </CardTitle>
            <span className="text-muted small">شناسه کاربر: {id}</span>
          </div>
        </CardHeader>

        <CardBody className="p-2 p-md-3">
          <Form onSubmit={handleSubmit(onSubmit, onError)}>
            <Row>
              <Col md="6" className="mb-2">
                <Label className="form-label fw-semibold" for="firstName">
                  نام <span className="text-danger">*</span>
                </Label>
                <Controller
                  id="firstName"
                  control={control}
                  name="firstName"
                  rules={{ required: "لطفاً نام کاربر را وارد کنید" }}
                  render={({ field }) => (
                    <Input
                      placeholder="نام"
                      invalid={Boolean(errors.firstName)}
                      {...field}
                    />
                  )}
                />
                {errors.firstName && (
                  <FormFeedback>{errors.firstName.message}</FormFeedback>
                )}
              </Col>

              <Col md="6" className="mb-2">
                <Label className="form-label fw-semibold" for="lastName">
                  نام خانوادگی <span className="text-danger">*</span>
                </Label>
                <Controller
                  id="lastName"
                  control={control}
                  name="lastName"
                  rules={{ required: "لطفاً نام خانوادگی کاربر را وارد کنید" }}
                  render={({ field }) => (
                    <Input
                      placeholder="نام خانوادگی"
                      invalid={Boolean(errors.lastName)}
                      {...field}
                    />
                  )}
                />
                {errors.lastName && (
                  <FormFeedback>{errors.lastName.message}</FormFeedback>
                )}
              </Col>

              <Col md="6" className="mb-2">
                <Label className="form-label fw-semibold" for="gmail">
                  ایمیل <span className="text-danger">*</span>
                </Label>
                <Controller
                  id="gmail"
                  control={control}
                  name="gmail"
                  rules={{
                    required: "لطفاً ایمیل کاربر را وارد کنید",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "فرمت ایمیل وارد شده نامعتبر است",
                    },
                  }}
                  render={({ field }) => (
                    <Input
                      type="text"
                      placeholder="example@gmail.com"
                      invalid={Boolean(errors.gmail)}
                      {...field}
                    />
                  )}
                />
                {errors.gmail && (
                  <FormFeedback>{errors.gmail.message}</FormFeedback>
                )}
              </Col>

              <Col md="6" className="mb-2">
                <Label className="form-label fw-semibold" for="phoneNumber">
                  شماره تماس <span className="text-danger">*</span>
                </Label>
                <Controller
                  id="phoneNumber"
                  control={control}
                  name="phoneNumber"
                  rules={{ required: "لطفاً شماره تماس را وارد کنید" }}
                  render={({ field }) => (
                    <Input
                      type="text"
                      placeholder="09123456789"
                      invalid={Boolean(errors.phoneNumber)}
                      {...field}
                    />
                  )}
                />
                {errors.phoneNumber && (
                  <FormFeedback>{errors.phoneNumber.message}</FormFeedback>
                )}
              </Col>

              <Col md="6" className="mb-2">
                <Label className="form-label fw-semibold" for="nationalCode">
                  کد ملی <span className="text-danger">*</span>
                </Label>
                <Controller
                  id="nationalCode"
                  control={control}
                  name="nationalCode"
                  rules={{ required: "لطفاً کد ملی را وارد کنید" }}
                  render={({ field }) => (
                    <Input
                      type="text"
                      placeholder="کد ملی ده رقمی"
                      invalid={Boolean(errors.nationalCode)}
                      {...field}
                    />
                  )}
                />
                {errors.nationalCode && (
                  <FormFeedback>{errors.nationalCode.message}</FormFeedback>
                )}
              </Col>

              <Col md="6" className="mb-2">
                <Label className="form-label fw-semibold d-block">
                  نقش کاربر <span className="text-danger">*</span>
                </Label>

                <Controller
                  name="role"
                  control={control}
                  rules={{
                    required: "لطفاً نقش کاربر را انتخاب کنید",
                  }}
                  render={({ field }) => (
                    <div className="d-flex align-items-center gap-2 pt-50">
                      <div className="form-check">
                        <Input
                          type="radio"
                          id="student"
                          name={field.name}
                          value="student"
                          checked={field.value === "student"}
                          onChange={() => field.onChange("student")}
                          onBlur={field.onBlur}
                          innerRef={field.ref}
                          className="form-check-input"
                        />
                        <Label for="student" className="form-check-label">
                          دانشجو
                        </Label>
                      </div>

                      <div className="form-check">
                        <Input
                          type="radio"
                          id="teacher"
                          name={field.name}
                          value="teacher"
                          checked={field.value === "teacher"}
                          onChange={() => field.onChange("teacher")}
                          onBlur={field.onBlur}
                          innerRef={field.ref}
                          className="form-check-input"
                        />
                        <Label for="teacher" className="form-check-label">
                          استاد
                        </Label>
                      </div>
                    </div>
                  )}
                />

                {errors.role && (
                  <FormFeedback className="d-block mt-50">
                    {errors.role.message}
                  </FormFeedback>
                )}
              </Col>
            </Row>

            <div className="d-flex justify-content-end gap-1 mt-2 pt-2 border-top">
              <Button
                type="button"
                color="secondary"
                outline
                onClick={() => navigate("/users")}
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

export default AddUsers;
