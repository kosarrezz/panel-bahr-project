import { useState, useEffect } from 'react'
import Avatar from '@components/avatar'
import { getClassRoomList } from '../../../../services/classRoomService/classRoomService'

import { Calendar, MapPin } from 'react-feather'
import { Card, CardTitle, CardBody, CardText } from 'reactstrap'
import illustration from '@src/assets/images/pages/email.svg'

const CardMeetup = () => {
  const [classroom, setClassroom] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchLatestClass = async () => {
      try {
        const data = await getClassRoomList()
        if (data && data.length > 0) {
          setClassroom(data[0]) 
        }
      } catch (error) {
        console.error("خطا در دریافت کلاس‌ها", error)
      } finally {
        setLoading(false)
      }
    }

    fetchLatestClass()
  }, [])

  return (
    <Card className='card-developer-meetup'>
      <div className='meetup-img-wrapper rounded-top text-center'>
        <img src={illustration} height='170' />
      </div>
      <CardBody>
        <div className='meetup-header d-flex align-items-center'>
          <div className='meetup-day'>
            <h6 className='mb-0'>ظرفیت</h6>
            <h3 className='mb-0'>{classroom ? classroom.capacity : '--'}</h3>
          </div>
          <div className='my-auto'>
            <CardTitle tag='h4' className='mb-25'>
              {classroom ? classroom.classRoomName : 'در حال بارگذاری...'}
            </CardTitle>
            <CardText className='mb-0'>مدیریت کلاس‌های آموزشی</CardText>
          </div>
        </div>
        <div className='d-flex'>
          <Avatar color='light-primary' className='rounded me-1' icon={<Calendar size={18} />} />
          <div>
            <h6 className='mb-0'>شناسه کلاس</h6>
            <small>{classroom ? `ID: ${classroom.id}` : '---'}</small>
          </div>
        </div>
        <div className='d-flex mt-2'>
          <Avatar color='light-primary' className='rounded me-1' icon={<MapPin size={18} />} />
          <div>
            <h6 className='mb-0'>{classroom?.building?.buildingName || 'ساختمان نامشخص'}</h6>
            <small>{classroom?.building ? `طبقه ${classroom.building.floor}` : '---'}</small>
          </div>
        </div>
      </CardBody>
    </Card>
  )
}

export default CardMeetup
