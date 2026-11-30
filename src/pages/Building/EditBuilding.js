import { useParams, useNavigate } from "react-router-dom";
import { Spinner, Card, CardBody } from "reactstrap";
import { useForm, Controller } from "react-hook-form";
import { useEffect, useState } from "react";
import {
  updateBuildingApi,
  getBuildingByIdApi,
  activeAndDeactiveBuildingApi,
} from "../../services/buildingService/buildingService";
import toast from "react-hot-toast";

const EditBuilding = () => {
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
      buildingName: "",
      floor: "",
      latitude: "",
      longitude: "",
      active: true,
    },
  });

  useEffect(() => {
    const fetchId = async () => {
      try {
        const res = await getBuildingByIdApi(id);
        reset({
          buildingName: res.buildingName ?? "",
          floor: res.floor ?? "",
          latitude: res.latitude ?? "",
          longitude: res.longitude ?? "",
          active: Boolean(res.active),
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
      const buildingData = {
        id,
        buildingName: data.buildingName,
        floor: Number(data.floor),
        latitude: data.latitude,
        longitude: data.longitude,
      };
      await updateBuildingApi(buildingData);
      await activeAndDeactiveBuildingApi({
        id,
        active: Boolean(data.active),
      });

      toast.success("ویرایش ساختمان با موفقیت انجام شد");
      navigate("/building");
    } catch (error) {
      toast.error(error.response?.data?.message || "خطا در ویرایش ساختمان");
    }
  };

  if (loading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "300px" }}
      >
        <Spinner color="primary" />
        <span className="ms-1">در حال بارگذاری اطلاعات ساختمان...</span>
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
              <label htmlFor="buildingName">نام ساختمان</label>
              <Controller
                name="buildingName"
                control={control}
                rules={{ required: "نام ساختمان الزامی است" }}
                render={({ field }) => (
                  <>
                    <input
                      {...field}
                      id="buildingName"
                      type="text"
                      className={`form-control ${
                        errors.buildingName ? "is-invalid" : ""
                      }`}
                    />
                    {errors.buildingName && (
                      <small className="text-danger">
                        {errors.buildingName.message}
                      </small>
                    )}
                  </>
                )}
              />
            </div>

            <div className="mb-1">
              <label htmlFor="floor">طبقه برگزاری دوره</label>
              <Controller
                name="floor"
                control={control}
                rules={{ required: " طبقه برگزاری دوره الزامی است" }}
                render={({ field }) => (
                  <>
                    <input
                      {...field}
                      type="text"
                      id="floor"
                      className={`form-control ${
                        errors.floor ? "is-invalid" : ""
                      }`}
                    />
                    {errors.floor && (
                      <small className="text-danger">
                        {errors.floor.message}
                      </small>
                    )}
                  </>
                )}
              />
            </div>

            <div className="mb-1">
              <label htmlFor="latitude">عرض ساختمان </label>
              <Controller
                name="latitude"
                control={control}
                rules={{ required: "عرض ساختمان  الزامی است" }}
                render={({ field }) => (
                  <>
                    <input
                      {...field}
                      id="text"
                      className={`form-control ${
                        errors.latitude ? "is-invalid" : ""
                      }`}
                    />
                    {errors.latitude && (
                      <small className="text-danger">
                        {errors.latitude.message}
                      </small>
                    )}
                  </>
                )}
              />
            </div>

            <div className="mb-1">
              <label htmlFor="longitude">طول ساخنمان </label>
              <Controller
                name="longitude"
                control={control}
                rules={{ required: "طول ساختمان الزامی است" }}
                render={({ field }) => (
                  <>
                    <input
                      {...field}
                      type="text"
                      id="longitude"
                      className={`form-control ${
                        errors.longitude ? "is-invalid" : ""
                      }`}
                    />
                    {errors.longitude && (
                      <small className="text-danger">
                        {errors.longitude.message}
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
              onClick={() => navigate("/building")}
            >
              انصراف
            </button>
          </form>
        </CardBody>
      </Card>
    </div>
  );
};

export default EditBuilding;
