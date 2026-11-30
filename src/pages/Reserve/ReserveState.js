import { Cpu, CheckCircle, FileText } from 'react-feather' 
import { Row, Col } from 'reactstrap'
import StatsHorizontal from '@components/widgets/stats/StatsHorizontal'

const ReserveState = ({ reserves = [] }) => {
  const totalReserves = reserves.length

  const acceptedReserves = reserves.filter(item => item.accept).length

  const pendingReserves = reserves.filter(item => !item.accept).length

  const statsData = [
    {
      title: 'کل رزروها',
      count: totalReserves.toLocaleString('fa-IR'),
      icon: <Cpu size={21} />,
      color: 'primary'
    },
    {
      title: 'رزروهای تایید شده',
      count: acceptedReserves.toLocaleString('fa-IR'),
      icon: <CheckCircle size={21} />,
      color: 'success'
    },
    {
      title: 'در انتظار تایید',
      count: pendingReserves.toLocaleString('fa-IR'),
      icon: <FileText size={21} />,
      color: 'warning'
    }
  ]

  return (
    <Row className="mb-2">
      {statsData.map((item, index) => (
        <Col key={index} lg='4' sm='6'>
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

export default ReserveState
