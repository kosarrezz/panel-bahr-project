import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Row, Col, Spinner } from 'reactstrap'
import { getCourseById } from '../../../services/courses/course.service'
import CourseInfoCard from './CourseInfoCard'
import CourseTabs from './CourseTabs'

const DetailCourse = () => {
  const { id } = useParams()
  const [courseData, setCourseData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        setLoading(true)
        const data = await getCourseById(id)
        setCourseData(data)
      } catch (error) {
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchCourse()
    }
  }, [id])

  if (loading) {
    return (
      <div className='d-flex justify-content-center my-5'>
        <Spinner color='primary' />
      </div>
    )
  }

  if (!courseData) {
    return <div className='text-center my-5'>اطلاعات دوره یافت نشد.</div>
  }

  return (
    <div className='app-user-view'>
      <Row>
        <Col xl='4' lg='5' xs={{ order: 1 }} md={{ order: 0, size: 5 }}>
          <CourseInfoCard selectedCourse={courseData} />
        </Col>
        <Col xl='8' lg='7' xs={{ order: 0 }} md={{ order: 1, size: 7 }}>
          <CourseTabs selectedCourse={courseData} />
        </Col>
      </Row>
    </div>
  )
}

export default DetailCourse
