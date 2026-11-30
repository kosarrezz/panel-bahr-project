import { Cpu, CheckCircle, FileText, Users } from 'react-feather'
import { Row, Col } from 'reactstrap'
import StatsHorizontal from '@components/widgets/stats/StatsHorizontal'

const NewsStats = ({ reportData, totalNews }) => { 
  const allUser = reportData?.allUser || 0
  const activeUserPercent = reportData?.activeUserPercent || 0
  const interActiveUserPercent = reportData?.interActiveUserPercent || 0

  const statsData = [
    {
      title: 'کل اخبار',
      count: totalNews ? Number(totalNews).toLocaleString('fa-IR') : '۰',
      icon: <FileText size={21} />,
      color: 'primary'
    },
    {
      title: 'کل مخاطبین',
      count: Number(allUser).toLocaleString('fa-IR'),
      icon: <Users size={21} />,
      color: 'info'
    },
    {
      title: 'مخاطبان فعال',
      count: `${Number(activeUserPercent).toLocaleString('fa-IR')}٪`, 
      icon: <CheckCircle size={21} />,
      color: 'success'
    },
    {
      title: 'نرخ تعامل',
      count: `${Number(interActiveUserPercent).toLocaleString('fa-IR')}٪`,
      icon: <Cpu size={21} />,
      color: 'warning'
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

export default NewsStats
