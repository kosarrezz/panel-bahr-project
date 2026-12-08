import { useState, useEffect } from "react";
import {
  getCourseReserveWithIdApi,
  getCourseCommentsApi,
  getCourseGroupsApi,
  getCourseSocialGroupsApi,
} from "../../../services/courses/course.service";

const CourseTabs = ({ selectedCourse }) => {
  const [activeTab, setActiveTab] = useState("1");

  const [reserves, setReserves] = useState([]);
  const [loadingReserves, setLoadingReserves] = useState(false);

  const [comments, setComments] = useState([]);
  const [loadingComments, setLoadingComments] = useState(false);

  const [groups, setGroups] = useState([]);
  const [loadingGroups, setLoadingGroups] = useState(false);

  const [socialGroups, setSocialGroups] = useState([]);
  const [loadingSocialGroups, setLoadingSocialGroups] = useState(false);

  useEffect(() => {
    const fetchReserves = async () => {
      if (!selectedCourse?.courseId) return;

      try {
        setLoadingReserves(true);
        const data = await getCourseReserveWithIdApi(selectedCourse.courseId);
        setReserves(Array.isArray(data) ? data : []);
      } catch (error) {
        setReserves([]);
      } finally {
        setLoadingReserves(false);
      }
    };

    const fetchComments = async () => {
      if (!selectedCourse?.courseId) return;

      try {
        setLoadingComments(true);
        const data = await getCourseCommentsApi(selectedCourse.courseId);

        setComments(Array.isArray(data) ? data : []);
      } catch (error) {
        setComments([]);
      } finally {
        setLoadingComments(false);
      }
    };

    fetchReserves();
    fetchComments();
  }, [selectedCourse?.courseId]);

  const fetchCourseGroups = async () => {
    try {
      setLoadingGroups(true);

      const response = await getCourseGroupsApi(
        selectedCourse.teacherId,
        selectedCourse.courseId,
      );

      setGroups(Array.isArray(response) ? response : []);
    } catch (error) {
      setGroups([]);
    } finally {
      setLoadingGroups(false);
    }
  };

  useEffect(() => {
    if (selectedCourse?.teacherId && selectedCourse?.courseId) {
      fetchCourseGroups();
    }
  }, [selectedCourse?.teacherId, selectedCourse?.courseId]);

  useEffect(() => {
    const courseId = selectedCourse?.courseId;

    if (!courseId) {
      setSocialGroups([]);
      setLoadingSocialGroups(false);
      return;
    }

    let cancelled = false;
    setSocialGroups([]);
    setLoadingSocialGroups(true);

    const fetchSocialGroups = async () => {
      try {
        const data = await getCourseSocialGroupsApi();

        if (!cancelled) {
          setSocialGroups(
            Array.isArray(data)
              ? data.filter((group) => group.courseId === courseId)
              : [],
          );
        }
      } catch (error) {
        if (!cancelled) setSocialGroups([]);
      } finally {
        if (!cancelled) setLoadingSocialGroups(false);
      }
    };

    fetchSocialGroups();
    return () => {
      cancelled = true;
    };
  }, [selectedCourse?.courseId]);

  const students = selectedCourse?.courseStudent || [];

  const parseDescription = (text) => {
    if (!text) return "توضیحاتی ثبت نشده است.";
    try {
      const data = JSON.parse(text);
      if (data.blocks) {
        return data.blocks.map((item) => item.data.text).join(" ");
      }
      return text;
    } catch {
      return text;
    }
  };

  return (
    <div className="card p-2 border-0 shadow-sm">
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
          دانشجویان ({students.length})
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
          توضیحات دوره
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
          نظرات ({comments.length})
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
          رزروها ({reserves.length || selectedCourse?.reserveUserTotal || 0})
        </div>

        <div
          onClick={() => setActiveTab("5")}
          className={`flex-shrink-0 text-center cursor-pointer px-2 py-1 rounded ${
            activeTab === "5"
              ? "bg-primary text-white"
              : "bg-light text-secondary"
          }`}
          style={{ fontSize: "12px", whiteSpace: "nowrap" }}
        >
          گروه‌های دوره ({groups.length})
        </div>

        <div
          onClick={() => setActiveTab("6")}
          className={`flex-shrink-0 text-center cursor-pointer px-2 py-1 rounded ${
            activeTab === "6"
              ? "bg-primary text-white"
              : "bg-light text-secondary"
          }`}
          style={{ fontSize: "12px", whiteSpace: "nowrap" }}
        >
          گروه‌های اجتماعی ({socialGroups.length})
        </div>
      </div>

      <div>
        {activeTab === "1" && (
          <div>
            {students.length > 0 ? (
              <div className="d-flex flex-column gap-2">
                {students.map((student, index) => (
                  <div
                    key={index}
                    className="d-flex justify-content-between align-items-center p-2 border rounded bg-light"
                  >
                    <div className="d-flex gap-2">
                      <span>{index + 1}.</span>
                      <span>
                        {[student.user?.fName, student.user?.lName]
                          .filter(Boolean)
                          .join(" ") || "نام ثبت نشده"}
                      </span>
                    </div>
                    <span className="badge bg-success">ثبت‌نام شده</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-3 text-muted">
                دانشجویی ثبت نشده است.
              </div>
            )}
          </div>
        )}

        {activeTab === "2" && (
          <div className="p-2">
            <p className="text-muted" style={{ lineHeight: "2" }}>
              {parseDescription(
                selectedCourse?.describe || selectedCourse?.miniDescribe,
              )}
            </p>
          </div>
        )}

        {activeTab === "3" && (
          <div>
            {loadingComments ? (
              <div className="text-center py-3 text-muted">
                در حال دریافت نظرات دوره...
              </div>
            ) : comments.length > 0 ? (
              <div className="d-flex flex-column gap-2">
                {comments.map((comment) => (
                  <div key={comment.id} className="p-2 border rounded bg-light">
                    <div className="d-flex justify-content-between align-items-center mb-1">
                      <div className="d-flex align-items-center gap-2">
                        <span className="fw-bold">
                          {comment.author || "کاربر"}
                        </span>
                        {comment.insertDate && (
                          <span
                            className="text-muted"
                            style={{ fontSize: "11px" }}
                          >
                            (
                            {new Date(comment.insertDate).toLocaleDateString(
                              "fa-IR",
                            )}
                            )
                          </span>
                        )}
                      </div>

                      <div>
                        {comment.accept ? (
                          <span className="badge bg-success">تایید شده</span>
                        ) : (
                          <span className="badge bg-warning text-dark">
                            در انتظار تایید
                          </span>
                        )}
                      </div>
                    </div>

                    {comment.title && (
                      <div className="fw-bold mb-1">{comment.title}</div>
                    )}

                    <p
                      className="text-muted mb-0"
                      style={{ lineHeight: "1.8" }}
                    >
                      {comment.describe || "بدون متن"}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-3 text-muted">
                هیچ نظری برای این دوره ثبت نشده است.
              </div>
            )}
          </div>
        )}

        {activeTab === "4" && (
          <div>
            {loadingReserves ? (
              <div className="text-center py-3 text-muted">
                در حال دریافت لیست رزروها...
              </div>
            ) : reserves.length > 0 ? (
              <div className="d-flex flex-column gap-2">
                {reserves.map((reserve, index) => (
                  <div
                    key={reserve.id || index}
                    className="d-flex justify-content-between align-items-center p-2 border rounded bg-light"
                  >
                    <div className="d-flex align-items-center gap-2">
                      <span>{index + 1}.</span>
                      <span className="fw-bold">
                        {reserve.studentName || "کاربر رزرو کننده"}
                      </span>
                      {reserve.reserverDate && (
                        <span
                          className="text-muted"
                          style={{ fontSize: "11px" }}
                        >
                          (
                          {new Date(reserve.reserverDate).toLocaleDateString(
                            "fa-IR",
                          )}
                          )
                        </span>
                      )}
                    </div>
                    <div>
                      {reserve.accept ? (
                        <span className="badge bg-success">تایید شده</span>
                      ) : (
                        <span className="badge bg-warning text-dark">
                          در انتظار تایید
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-3 text-muted">
                هیچ رزروی برای این دوره ثبت نشده است.
              </div>
            )}
          </div>
        )}

        {activeTab === "5" && (
          <div>
            {loadingGroups ? (
              <div className="text-center py-3 text-muted">
                در حال دریافت گروه‌های دوره...
              </div>
            ) : groups.length > 0 ? (
              <div className="d-flex flex-column gap-2">
                {groups.map((group) => (
                  <div key={group.id} className="p-2 border rounded bg-light">
                    {group.groupName}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-3 text-muted">
                گروهی برای این دوره ثبت نشده است.
              </div>
            )}
          </div>
        )}

        {activeTab === "6" && (
          <div>
            {loadingSocialGroups ? (
              <div className="text-center py-3 text-muted">
                در حال دریافت گروه‌های اجتماعی...
              </div>
            ) : socialGroups.length > 0 ? (
              <div className="d-flex flex-column gap-2">
                {socialGroups.map((group) => (
                  <div
                    key={group.id}
                    className="p-2 border rounded bg-light d-flex justify-content-between align-items-center"
                  >
                    <span>{group.groupName}</span>
                    {group.groupLink && (
                      <a
                        href={
                          /^https?:\/\//i.test(group.groupLink)
                            ? group.groupLink
                            : `https://${group.groupLink}`
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm btn-outline-primary py-0 px-2"
                        style={{ fontSize: "11px" }}
                      >
                        ورود به گروه
                      </a>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-3 text-muted">
                گروه اجتماعی برای این دوره ثبت نشده است.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseTabs;
