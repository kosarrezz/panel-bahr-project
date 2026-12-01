import { Card, CardBody, Badge, Button, Row, Col } from 'reactstrap'
import { useNavigate } from 'react-router-dom'
import { Check, X, Shield, Phone, Mail, User, Send, BookOpen, Bookmark, UserCheck } from 'react-feather'

const UserInfoCard = ({ selectedUser }) => {
  const navigate = useNavigate()

  if (!selectedUser) {
    return (
      <Card className='border-0 shadow-sm'>
        <CardBody className='text-center text-muted py-3'>
          اطلاعات کاربر یافت نشد.
        </CardBody>
      </Card>
    )
  }

  return (
    <Card className='border-0 shadow-sm'>
      <CardBody className='pt-2'>
        <div className='position-relative mb-2 d-flex justify-content-center'>
          {selectedUser.currentPictureAddress ? (
            <img
              height='100'
              width='100'
              src={selectedUser.currentPictureAddress}
              className='rounded-circle border mb-1 shadow-sm'
            />
          ) : (
            <div
              className='rounded-circle border d-flex align-items-center justify-content-center bg-light-secondary text-secondary mb-1 shadow-sm'
              style={{ height: '100px', width: '100px' }}
            >
              <User size={48} />
            </div>
          )}
        </div>

        <div className='d-flex justify-content-around py-1 bg-light rounded text-center mb-2'>
          <div>
            <small className='text-muted d-block mb-25'>وضعیت حساب</small>
            <Badge color={selectedUser.active ? 'light-success' : 'light-danger'}>
              {selectedUser.active ? <Check size={12} className='me-25' /> : <X size={12} className='me-25' />}
              {selectedUser.active ? 'فعال' : 'غیرفعال'}
            </Badge>
          </div>
          <div>
            <small className='text-muted d-block mb-25'>نقش‌های کاربر</small>
            {selectedUser.roles?.length > 0 ? (
              selectedUser.roles.map((role, index) => (
                <Badge key={role.id || index} color='light-primary' className='me-25'>
                  {role.roleName || role.name}
                </Badge>
              ))
            ) : (
              <Badge color='light-secondary'>بدون نقش</Badge>
            )}
          </div>
        </div>

        <Row className='g-1 text-center mb-2'>
          <Col xs='4'>
            <div className='border rounded p-50 bg-white'>
              <BookOpen size={16} className='text-primary mb-25' />
              <h6 className='fw-bold mb-25'>{selectedUser.courses?.length || 0}</h6>
              <small className='text-muted'>دوره‌ها</small>
            </div>
          </Col>
          <Col xs='4'>
            <div className='border rounded p-50 bg-white'>
              <UserCheck size={16} className='text-success mb-25' />
              <h6 className='fw-bold mb-25'>{selectedUser.courseStudent?.length || 0}</h6>
              <small className='text-muted'>شرکت‌کرده</small>
            </div>
          </Col>
          <Col xs='4'>
            <div className='border rounded p-50 bg-white'>
              <Bookmark size={16} className='text-warning mb-25' />
              <h6 className='fw-bold mb-25'>{selectedUser.courseReserve?.length || 0}</h6>
              <small className='text-muted'>رزروها</small>
            </div>
          </Col>
        </Row>

        <h6 className='fw-bold border-bottom pb-50 mb-1 text-primary'>
          <Shield size={14} className='me-50' /> مشخصات و ارتباطات
        </h6>

        <ul className='list-unstyled mb-2 small'>
          <li className='d-flex justify-content-between py-50 border-bottom'>
            <span className='text-muted'><User size={14} className='me-50' /> شناسه:</span>
            <span className='fw-bold'>{selectedUser.id}</span>
          </li>
          <li className='d-flex justify-content-between py-50 border-bottom'>
            <span className='text-muted'><Shield size={14} className='me-50' /> کد ملی:</span>
            <span>{selectedUser.nationalCode || 'ثبت نشده'}</span>
          </li>
          <li className='d-flex justify-content-between py-50 border-bottom'>
            <span className='text-muted'><Phone size={14} className='me-50' /> موبایل:</span>
            <span className='dir-ltr'>{selectedUser.phoneNumber || 'ثبت نشده'}</span>
          </li>
          <li className='d-flex justify-content-between py-50 border-bottom'>
            <span className='text-muted'><Mail size={14} className='me-50' /> ایمیل:</span>
            <span className='dir-ltr'>{selectedUser.gmail || 'ثبت نشده'}</span>
          </li>
          <li className='d-flex justify-content-between py-50'>
            <span className='text-muted'><Send size={14} className='me-50' /> تلگرام:</span>
            <span className='dir-ltr'>{selectedUser.telegramLink || 'ندارد'}</span>
          </li>
        </ul>

        <Button
          color='primary'
          className='w-100'
          onClick={() => navigate(`/users/edit/${selectedUser.id}`)}
        >
          ویرایش پروفایل کاربر
        </Button>
      </CardBody>
    </Card>
  )
}

export default UserInfoCard
