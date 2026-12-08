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
import { createAssistanceWorkApi } from "../../services/AssistanceWork/AssistanceWork";
import { getUserListApi } from "../../services/user/user-services";

const defaultValues = {
  worktitle: "",
  workDescribe: "",
  assistanceId: "",
  workDate: "",
};

const AddAssistanceWork = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [usersLoading, setUsersLoading] = useState(true);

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
    const fetchUsers = async () => {
      try {
        const data = await getUserListApi({
          PageNumber: 1,
          RowsOfPage: 100,
          Query: "",
        });

        if (data?.success === false) {
          throw new Error(data.message || "دریافت کاربران انجام نشد");
        }

        const allUsers = Array.isArray(data?.listUser) ? data.listUser : [];

        const filteredUsers = allUsers.filter((user) => {
          const role = user?.userStringRole || user?.role || "";
          const rolesArray = user?.roles || [];

          const isTeacher =
            role.toLowerCase().includes("teacher") ||
            role.includes("استاد") ||
            rolesArray.some(
              (r) =>
                typeof r === "string" && r.toLowerCase().includes("teacher"),
            );

          const isAdmin =
            role.toLowerCase().includes("admin") ||
            role.includes("ادمین") ||
            rolesArray.some(
              (r) => typeof r === "string" && r.toLowerCase().includes("admin"),
            );

          return isTeacher || isAdmin;
        });

        setUsers(filteredUsers);
      } catch (error) {
        toast.error(
          error?.response?.data?.message ||
            error?.message ||
            "خطا در دریافت کاربران",
        );
      } finally {
        setUsersLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const onSubmit = async (data) => {
    try {
      const payload = {
        worktitle: data.worktitle.trim(),
        workDescribe: data.workDescribe.trim(),
        assistanceId: data.assistanceId,
        workDate: new Date(data.workDate).toISOString(),
      };

      await createAssistanceWorkApi(payload);
      toast.success("تسک با موفقیت ثبت شد");
      reset(defaultValues);
      navigate("/AssistanceWork");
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
        <CardTitle tag="h4">افزودن تسک دستیار جدید</CardTitle>
      </CardHeader>

      <CardBody className="my-2 py-50">
        <Form onSubmit={handleSubmit(onSubmit, onError)}>
          <Row>
            <Col md="6" className="mb-1">
              <Label className="form-label fw-semibold" for="worktitle">
                عنوان تسک <span className="text-danger">*</span>
              </Label>
              <Controller
                control={control}
                name="worktitle"
                rules={{ required: "لطفاً عنوان تسک را وارد کنید" }}
                render={({ field }) => (
                  <Input
                    id="worktitle"
                    placeholder="مثال: بررسی تمرین‌ها"
                    invalid={Boolean(errors.worktitle)}
                    {...field}
                  />
                )}
              />
              {errors.worktitle && (
                <FormFeedback className="d-block">
                  {errors.worktitle.message}
                </FormFeedback>
              )}
            </Col>

            <Col md="6" className="mb-1">
              <Label className="form-label fw-semibold" for="assistanceId">
                انتخاب دستیار ( دستیار) <span className="text-danger">*</span>
              </Label>
              <Controller
                control={control}
                name="assistanceId"
                rules={{ required: "لطفاً یک دستیار انتخاب کنید" }}
                render={({ field }) => (
                  <Input
                    id="assistanceId"
                    type="select"
                    invalid={Boolean(errors.assistanceId)}
                    disabled={usersLoading || users.length === 0}
                    {...field}
                  >
                    <option value="">
                      {usersLoading
                        ? "در حال دریافت کاربران..."
                        : users.length === 0
                        ? "کاربر ادمین یا استادی یافت نشد"
                        : "انتخاب دستیار"}
                    </option>
                    {users.map((user) => {
                      const fullName =
                        `${user.fName || ""} ${user.lName || ""}`.trim() ||
                        user.userName ||
                        `کاربر ${user.id}`;

                      const roleLabel = user.userStringRole
                        ? ` (${user.userStringRole})`
                        : "";

                      return (
                        <option key={user.id} value={user.id}>
                          {fullName}
                          {roleLabel}
                        </option>
                      );
                    })}
                  </Input>
                )}
              />
              {errors.assistanceId && (
                <FormFeedback className="d-block">
                  {errors.assistanceId.message}
                </FormFeedback>
              )}
            </Col>

            <Col md="6" className="mb-1">
              <Label className="form-label fw-semibold" for="workDate">
                تاریخ انجام <span className="text-danger">*</span>
              </Label>
              <Controller
                control={control}
                name="workDate"
                rules={{ required: "لطفاً تاریخ انجام را انتخاب کنید" }}
                render={({ field }) => (
                  <Input
                    id="workDate"
                    type="date"
                    invalid={Boolean(errors.workDate)}
                    {...field}
                  />
                )}
              />
              {errors.workDate && (
                <FormFeedback className="d-block">
                  {errors.workDate.message}
                </FormFeedback>
              )}
            </Col>

            <Col md="12" className="mb-1">
              <Label className="form-label fw-semibold" for="workDescribe">
                توضیحات تسک <span className="text-danger">*</span>
              </Label>
              <Controller
                control={control}
                name="workDescribe"
                rules={{ required: "لطفاً توضیحات تسک را وارد کنید" }}
                render={({ field }) => (
                  <Input
                    id="workDescribe"
                    type="textarea"
                    rows="4"
                    placeholder="توضیحات کامل تسک"
                    invalid={Boolean(errors.workDescribe)}
                    {...field}
                  />
                )}
              />
              {errors.workDescribe && (
                <FormFeedback className="d-block">
                  {errors.workDescribe.message}
                </FormFeedback>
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
                onClick={() => navigate("/AssistanceWork")}
                disabled={isSubmitting}
              >
                انصراف
              </Button>
              <Button
                color="primary"
                type="submit"
                disabled={isSubmitting || usersLoading}
              >
                {isSubmitting ? (
                  <>
                    <Spinner size="sm" className="me-50" />
                    در حال ثبت...
                  </>
                ) : (
                  "ثبت تسک"
                )}
              </Button>
            </Col>
          </Row>
        </Form>
      </CardBody>
    </Card>
  );
};

export default AddAssistanceWork;
