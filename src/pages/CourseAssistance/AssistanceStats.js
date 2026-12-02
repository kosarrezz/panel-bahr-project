import { Users, UserCheck, Calendar, CheckSquare } from 'react-feather'
import { Row, Col } from 'reactstrap'
import StatsHorizontal from '@components/widgets/stats/StatsHorizontal'

const AssistanceStats = ({ reportData = {} }) => {
  const totalUsers = reportData?.allUser || 0
  const totalReserves = reportData?.allReserve || 0
  const acceptedReserves = reportData?.allReserveAccept || 0
  const activePercent = reportData?.activeUserPercent || 0

  const statsData = [
    {
      title: 'کل کاربران',
      count: Number(totalUsers).toLocaleString('fa-IR'),
      icon: <Users size={21} />,
      color: 'primary'
    },
    {
      title: 'کل رزروها',
      count: Number(totalReserves).toLocaleString('fa-IR'),
      icon: <Calendar size={21} />,
      color: 'warning'
    },
    {
      title: 'رزروهای تأیید شده',
      count: Number(acceptedReserves).toLocaleString('fa-IR'),
      icon: <CheckSquare size={21} />,
      color: 'success'
    },
    {
      title: 'درصد کاربران فعال',
      count: `${Number(activePercent).toLocaleString('fa-IR')}٪`,
      icon: <UserCheck size={21} />,
      color: 'info'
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

export default AssistanceStats
