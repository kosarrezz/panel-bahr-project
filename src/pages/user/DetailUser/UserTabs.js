import { useState } from 'react'

const UserTabs = ({ selectedUser }) => {
  const [activeTab, setActiveTab] = useState('1')

  return (
    <div className='card p-2'>
      <div className='d-flex gap-2 border-bottom pb-2 mb-3'>
        <div
          onClick={() => setActiveTab('1')}
          className={`cursor-pointer px-3 py-2 rounded ${activeTab === '1' ? 'bg-primary text-white' : 'bg-light'}`}
        >
          اطلاعات هویتی
        </div>

        <div
          onClick={() => setActiveTab('2')}
          className={`cursor-pointer px-3 py-2 rounded ${activeTab === '2' ? 'bg-primary text-white' : 'bg-light'}`}
        >
          درباره و تماس
        </div>

        <div
          onClick={() => setActiveTab('3')}
          className={`cursor-pointer px-3 py-2 rounded ${activeTab === '3' ? 'bg-primary text-white' : 'bg-light'}`}
        >
          دوره‌ها و نقش‌ها
        </div>
      </div>

      <div>
        {activeTab === '1' && (
          <div className='p-2'>
            <p>نام: {selectedUser?.fName}</p>
            <p>نام خانوادگی: {selectedUser?.lName}</p>
            <p>نام کاربری: {selectedUser?.userName}</p>
            <p>کد ملی: {selectedUser?.nationalCode || 'ثبت نشده'}</p>
          </div>
        )}

        {activeTab === '2' && (
          <div className='p-2'>
            <p>ایمیل: {selectedUser?.gmail}</p>
            <p>شماره تماس: {selectedUser?.phoneNumber}</p>
            <p>تلگرام: {selectedUser?.telegramLink || 'ثبت نشده'}</p>
            <p>لینکدین: {selectedUser?.linkdinProfile || 'ثبت نشده'}</p>
            <hr />
            <p>درباره من: {selectedUser?.userAbout || 'توضیحی ثبت نشده است.'}</p>
          </div>
        )}

        {activeTab === '3' && (
          <div className='p-2'>
            <p>تعداد دوره‌ها: {selectedUser?.courses?.length || 0}</p>
            <p>تعداد رزروها: {selectedUser?.coursesReseves?.length || 0}</p>
            <p>تعداد نقش‌ها: {selectedUser?.roles?.length || 0}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default UserTabs
