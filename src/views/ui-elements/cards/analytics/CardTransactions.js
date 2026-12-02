import { useEffect, useState } from 'react'
import Avatar from '@components/avatar'
import * as Icon from 'react-feather'
import { Card, CardHeader, CardTitle, CardBody } from 'reactstrap'
import { getDashboardReportApi } from '../../../../services/report.service/reportservice'

const CardTransactions = () => {
  const [reportData, setReportData] = useState(null)

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const response = await getDashboardReportApi()
        setReportData(response)
      } catch (error) {
        console.error('Error fetching dashboard report:', error)
      }
    }
    fetchReport()
  }, [])

  const transactionsArr = [
    {
      title: 'مجموع پرداخت‌ها',
      color: 'light-success',
      subtitle: 'کل درآمد ثبت شده',
      amount: reportData ? `+ ${reportData.allPaymentCost} تومان` : '+ $480',
      Icon: Icon['DollarSign']
    },
    {
      title: 'رزرو ها',
      color: 'light-primary',
      subtitle: 'مجموع رزروها',
      amount: reportData ? `${reportData.allReserve}` : '- $74',
      Icon: Icon['Pocket'],
      down: false
    },
    {
      title: 'رزروهای تایید شده',
      color: 'light-danger',
      subtitle: 'رزروهای تایید شده',
      amount: reportData ? `${reportData.allReserveAccept}` : '+ $590',
      Icon: Icon['Check']
    },
    {
      title: 'مجموع کاربر ها',
      color: 'light-warning',
      subtitle: 'مجموع کاربران',
      amount: reportData ? `${reportData.allUser}` : '- $12',
      Icon: Icon['Users'],
      down: false
    }
  ]

  const renderTransactions = () => {
    return transactionsArr.map(item => {
      return (
        <div key={item.title} className='transaction-item mb-1'>
          <div className='d-flex align-items-center'>
            <Avatar className='rounded me-1' color={item.color} icon={<item.Icon size={18} />} />
            <div>
              <h6 className='transaction-title mb-0'>{item.title}</h6>
              <small className='text-muted'>{item.subtitle}</small>
            </div>
          </div>
          <div className={`fw-bolder ${item.down ? 'text-danger' : 'text-success'}`}>{item.amount}</div>
        </div>
      )
    })
  }

  return (
    <Card className='card-transaction'>
      <CardHeader>
        <CardTitle tag='h4'>تراکنش‌ها و گزارش‌ها</CardTitle>
        <Icon.MoreVertical size={18} className='cursor-pointer' />
      </CardHeader>
      <CardBody>{renderTransactions()}</CardBody>
    </Card>
  )
}

export default CardTransactions
