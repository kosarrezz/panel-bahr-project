import { Home, CheckCircle, XCircle, Users } from "react-feather";
import { Row, Col } from "reactstrap";
import StatsHorizontal from "@components/widgets/stats/StatsHorizontal";

const ClassRoomStats = ({ classRoomList = [] }) => {
  const totalClassRooms = classRoomList.length;
  const activeBuildingClasses = classRoomList.filter(
    (item) => item.building?.active,
  ).length;
  const deactiveBuildingClasses = classRoomList.filter(
    (item) => item.building?.active === false,
  ).length;

  const totalCapacity = classRoomList.reduce(
    (acc, curr) => acc + (Number(curr.capacity) || 0),
    0,
  );

  const statsData = [
    {
      title: "کل کلاس‌ها",
      count: totalClassRooms.toLocaleString("fa-IR"),
      icon: <Home size={21} />,
      color: "primary",
    },
    {
      title: "ساختمان‌های فعال",
      count: activeBuildingClasses.toLocaleString("fa-IR"),
      icon: <CheckCircle size={21} />,
      color: "success",
    },
    {
      title: "ساختمان‌های غیرفعال",
      count: deactiveBuildingClasses.toLocaleString("fa-IR"),
      icon: <XCircle size={21} />,
      color: "danger",
    },
    {
      title: "مجموع ظرفیت کلاس‌ها",
      count: totalCapacity.toLocaleString("fa-IR"),
      icon: <Users size={21} />,
      color: "warning",
    },
  ];

  return (
    <Row className="mb-2">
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

export default ClassRoomStats;
