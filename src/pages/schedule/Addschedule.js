import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  Row,
  Col,
  Form,
  FormGroup,
  Label,
  Input,
  Button,
  Spinner,
} from "reactstrap";
import { ArrowRight, Plus } from "react-feather";
import toast from "react-hot-toast";
import { addSingleScheduleApi } from "../../services/schedule-services/schedule-services";
import { getCourseListApi } from "../../services/courses/course.service";
import { getCourseGroupsApi } from "../../services/CourseGroups/CourseGroupsServices";

const AddSchedule = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);

  const [courses, setCourses] = useState([]);
  const [groups, setGroups] = useState([]);

  const [formData, setFormData] = useState({
    currentCursId: "",
    courseGroupId: "",
    startDate: "",
    startTime: "",
    endTime: "",
    weekNumber: 1,
    rowEffect: 1,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setFetchLoading(true);

        const coursesRes = await getCourseListApi({
          PageNumber: 1,
          RowsOfPage: 100,
        });
        const groupsRes = await getCourseGroupsApi();

        setCourses(coursesRes?.courseDtos || []);
        setGroups(groupsRes?.courseGroupDtos || []);
      } catch (err) {
        toast.error("خطا در دریافت اطلاعات");
      } finally {
        setFetchLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.currentCursId || !formData.courseGroupId) {
      toast.error("لطفاً دوره و گروه را انتخاب کنید");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        courseGroupId: formData.courseGroupId,
        startDate: formData.startDate
          ? new Date(formData.startDate).toISOString()
          : "",
        startTime: formData.startTime,
        endTime: formData.endTime,
        weekNumber: Number(formData.weekNumber),
        rowEffect: Number(formData.rowEffect),
      };

      const res = await addSingleScheduleApi(formData.currentCursId, payload);

      if (res) {
        toast.success("جلسه با موفقیت افزوده شد");
        navigate("/schedule");
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "خطا در ثبت جلسه");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-schedule-wrapper">
      <Card>
        <CardHeader className="d-flex justify-content-between align-items-center">
          <CardTitle tag="h4" className="mb-0">
            افزودن جلسه جدید
          </CardTitle>
          <Button
            color="secondary"
            outline
            size="sm"
            className="d-flex align-items-center gap-1"
            onClick={() => navigate("/schedule")}
          >
            <ArrowRight size={16} />
            بازگشت به لیست
          </Button>
        </CardHeader>

        <CardBody>
          {fetchLoading ? (
            <div className="d-flex justify-content-center py-5">
              <Spinner color="primary" />
            </div>
          ) : (
            <Form onSubmit={handleSubmit}>
              <Row>
                <Col md="6">
                  <FormGroup>
                    <Label for="currentCursId">انتخاب دوره</Label>
                    <Input
                      type="select"
                      name="currentCursId"
                      id="currentCursId"
                      value={formData.currentCursId}
                      onChange={handleChange}
                      required
                    >
                      <option value="">دوره مورد نظر را انتخاب کنید...</option>
                      {courses.map((course) => (
                        <option
                          key={course.courseId || course.id}
                          value={course.courseId || course.id}
                        >
                          {course.title}
                        </option>
                      ))}
                    </Input>
                  </FormGroup>
                </Col>

                <Col md="6">
                  <FormGroup>
                    <Label for="courseGroupId">انتخاب گروه دوره</Label>
                    <Input
                      type="select"
                      name="courseGroupId"
                      id="courseGroupId"
                      value={formData.courseGroupId}
                      onChange={handleChange}
                      required
                    >
                      <option value="">گروه مورد نظر را انتخاب کنید...</option>
                      {groups.map((group) => (
                        <option
                          key={group.groupId || group.id}
                          value={group.groupId || group.id}
                        >
                          {group.groupName}
                        </option>
                      ))}
                    </Input>
                  </FormGroup>
                </Col>

                <Col md="4">
                  <FormGroup>
                    <Label for="startDate">تاریخ شروع</Label>
                    <Input
                      type="date"
                      name="startDate"
                      id="startDate"
                      value={formData.startDate}
                      onChange={handleChange}
                      required
                    />
                  </FormGroup>
                </Col>

                <Col md="4">
                  <FormGroup>
                    <Label for="startTime">زمان شروع</Label>
                    <Input
                      type="time"
                      name="startTime"
                      id="startTime"
                      value={formData.startTime}
                      onChange={handleChange}
                      required
                    />
                  </FormGroup>
                </Col>

                <Col md="4">
                  <FormGroup>
                    <Label for="endTime">زمان پایان</Label>
                    <Input
                      type="time"
                      name="endTime"
                      id="endTime"
                      value={formData.endTime}
                      onChange={handleChange}
                      required
                    />
                  </FormGroup>
                </Col>

                <Col md="6">
                  <FormGroup>
                    <Label for="weekNumber">شماره هفته</Label>
                    <Input
                      type="number"
                      name="weekNumber"
                      id="weekNumber"
                      min="1"
                      value={formData.weekNumber}
                      onChange={handleChange}
                      required
                    />
                  </FormGroup>
                </Col>

                <Col md="6">
                  <FormGroup>
                    <Label for="rowEffect">اثر سطر (rowEffect)</Label>
                    <Input
                      type="number"
                      name="rowEffect"
                      id="rowEffect"
                      min="1"
                      value={formData.rowEffect}
                      onChange={handleChange}
                      required
                    />
                  </FormGroup>
                </Col>
              </Row>

              <div className="d-flex justify-content-end mt-3">
                <Button
                  color="primary"
                  type="submit"
                  disabled={loading}
                  className="d-flex align-items-center gap-1"
                >
                  {loading ? <Spinner size="sm" /> : <Plus size={16} />}
                  ثبت جلسه
                </Button>
              </div>
            </Form>
          )}
        </CardBody>
      </Card>
    </div>
  );
};

export default AddSchedule;
