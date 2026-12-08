import { useState } from "react";

const UserTabs = ({ selectedUser, allCourses = [] }) => {
  const [activeTab, setActiveTab] = useState("1");

  const getCourseTitle = (courseId) => {
    if (!courseId || !allCourses?.length) return "نامشخص";
    const found = allCourses.find(
      (c) => c.courseId === courseId || c.id === courseId,
    );
    return found?.title || found?.courseTitle || "نامشخص";
  };

  return (
    <div className="card p-2">
      <div
        className="d-flex gap-1 border-bottom pb-2 mb-3"
        style={{ overflowX: "auto", flexWrap: "nowrap" }}
      >
        <div
          onClick={() => setActiveTab("1")}
          className={`flex-shrink-0 text-center cursor-pointer px-2 py-1 rounded ${
            activeTab === "1"
              ? "bg-primary text-white"
              : "bg-light text-secondary"
          }`}
          style={{ fontSize: "12px", whiteSpace: "nowrap" }}
        >
          اطلاعات هویتی
        </div>

        <div
          onClick={() => setActiveTab("2")}
          className={`flex-shrink-0 text-center cursor-pointer px-2 py-1 rounded ${
            activeTab === "2"
              ? "bg-primary text-white"
              : "bg-light text-secondary"
          }`}
          style={{ fontSize: "12px", whiteSpace: "nowrap" }}
        >
          درباره و تماس
        </div>

        <div
          onClick={() => setActiveTab("3")}
          className={`flex-shrink-0 text-center cursor-pointer px-2 py-1 rounded ${
            activeTab === "3"
              ? "bg-primary text-white"
              : "bg-light text-secondary"
          }`}
          style={{ fontSize: "12px", whiteSpace: "nowrap" }}
        >
          دوره‌ها و گروه های کاربر
        </div>

        <div
          onClick={() => setActiveTab("4")}
          className={`flex-shrink-0 text-center cursor-pointer px-2 py-1 rounded ${
            activeTab === "4"
              ? "bg-primary text-white"
              : "bg-light text-secondary"
          }`}
          style={{ fontSize: "12px", whiteSpace: "nowrap" }}
        >
          رزروها
        </div>
      </div>

      <div>
        {activeTab === "1" && (
          <div className="p-2">
            <p>نام: {selectedUser?.fName}</p>
            <p>نام خانوادگی: {selectedUser?.lName}</p>
            <p>نام کاربری: {selectedUser?.userName}</p>
            <p>کد ملی: {selectedUser?.nationalCode || "ثبت نشده"}</p>
          </div>
        )}

        {activeTab === "2" && (
          <div className="p-2">
            <p>ایمیل: {selectedUser?.gmail}</p>
            <p>شماره تماس: {selectedUser?.phoneNumber}</p>
            <p>تلگرام: {selectedUser?.telegramLink || "ثبت نشده"}</p>
            <p>لینکدین: {selectedUser?.linkdinProfile || "ثبت نشده"}</p>
            <hr />
            <p>
              درباره من: {selectedUser?.userAbout || "توضیحی ثبت نشده است."}
            </p>
          </div>
        )}

        {activeTab === "3" && (
          <div className="p-2">
            <h5 className="mb-2">دوره‌ها و گروه‌های کاربر</h5>
            {selectedUser?.courseStudent?.length > 0 ? (
              selectedUser.courseStudent.map((item, index) => (
                <div key={item.id || index} className="mb-3">
                  <p className="mb-1">ردیف: {index + 1}</p>
                  <p className="mb-1">
                    نام دوره: {getCourseTitle(item.courseId)}
                  </p>
                  <p className="mb-1">شناسه گروه: {item.courseGroupId}</p>
                  {index < selectedUser.courseStudent.length - 1 && <hr />}
                </div>
              ))
            ) : (
              <p className="text-muted">
                هیچ دوره‌ای برای این کاربر ثبت نشده است.
              </p>
            )}
          </div>
        )}

        {activeTab === "4" && (
          <div className="p-2">
            <h5 className="mb-2">لیست رزروهای کاربر</h5>
            {selectedUser?.courseReserve?.length > 0 ? (
              selectedUser.courseReserve.map((item, index) => (
                <div key={item.id || index} className="mb-3">
                  <p className="mb-1">ردیف: {index + 1}</p>
                  <p className="mb-1">
                    نام دوره: {item.courseName || "نامشخص"}
                  </p>
                  <p className="mb-1">
                    وضعیت رزرو: {item.accept ? "تایید شده" : "در انتظار تایید"}
                  </p>
                  {index < selectedUser.courseReserve.length - 1 && <hr />}
                </div>
              ))
            ) : (
              <p className="text-muted">هیچ رزروی برای این کاربر یافت نشد.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserTabs;
