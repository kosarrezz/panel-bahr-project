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
import { useState, useEffect } from "react";
import { createClassRoomApi } from "../../services/classRoomService/classRoomService";
import { getBuildingListApi } from "../../services/buildingService/buildingService";
import { useNavigate } from "react-router-dom";

const defaultValues = {
  classRoomName: "",
  capacity: "",
  buildingId: ""
};

const AddClassRoom = () => {
  const [buildingList, setBuildingList] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBuildings = async () => {
      try {
        const response = await getBuildingListApi();
        setBuildingList(response?.data || response || []);
      } catch (error) {
        toast.error("خطا در بارگذاری لیست ساختمان‌ها");
      }
    };
    fetchBuildings();
  }, []);

  const {
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues,
    mode: "onChange",
  });

  const onSubmit = async (data) => {
    const classRoomData = {
      classRoomName: data.classRoomName,
      capacity: Number(data.capacity),
      buildingId: data.buildingId
    };

    try {
      await createClassRoomApi(classRoomData);
      toast.success("کلاس با موفقیت ایجاد شد");
      reset();
      navigate("/classroom");
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "خطا در ثبت کلاس جدید"
      );
    }
  };

  const onError = (formErrors) => {
    toast.error("لطفاً تمام فیلدهای الزامی را به درستی تکمیل کنید");
  };

  return (
    <Card>
      <CardHeader className="border-bottom">
        <CardTitle tag="h4">افزودن کلاس جدید</CardTitle>
      </CardHeader>
      <CardBody className="my-2 py-50">
        <Form onSubmit={handleSubmit(onSubmit, onError)}>
          <Row>
            <Col md="6" className="mb-1">
              <Label className="form-label" for="classRoomName">
                نام کلاس <span className="text-danger">*</span>
              </Label>
              <Controller
                id="classRoomName"
                control={control}
                name="classRoomName"
                rules={{ required: "لطفاً نام کلاس را وارد کنید" }}
                render={({ field }) => (
                  <Input
                    placeholder="مثال: کلاس ۱۰۱"
                    invalid={errors.classRoomName && true}
                    {...field}
                  />
                )}
              />
              {errors.classRoomName && (
                <FormFeedback>{errors.classRoomName.message}</FormFeedback>
              )}
            </Col>

            <Col md="6" className="mb-1">
              <Label className="form-label" for="capacity">
                ظرفیت کلاس <span className="text-danger">*</span>
              </Label>
              <Controller
                id="capacity"
                control={control}
                name="capacity"
                rules={{ required: "لطفاً ظرفیت کلاس را وارد کنید" }}
                render={({ field }) => (
                  <Input
                    type="number"
                    placeholder="مثال: 30"
                    invalid={errors.capacity && true}
                    {...field}
                  />
                )}
              />
              {errors.capacity && (
                <FormFeedback>{errors.capacity.message}</FormFeedback>
              )}
            </Col>

            <Col md="6" className="mb-1">
              <Label className="form-label" for="buildingId">
                انتخاب ساختمان <span className="text-danger">*</span>
              </Label>
              <Controller
                id="buildingId"
                control={control}
                name="buildingId"
                rules={{ required: "لطفاً ساختمان مربوطه را انتخاب کنید" }}
                render={({ field }) => (
                  <Input
                    type="select"
                    invalid={errors.buildingId && true}
                    {...field}
                  >
                    <option value="">انتخاب کنید...</option>
                    {buildingList.map((building) => (
                      <option key={building.id} value={building.id}>
                        {building.buildingName} (طبقه: {building.floor})
                      </option>
                    ))}
                  </Input>
                )}
              />
              {errors.buildingId && (
                <FormFeedback>{errors.buildingId.message}</FormFeedback>
              )}
            </Col>

            <Col xs="12" className="mt-2">
              <Button type="submit" className="me-1" color="primary">
                ثبت کلاس
              </Button>
              <Button
                type="reset"
                color="secondary"
                outline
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

export default AddClassRoom;
