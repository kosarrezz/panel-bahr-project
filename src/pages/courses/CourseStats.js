import { Cpu, CheckCircle, FileText, Users } from "react-feather";
import { Row, Col } from "reactstrap";
import StatsHorizontal from "@components/widgets/stats/StatsHorizontal";
const CourseStats = ({ reportData, totalCourses }) => {
  const statsData = [
    {
      title: "کل دوره‌ها",
      count: totalCourses?.toLocaleString("fa-IR") || "۰",
      icon: <Cpu size={21} />,
      color: "primary",
    },
    {
      title: "کل ثبت نام ها",
      count: reportData?.allReserve?.toLocaleString("fa-IR") || "۰",
      icon: <CheckCircle size={21} />,
      color: "success",
    },
    {
      title: "رزرو های تایید شده",
      count: reportData?.allReserveAccept?.toLocaleString("fa-IR") || "۰",
      icon: <FileText size={21} />,
      color: "warning",
    },
    {
      title: "کل کاربران",
      count: reportData?.allUser?.toLocaleString("fa-IR") || "۰",
      icon: <Users size={21} />,
      color: "info",
    },
  ];

  return (
    <Row>
      {statsData.map((item, index) => (
        <Col key={index} lg="3" sm="6">
          <StatsHorizontal
            icon={item.icon}
            color={item.color}
            stats={item.count}
            statTitle={item.title}
          />
        </Col>
      ))}
    </Row>
  );
};
export default CourseStats;
