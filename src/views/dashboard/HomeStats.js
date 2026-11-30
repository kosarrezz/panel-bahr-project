
import { Users, UserCheck, AlertTriangle, Activity } from 'react-feather'
import { Row, Col } from 'reactstrap'
import StatsHorizontal from '@components/widgets/stats/StatsHorizontal'

const HomeStats = ({ reportData }) => {
  const allUser = reportData?.allUser || 0
  const inCompeletUserCount = reportData?.inCompeletUserCount || 0
  const activeUserPercent = reportData?.activeUserPercent || 0
  const interActiveUserPercent = reportData?.interActiveUserPercent || 0

  const statsData = [
    {
      title: 'کل کاربران',
      count: Number(allUser).toLocaleString('fa-IR'),
      icon: <Users size={21} />,
      color: 'primary'
    },
    {
      title: 'کاربران فعال',
      count: `${Number(activeUserPercent).toLocaleString('fa-IR')}٪`,
      icon: <UserCheck size={21} />,
      color: 'success'
    },
    {
      title: 'اطلاعات ناقص',
      count: Number(inCompeletUserCount).toLocaleString('fa-IR'),
      icon: <AlertTriangle size={21} />,
      color: 'warning'
    },
    {
      title: 'نرخ تعامل',
      count: `${Number(interActiveUserPercent).toLocaleString('fa-IR')}٪`,
      icon: <Activity size={21} />,
      color: 'info'
    }
  ]

  return (
    <Row>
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

export default HomeStats
