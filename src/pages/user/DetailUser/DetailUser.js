import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Row, Col, Spinner } from 'reactstrap'
import { getUserById } from '../../../services/user/user-services'
import UserInfoCard from './UserInfoCard'
import UserTabs from './UserTabs'

const DetailUser = () => {
  const { id } = useParams()
  const [userData, setUserData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true)
        const data = await getUserById(id)
        setUserData(data)
      } catch (error) {
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchUser()
    }
  }, [id])

  if (loading) {
    return (
      <div className='d-flex justify-content-center my-5'>
        <Spinner color='primary' />
      </div>
    )
  }

  if (!userData) {
    return <div className='text-center my-5'>اطلاعات کاربر یافت نشد.</div>
  }

  return (
    <div className='app-user-view'>
      <Row>
        <Col xl='4' lg='5' xs={{ order: 1 }} md={{ order: 0, size: 5 }}>
          <UserInfoCard selectedUser={userData} />
        </Col>
        <Col xl='8' lg='7' xs={{ order: 0 }} md={{ order: 1, size: 7 }}>
          <UserTabs selectedUser={userData} />
        </Col>
      </Row>
    </div>
  )
}

export default DetailUser
