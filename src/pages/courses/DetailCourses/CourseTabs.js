import { useState } from 'react'

const CourseTabs = ({ selectedCourse }) => {
  const [activeTab, setActiveTab] = useState('1')

  const students = selectedCourse?.courseStudent || []



  
  const parseDescription = (text) => {
    if (!text) return 'توضیحاتی ثبت نشده است.'
    try {
      const data = JSON.parse(text)
      if (data.blocks) {
        return data.blocks.map(item => item.data.text).join(' ')
      }
      return text
    } catch {
      return text
    }
  }

  return (
    <div className='card p-2 border-0 shadow-sm'>
      <div className='d-flex gap-2 border-bottom pb-2 mb-3'>
        <div
          onClick={() => setActiveTab('1')}
          className={`cursor-pointer px-3 py-2 rounded ${activeTab === '1' ? 'bg-primary text-white' : 'bg-light'}`}
        >
          دانشجویان ({students.length})
        </div>

        <div
          onClick={() => setActiveTab('2')}
          className={`cursor-pointer px-3 py-2 rounded ${activeTab === '2' ? 'bg-primary text-white' : 'bg-light'}`}
        >
          توضیحات دوره
        </div>

        <div
          onClick={() => setActiveTab('3')}
          className={`cursor-pointer px-3 py-2 rounded ${activeTab === '3' ? 'bg-primary text-white' : 'bg-light'}`}
        >
          سرفصل‌ها
        </div>
      </div>

      <div>
        {activeTab === '1' && (
          <div>
            {students.length > 0 ? (

              <div className='d-flex flex-column gap-2'>

                {students.map((student, index) => (
                  <div key={index} className='d-flex justify-content-between align-items-center p-2 border rounded bg-light'>
                    <div className='d-flex gap-2'>
                      <span>{index + 1}.</span>
                      <span>{student.studentName || 'نام دانشجو'}</span>
                    </div>
                    <span className='badge bg-success'>ثبت‌نام شده</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className='text-center py-3 text-muted'>
                دانشجویی ثبت نشده است.
              </div>
            )}
          </div>
        )}

        {activeTab === '2' && (
          <div className='p-2'>
            <p className='text-muted' style={{ lineHeight: '2' }}>
              {parseDescription(selectedCourse?.describe || selectedCourse?.miniDescribe)}
            </p>
          </div>
        )}

        {activeTab === '3' && (
          <div className='text-center py-3 text-muted'>
            سرفصل‌ها به زودی اضافه می‌شود.
          </div>
        )}
      </div>
    </div>
  )
}

export default CourseTabs
