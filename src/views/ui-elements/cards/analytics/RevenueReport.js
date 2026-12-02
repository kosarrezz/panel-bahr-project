import React, { useState, useEffect } from 'react'
import Chart from 'react-apexcharts'
import { getDashboardReportApi } from '../../../../services/report.service/reportservice'
import {
  Row,
  Col,
  Card,
  Button,
  CardTitle,
  DropdownMenu,
  DropdownItem,
  DropdownToggle,
  UncontrolledButtonDropdown
} from 'reactstrap'

const RevenueReport = ({
  primary = '#7367f0',
  warning = '#ff9f43'
}) => {
  const [reportData, setReportData] = useState(null)

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const result = await getDashboardReportApi()
        setReportData(result)
      } catch (error) {
        console.error('Error fetching dashboard report:', error)
      }
    }

    fetchReport()
  }, [])

  const data = {
    years: ['۱۴۰۲', '۱۴۰۳', '۱۴۰۴', '۱۴۰۵']
  }

  const displayPrice = reportData?.allPaymentCost 
    ? reportData.allPaymentCost.toLocaleString() 
    : '۸,۵۰۰'

  const displayBudget = reportData?.allReserve 
    ? reportData.allReserve 
    : '۲۴,۵۲۱'

  const revenueOptions = {
    chart: {
      stacked: true,
      type: 'bar',
      toolbar: {
        show: false
      }
    },
    grid: {
      padding: {
        top: -20,
        bottom: -10
      },
      yaxis: {
        lines: {
          show: false
        }
      }
    },
    xaxis: {
      categories: ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر'],
      labels: {
        style: {
          colors: '#b9b9c3',
          fontSize: '0.86rem'
        }
      },
      axisTicks: {
        show: false
      },
      axisBorder: {
        show: false
      }
    },
    legend: {
      show: false
    },
    dataLabels: {
      enabled: false
    },
    colors: [primary, warning],
    plotOptions: {
      bar: {
        columnWidth: '17%',
        borderRadius: 4,
        borderRadiusWhenStacked: 'all',
        borderRadiusApplication: 'start'
      }
    },
    yaxis: {
      labels: {
        style: {
          colors: '#b9b9c3',
          fontSize: '0.86rem'
        }
      }
    }
  }

  const revenueSeries = [
    {
      name: 'درآمد',
      data: [95, 177, 284, 256, 105, 63, 168, 218, 72]
    },
    {
      name: 'هزینه',
      data: [-145, -80, -60, -180, -100, -60, -85, -75, -100]
    }
  ]

  const budgetSeries = [
    {
      name: 'بودجه',
      data: [61, 48, 69, 52, 60, 40, 79, 60, 59, 43, 62]
    },
    {
      name: 'بودجه قبلی',
      data: [20, 10, 30, 15, 23, 0, 25, 15, 20, 5, 27]
    }
  ]

  const budgetOptions = {
    chart: {
      toolbar: {
        show: false
      },
      zoom: {
        enabled: false
      },
      type: 'line',
      sparkline: {
        enabled: true
      }
    },
    stroke: {
      curve: 'smooth',
      dashArray: [0, 5],
      width: [2, 2]
    },
    colors: [primary, '#dcdae3'],
    tooltip: {
      enabled: false
    }
  }

  return (
    <Card className='card-revenue-budget'>
      <Row className='mx-0'>
        <Col className='revenue-report-wrapper' md='8' xs='12'>
          <div className='d-sm-flex justify-content-between align-items-center mb-3'>
            <CardTitle className='mb-50 mb-sm-0'>گزارش درآمد</CardTitle>

            <div className='d-flex align-items-center'>
              <div className='d-flex align-items-center me-2'>
                <span className='bullet bullet-primary me-50 cursor-pointer'></span>
                <span>درآمد</span>
              </div>

              <div className='d-flex align-items-center'>
                <span className='bullet bullet-warning me-50 cursor-pointer'></span>
                <span>هزینه</span>
              </div>
            </div>
          </div>

          <Chart
            id='revenue-report-chart'
            type='bar'
            height='230'
            options={revenueOptions}
            series={revenueSeries}
          />
        </Col>

        <Col className='budget-wrapper' md='4' xs='12'>
          <UncontrolledButtonDropdown>
            <DropdownToggle
              className='budget-dropdown'
              outline
              color='primary'
              size='sm'
              caret
            >
              ۱۴۰۵
            </DropdownToggle>

            <DropdownMenu>
              {data.years.map(year => (
                <DropdownItem className='w-100' key={year}>
                  {year}
                </DropdownItem>
              ))}
            </DropdownMenu>
          </UncontrolledButtonDropdown>

          <h2 className='mb-25'>{displayPrice} تومان</h2>

          <div className='d-flex justify-content-center'>
            <span className='fw-bolder me-25'>مجموع رزروها:</span>
            <span>{displayBudget}</span>
          </div>

          <Chart
            id='budget-chart'
            type='line'
            height='80'
            options={budgetOptions}
            series={budgetSeries}
          />

          <Button color='primary'>افزایش بودجه</Button>
        </Col>
      </Row>
    </Card>
  )
}

export default RevenueReport
