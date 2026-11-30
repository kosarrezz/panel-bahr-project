import { Home, CheckCircle, XCircle, Layers } from 'react-feather'
import { Row, Col } from 'reactstrap'
import StatsHorizontal from '@components/widgets/stats/StatsHorizontal'

const BuildingStats = ({ buildingList = [] }) => {
  const totalBuildings = buildingList.length

  const activeBuildings = buildingList.filter(item => item.active).length

  const deactiveBuildings = buildingList.filter(item => !item.active).length

  const totalFloors = buildingList.reduce((acc, curr) => acc + (Number(curr.floor) || 0), 0)

  const statsData = [
    {
      title: 'کل ساختمان‌ها',
      count: totalBuildings.toLocaleString('fa-IR'),
      icon: <Home size={21} />,
      color: 'primary'
    },
    {
      title: 'ساختمان‌های فعال',
      count: activeBuildings.toLocaleString('fa-IR'),
      icon: <CheckCircle size={21} />,
      color: 'success'
    },
    {
      title: 'ساختمان‌های غیرفعال',
      count: deactiveBuildings.toLocaleString('fa-IR'),
      icon: <XCircle size={21} />,
      color: 'danger'
    },
    {
      title: 'مجموع طبقات',
      count: totalFloors.toLocaleString('fa-IR'),
      icon: <Layers size={21} />,
      color: 'warning'
    }
  ]

  return (
    <Row className="mb-2">
      {statsData.map((item, index) => (
        <Col key={index} lg='3' sm='6'>
          <StatsHorizontal
            icon={item.icon}
            color={item.color}
            stats={item.count}
            statTitle={item.title}
          />
        </Col>
      ))}
    </Row>
  )
}

export default BuildingStats
