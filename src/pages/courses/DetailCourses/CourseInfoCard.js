import { Card, CardBody, Badge, Button } from "reactstrap";
import { Heart, Users, Edit, Star } from "react-feather";
import { useNavigate } from "react-router-dom";

const CourseInfoCard = ({ selectedCourse }) => {
  const navigate = useNavigate();

  const getStatusColor = () => {
    return selectedCourse?.isActive ? "light-success" : "light-danger";
  };
  const courseRating = Number(
    selectedCourse?.currentRate || selectedCourse?.courseRate || 0,
  );

  return (
    <Card className="border-0 shadow-sm">
      <CardBody className="pt-2">
        <div className="d-flex align-items-center flex-column text-center">
          <div className="position-relative mb-2">
            <img
              height="130"
              width="130"
              alt="course-image"
              src={
                selectedCourse?.imageAddress ||
                "https://via.placeholder.com/130"
              }
              className="img-fluid rounded shadow-sm"
              style={{ objectFit: "cover" }}
              onError={(e) => {
                e.target.src = "https://via.placeholder.com/130";
              }}
            />
          </div>

          <h4 className="fw-bolder mb-50">
            {selectedCourse?.title || "بدون عنوان"}
          </h4>
          <Badge color={getStatusColor()} className="px-1 py-50">
            {selectedCourse?.isActive ? "فعال" : "غیر فعال"}
          </Badge>
        </div>

        <div className="d-flex justify-content-around my-2 py-1 bg-light rounded">
          <div className="d-flex align-items-center">
            <div className="avatar bg-light-primary p-50 me-1 rounded">
              <Users size={18} />
            </div>
            <div>
              <h5 className="mb-0 fw-bolder">
                {selectedCourse?.courseStudent?.length || 0}
              </h5>
              <small className="text-muted">دانشجویان</small>
            </div>
          </div>

          <div className="d-flex align-items-center">
            <div className="avatar bg-light-danger p-50 me-1 rounded">
              <Heart size={18} />
            </div>
            <div>
              <h5 className="mb-0 fw-bolder">
                {selectedCourse?.likeCount || 0}
              </h5>
              <small className="text-muted">علاقه‌مندی</small>
            </div>
          </div>
        </div>

        <h5 className="fw-bolder border-bottom pb-50 mb-1 mt-2 text-primary">
          اطلاعات دوره
        </h5>

        <div className="info-container">
          <ul className="list-unstyled mb-0">
            <li className="d-flex justify-content-between align-items-center py-50 border-bottom border-light">
              <span className="fw-bold text-secondary">مدرس:</span>
              <span className="fw-bolder text-dark">
                {selectedCourse?.teacherName || "ثبت نشده"}
              </span>
            </li>

            <li className="d-flex justify-content-between align-items-center py-50 border-bottom border-light">
              <span className="fw-bold text-secondary">قیمت:</span>
              <Badge color="light-success" className="fw-bolder fs-6">
                {selectedCourse?.cost
                  ? Number(selectedCourse.cost).toLocaleString("fa-IR")
                  : 0}{" "}
                تومان
              </Badge>
            </li>

            <li className="d-flex justify-content-between align-items-center py-50 border-bottom border-light">
              <span className="fw-bold text-secondary">ظرفیت دوره:</span>
              <span className="text-dark">
                {selectedCourse?.capacity || 0} نفر
              </span>
            </li>

            <li className="d-flex justify-content-between align-items-center py-50 border-bottom border-light">
              <span className="fw-bold text-secondary">سطح دوره:</span>
              <Badge color="light-info">
                {selectedCourse?.courseLevelName || "تعیین نشده"}
              </Badge>
            </li>

            <li className="d-flex justify-content-between align-items-center py-50 border-bottom border-light">
              <span className="fw-bold text-secondary">نوع برگزاری:</span>
              <span className="text-dark">
                {selectedCourse?.courseTypeName || "تعیین نشده"}
              </span>
            </li>

            <li className="d-flex justify-content-between align-items-center py-50">
              <span className="fw-bold text-secondary">کلاس درس:</span>
              <span className="text-dark">
                {selectedCourse?.courseClassRoomName || "تعیین نشده"}
              </span>
            </li>
            <li className="d-flex justify-content-between align-items-center py-50 border-bottom border-light">
              <span className="fw-bold text-secondary">امتیاز دوره:</span>
              <div className="d-flex align-items-center">
                {[1, 2, 3, 4, 5].map((item) => (
                  <Star
                    key={item}
                    size={16}
                    className={
                      item <= Math.round(courseRating)
                        ? "text-warning"
                        : "text-muted"
                    }
                    fill={item <= Math.round(courseRating) ? "#ff9f43" : "none"}
                  />
                ))}
                <span className="ms-50 fw-bolder text-dark">
                  ({courseRating > 0 ? courseRating.toFixed(1) : "۰"})
                </span>
              </div>
            </li>
          </ul>
        </div>

        <div className="pt-2">
          <Button
            color="primary"
            className="w-100 shadow-sm"
            disabled={!selectedCourse?.courseId}
            onClick={() =>
              selectedCourse?.courseId &&
              navigate(`/courses/edit/${selectedCourse.courseId}`)
            }
          >
            <Edit size={15} className="align-middle me-50" />
            <span className="align-middle">ویرایش اطلاعات دوره</span>
          </Button>
        </div>
      </CardBody>
    </Card>
  );
};

export default CourseInfoCard;
