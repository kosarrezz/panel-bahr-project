import { useParams, useNavigate } from "react-router-dom";
import { Spinner, Card, CardBody } from "reactstrap";
import { useForm, Controller } from "react-hook-form";
import { useEffect, useState } from "react";
import {
 updateClassRoomApi,  getClassRoomByIdApi,
} from "../../services/classRoomService/classRoomService";
import toast from "react-hot-toast";

const EditClassRoom = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
   defaultValues: {
  classRoomName: "",
  capacity: "",
  buildingId: "",
},

  });

  useEffect(() => {
    const fetchId = async () => {
      try {
        const res = await getClassRoomByIdApi(id);
        reset({
  classRoomName: res.classRoomName ?? "",
  capacity: res.capacity ?? "",
  buildingId: res.buildingId ?? "",
});
      } catch (error) {
      } finally {
        setLoading(false);
      }
    };
    fetchId();
  }, [id, reset]);

  const onSubmit = async (data) => {
    try {
const classRoomData = {
  id,
  classRoomName: data.classRoomName,
  capacity: Number(data.capacity),
  buildingId: data.buildingId
};

await updateClassRoomApi(classRoomData);


      toast.success("ویرایش کلاس با موفقیت انجام شد");
      navigate("/classRoom");
    } catch (error) {
      toast.error(error.response?.data?.message || "خطا در ویرایش کلاس");
    }
  };

  if (loading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "300px" }}
      >
        <Spinner color="primary" />
        <span className="ms-1">در حال بارگذاری اطلاعات کلاس...</span>
      </div>
    );
  }

  return (
    <div>
      <Card>
        <CardBody>
          <h4> Edit : {id}</h4>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-1">
              <label htmlFor="buildingId">انتخاب کلاس</label>
              <Controller
                name="buildingId"
                control={control}
                rules={{ required: "انتخاب کلاس الزامی است" }}
                render={({ field }) => (
                  <>
                    <input
                      {...field}
                      id="buildingId"
                      type="text"
                      className={`form-control ${
                        errors.buildingId ? "is-invalid" : ""
                      }`}
                    />
                    {errors.buildingId && (
                      <small className="text-danger">
                        {errors.buildingId.message}
                      </small>
                    )}
                  </>
                )}
              />
            </div>

          

            <div className="mb-1">
              <label htmlFor="classRoomName"> نام کلاس </label>
              <Controller
                name="classRoomName"
                control={control}
                rules={{ required: "نام کلاس   الزامی است" }}
                render={({ field }) => (
                  <>
                    <input
                      {...field}
                      id="text"
                      className={`form-control ${
                        errors.classRoomName ? "is-invalid" : ""
                      }`}
                    />
                    {errors.classRoomName && (
                      <small className="text-danger">
                        {errors.classRoomName.message}
                      </small>
                    )}
                  </>
                )}
              />
            </div>

            <div className="mb-1">
              <label htmlFor="capacity">ظرفیت  </label>
              <Controller
                name="capacity"
                control={control}
                rules={{ required: "ظرفیت کلاس  الزامی است" }}
                render={({ field }) => (
                  <>
                    <input
                      {...field}
                      type="text"
                      id="capacity"
                      className={`form-control ${
                        errors.capacity ? "is-invalid" : ""
                      }`}
                    />
                    {errors.capacity && (
                      <small className="text-danger">
                        {errors.capacity.message}
                      </small>
                    )}
                  </>
                )}
              />
            </div>
            <div className="my-2">
              <Controller
                name="active"
                control={control}
                render={({ field }) => {
         

                  return (
                    <>
                      <div className="form-check">
                        <input
                          type="radio"
                          id="building-active"
                          name={field.name}
                          className="form-check-input"
                          checked={field.value === true}
                          onChange={() => field.onChange(true)}
                        />
                        <label
                          htmlFor="building-active"
                          className="form-check-label"
                        >
                          فعال
                        </label>
                      </div>

                      <div className="form-check">
                        <input
                          type="radio"
                          id="building-inactive"
                          name={field.name}
                          className="form-check-input"
                          checked={field.value === false}
                          onChange={() => field.onChange(false)}
                        />
                        <label
                          htmlFor="building-inactive"
                          className="form-check-label"
                        >
                          غیرفعال
                        </label>
                      </div>
                    </>
                  );
                }}
              />
            </div>

            <button type="submit" className="btn btn-primary mt-2">
              ذخیره تغییرات
            </button>
            <button
              type="button"
              className="btn btn-outline-secondary mt-2 ms-1"
              onClick={() => navigate("/classRoom")}
            >
              انصراف
            </button>
          </form>
        </CardBody>
      </Card>
    </div>
  );
};

export default EditClassRoom;
