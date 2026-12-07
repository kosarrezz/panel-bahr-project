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
import toast from "react-hot-toast";
import {
  getAssistanceWorkByIdApi,
  updateAssistanceWorkApi,
} from "../../services/AssistanceWork/AssistanceWork";
import { getUserListApi } from "../../services/user/user-services";

const getUsersFromResponse = (response) => {
  if (Array.isArray(response)) return response;
  if (Array.isArray(response?.listUser)) return response.listUser;
  if (Array.isArray(response?.data?.listUser)) return response.data.listUser;
  if (Array.isArray(response?.data)) return response.data;
  return [];
};

const hasAdminOrTeacherRole = (user) => {
  const roles = user?.roles;
  if (!roles) return false;

  const roleNames = Array.isArray(roles)
    ? roles.map((role) =>
        typeof role === "string" ? role : role?.roleName ?? role?.name ?? "",
      )
    : [String(roles)];

  return roleNames.some((role) => {
    const r = String(role).toLowerCase();
    return r.includes("admin") || r.includes("teacher");
  });
};

const EditAssistanceWork = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [usersList, setUsersList] = useState([]);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      worktitle: "",
      workDescribe: "",
      assistanceId: "",
      workDate: "",
    },
  });

  useEffect(() => {
    let ignore = false;

    const fetchData = async () => {
      try {
        if (!id) {
          throw new Error("شناسه تسک دریافت نشد");
        }

        const [workResponse, usersResponse] = await Promise.all([
          getAssistanceWorkByIdApi(id),
          getUserListApi(),
        ]);

        if (ignore) return;

        const data = workResponse?.data ?? workResponse;
        const allUsers = getUsersFromResponse(usersResponse);
        const filteredUsers = allUsers.filter(hasAdminOrTeacherRole);
        const currentAssistanceId = String(data?.assistanceId ?? "");

        if (
          currentAssistanceId &&
          !filteredUsers.some(
            (user) => String(user.id ?? user.userId) === currentAssistanceId,
          )
        ) {
          const currentUser = allUsers.find(
            (user) => String(user.id ?? user.userId) === currentAssistanceId,
          );

          if (currentUser) {
            filteredUsers.unshift(currentUser);
          }
        }

        setUsersList(filteredUsers);

        reset({
          worktitle: data?.worktitle ?? "",
          workDescribe: data?.workDescribe ?? "",
          assistanceId: currentAssistanceId,
          workDate: data?.workDate
            ? new Date(data.workDate).toISOString().split("T")[0]
            : "",
        });
      } catch (error) {
        if (!ignore) {
          toast.error(
            error?.response?.data?.message || "دریافت اطلاعات تسک انجام نشد",
          );
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    fetchData();

    return () => {
      ignore = true;
    };
  }, [id, reset]);

  const onSubmit = async (data) => {
    const payload = {
      id,
      worktitle: data.worktitle,
      workDescribe: data.workDescribe,
      assistanceId: data.assistanceId,
      workDate: data.workDate
        ? new Date(`${data.workDate}T00:00:00`).toISOString()
        : new Date().toISOString(),
    };

    try {
      await updateAssistanceWorkApi(payload);
      toast.success("تغییرات تسک با موفقیت ثبت شد");
      navigate("/AssistanceWork");
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "ثبت تغییرات با خطا مواجه شد",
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
        <span className="text-muted">در حال بارگذاری اطلاعات تسک...</span>
      </div>
    );
  }

  return (
    <div className="content-body">
      <Card className="shadow-sm">
        <CardBody className="p-2 p-md-3">
          <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-1 mb-2 pb-2 border-bottom">
            <div>
              <h4 className="text-primary mb-50">ویرایش تسک دستیار</h4>
              <span className="text-muted small">شناسه تسک: {id}</span>
            </div>
          </div>

          <Form onSubmit={handleSubmit(onSubmit)}>
            <Row>
              <Col md="6">
                <FormGroup className="mb-2">
                  <Label for="worktitle" className="fw-semibold">
                    عنوان تسک
                  </Label>
                  <Controller
                    name="worktitle"
                    control={control}
                    rules={{ required: "عنوان تسک الزامی است" }}
                    render={({ field }) => (
                      <Input
                        {...field}
                        id="worktitle"
                        placeholder="عنوان تسک را وارد کنید"
                        invalid={Boolean(errors.worktitle)}
                      />
                    )}
                  />
                  {errors.worktitle && (
                    <small className="text-danger d-block mt-50">
                      {errors.worktitle.message}
                    </small>
                  )}
                </FormGroup>
              </Col>

              <Col md="6">
                <FormGroup className="mb-2">
                  <Label for="assistanceId" className="fw-semibold">
                    انتخاب کاربر (ادمین / معلم)
                  </Label>
                  <Controller
                    name="assistanceId"
                    control={control}
                    rules={{ required: "انتخاب کاربر الزامی است" }}
                    render={({ field }) => (
                      <Input
                        {...field}
                        id="assistanceId"
                        type="select"
                        invalid={Boolean(errors.assistanceId)}
                        disabled={!usersList.length}
                      >
                        <option value="" disabled>
                          {usersList.length
                            ? "کاربر را انتخاب کنید"
                            : "کاربری با نقش ادمین یا معلم پیدا نشد"}
                        </option>
                        {usersList.map((user) => {
                          const userId = String(user.id ?? user.userId);
                          const fullName = `${
                            user.fName ?? user.firstName ?? ""
                          } ${user.lName ?? user.lastName ?? ""}`.trim();

                          return (
                            <option key={userId} value={userId}>
                              {fullName || user.gmail || user.email || userId}
                            </option>
                          );
                        })}
                      </Input>
                    )}
                  />
                  {errors.assistanceId && (
                    <small className="text-danger d-block mt-50">
                      {errors.assistanceId.message}
                    </small>
                  )}
                </FormGroup>
              </Col>

              <Col md="6">
                <FormGroup className="mb-2">
                  <Label for="workDate" className="fw-semibold">
                    تاریخ انجام
                  </Label>
                  <Controller
                    name="workDate"
                    control={control}
                    rules={{ required: "تاریخ انجام الزامی است" }}
                    render={({ field }) => (
                      <Input
                        {...field}
                        type="date"
                        id="workDate"
                        invalid={Boolean(errors.workDate)}
                      />
                    )}
                  />
                  {errors.workDate && (
                    <small className="text-danger d-block mt-50">
                      {errors.workDate.message}
                    </small>
                  )}
                </FormGroup>
              </Col>

              <Col md="12">
                <FormGroup className="mb-2">
                  <Label for="workDescribe" className="fw-semibold">
                    توضیحات تسک
                  </Label>
                  <Controller
                    name="workDescribe"
                    control={control}
                    rules={{ required: "توضیحات تسک الزامی است" }}
                    render={({ field }) => (
                      <Input
                        {...field}
                        type="textarea"
                        rows="4"
                        id="workDescribe"
                        placeholder="توضیحات تسک را وارد کنید"
                        invalid={Boolean(errors.workDescribe)}
                      />
                    )}
                  />
                  {errors.workDescribe && (
                    <small className="text-danger d-block mt-50">
                      {errors.workDescribe.message}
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
                onClick={() => navigate("/AssistanceWork")}
                disabled={isSubmitting}
              >
                انصراف
              </Button>

              <Button
                color="primary"
                type="submit"
                disabled={isSubmitting || !usersList.length}
              >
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

export default EditAssistanceWork;
