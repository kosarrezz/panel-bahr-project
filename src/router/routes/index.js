// ** React Imports
import { Fragment, lazy } from "react";
import { Navigate } from "react-router-dom";
// ** Layouts
import BlankLayout from "@layouts/BlankLayout";
import VerticalLayout from "@src/layouts/VerticalLayout";
import HorizontalLayout from "@src/layouts/HorizontalLayout";
import LayoutWrapper from "@src/@core/layouts/components/layout-wrapper";
import ResetPassword from "../../pages/Auth/ResetPassword";

// ** Route Components
import PublicRoute from "@components/routes/PublicRoute";

// ** Utils
import { isObjEmpty } from "@utils";

const getLayout = {
  blank: <BlankLayout />,
  vertical: <VerticalLayout />,
  horizontal: <HorizontalLayout />,
};

// ** Document title
const TemplateTitle = "%s - Vuexy React Admin Template";

// ** Default Route
const DefaultRoute = "/home";

const Home = lazy(() => import("../../pages/Home"));
const Courses = lazy(() => import("../../pages/courses/Courses"));
const Login = lazy(() => import("../../pages/Auth/Login"));
const Register = lazy(() => import("../../pages/Auth/Register"));
const ForgotPassword = lazy(() => import("../../pages/Auth/ForgotPassword"));
const Error = lazy(() => import("../../pages/Error"));
const Sample = lazy(() => import("../../pages/Sample"));
const AddCourse = lazy(() => import("../../pages/courses/AddCourse"));
const EditCourse = lazy(() => import("../../pages/courses/EditCourse"));
const DetailCourse = lazy(() =>
  import("../../pages/courses/DetailCourses/DetailCourses"),
);
const Users = lazy(() => import("../../pages/user/Users"));
const AddUsers = lazy(() => import("../../pages/user/AddUsers"));
const EditUsers = lazy(() => import("../../pages/user/EditUsers"));
const DetailUser = lazy(() => import("../../pages/user/DetailUser/DetailUser"));
const News = lazy(() => import("../../pages/news/News"));
const AddNews = lazy(() => import("../../pages/news/AddNews"));
const EditNews = lazy(() => import("../../pages/news/EditNews"));
const CourseReserve = lazy(() => import("../../pages/reserve/CourseReserve"));
const Building = lazy(() => import("../../pages/Building/Building"));
const AddBuilding = lazy(() => import("../../pages/Building/AddBuilding"));
const EditBuilding = lazy(() => import("../../pages/Building/EditBuilding"));
const ClassRoom = lazy(() => import("../../pages/ClassRoom/ClassRoom"));
const AddClassRoom = lazy(() => import("../../pages/ClassRoom/AddClassRoom"));
const EditClassRoom = lazy(() => import("../../pages/ClassRoom/EditClassRoom"));
const CourseComment = lazy(() =>
  import("../../pages/courseComment/courseComment"),
);

const NewsComment = lazy(() => import("../../pages/newsComment/NewsComment"));
const CourseAssistanceList = lazy(() =>
  import("../../pages/CourseAssistance/CourseAssistanceList"),
);
const AddCourseAssistance = lazy(() =>
  import("../../pages/CourseAssistance/AddCourseAssistance"),
);
const EditCourseAssistance = lazy(() =>
  import("../../pages/CourseAssistance/EditCourseAssistance"),
);
const CourseLevel = lazy(() => import("../../pages/courseLevel/CourseLevel"));

const Department = lazy(() => import("../../pages/Department/Department"));
const AddDepartment = lazy(() =>
  import("../../pages/Department/AddDepartment"),
);
const EditDepartment = lazy(() =>
  import("../../pages/Department/EditDepartment"),
);
const Term = lazy(() => import("../../pages/Term/Term"));
const AddTerm = lazy(() => import("../../pages/Term/AddTerm"));
const EditTerm = lazy(() => import("../../pages/Term/EditTerm"));
const Technology = lazy(() => import("../../pages/Technology/Technology"));
const AddTechnology = lazy(() =>
  import("../../pages/Technology/AddTechnology"),
);
const EditTechnology = lazy(() =>
  import("../../pages/Technology/EditTechnology"),
);
const CoursePayment = lazy(() =>
  import("../../pages/CoursePayment/CoursePayment"),
);
const CourseGroups = lazy(() =>
  import("../../pages/CourseGroups/CourseGroups"),
);
const AddCourseGroups = lazy(() =>
  import("../../pages/CourseGroups/AddCourseGroups"),
);
const EditCourseGroups = lazy(() =>
  import("../../pages/CourseGroups/EditCourseGroups"),
);
const AssistanceWork = lazy(() =>
  import("../../pages/AssistanceWork/AssistanceWork"),
);
const AddAssistanceWork = lazy(() =>
  import("../../pages/AssistanceWork/AddAssistanceWork"),
);
const EditAssistanceWork = lazy(() =>
  import("../../pages/AssistanceWork/EditAssistanceWork"),
);
const Status = lazy(() => import("../../pages/Status/Status"));
const AddStatus = lazy(() => import("../../pages/Status/AddStatus"));
const Schedule = lazy(() => import("../../pages/schedule/schedule"));
const AddSchedule = lazy(() => import("../../pages/schedule/Addschedule"));
// ** Merge Routes   const AddCourse = lazy(() => import("../../pages/AddCourse"));

const Routes = [
  {
    path: "/",
    index: true,
    element: <Navigate replace to={DefaultRoute} />,
  },
  {
    path: "/home",
    element: <Home />,
  },
  {
    path: "/sample",
    element: <Sample />,
  },
  {
    path: "/courses-page",
    element: <Courses />,
  },
  {
    path: "courses/detail/:id",
    element: <DetailCourse />,
  },
  {
    path: "/courses/add",
    element: <AddCourse />,
  },
  {
    path: "/courses/edit/:id",
    element: <EditCourse />,
  },
  {
    path: "/users",
    element: <Users />,
  },
  {
    path: "/users/add",
    element: <AddUsers />,
  },
  {
    path: "/users/edit/:id",
    element: <EditUsers />,
  },
  {
    path: "user/detail/:id",
    element: <DetailUser />,
  },
  {
    path: "/news",
    element: <News />,
  },
  {
    path: "/news/add",
    element: <AddNews />,
  },
  {
    path: "/news/edit/:id",
    element: <EditNews />,
  },
  {
    path: "/Reserve",
    element: <CourseReserve />,
  },
  {
    path: "/building",
    element: <Building />,
  },
  {
    path: "/building/add",
    element: <AddBuilding />,
  },
  {
    path: "/building/edit/:id",
    element: <EditBuilding />,
  },
  {
    path: "/classRoom",
    element: <ClassRoom />,
  },
  {
    path: "/classRoom/add",
    element: <AddClassRoom />,
  },
  {
    path: "/classRoom/edit/:id",
    element: <EditClassRoom />,
  },
  {
    path: "/CourseAssistanceList",
    element: <CourseAssistanceList />,
  },
  {
    path: "/CourseAssistanceList/add",
    element: <AddCourseAssistance />,
  },
  {
    path: "/CourseAssistanceList/edit/:id",
    element: <EditCourseAssistance />,
  },
  {
    path: "/courseLevel",
    element: <CourseLevel />,
  },

  {
    path: "/Department",
    element: <Department />,
  },
  {
    path: "/Department/add",
    element: <AddDepartment />,
  },
  {
    path: "/Department/edit/:id",
    element: <EditDepartment />,
  },
  {
    path: "/Term",
    element: <Term />,
  },
  {
    path: "/Term/add",
    element: <AddTerm />,
  },
  {
    path: "/Term/edit/:id",
    element: <EditTerm />,
  },
  {
    path: "/Technology",
    element: <Technology />,
  },
  {
    path: "/Technology/add",
    element: <AddTechnology />,
  },
  {
    path: "/Technology/edit/:id",
    element: <EditTechnology />,
  },
  {
    path: "/CourseComment",
    element: <CourseComment />,
  },
  {
    path: "/NewsComment",
    element: <NewsComment />,
  },
  {
    path: "/CoursePayment",
    element: <CoursePayment />,
  },
  {
    path: "/CourseGroups",
    element: <CourseGroups />,
  },
  {
    path: "/CourseGroups/add",
    element: <AddCourseGroups />,
  },
  {
    path: "/CourseGroups/edit/:id",
    element: <EditCourseGroups />,
  },
  {
    path: "/Status",
    element: <Status />,
  },
  {
    path: "/Status/add",
    element: <AddStatus />,
  },
  {
    path: "/AssistanceWork",
    element: <AssistanceWork />,
  },
  {
    path: "/AssistanceWork/add",
    element: <AddAssistanceWork />,
  },
  {
    path: "/AssistanceWork/edit/:id",
    element: <EditAssistanceWork />,
  },
  {
    path: "/schedule",
    element: <Schedule />,
  },
  {
    path: "/schedule/add",
    element: <AddSchedule />,
  },
  {
    path: "/login",
    element: <Login />,
    meta: {
      layout: "blank",
    },
  },
  {
    path: "/register",
    element: <Register />,
    meta: {
      layout: "blank",
    },
  },
  {
    path: "/forgot-password",
    element: <ForgotPassword />,
    meta: {
      layout: "blank",
    },
  },
  {
    path: "/reset-password/:token",
    element: <ResetPassword />,
    meta: {
      layout: "blank",
    },
  },
  {
    path: "/error",
    element: <Error />,
    meta: {
      layout: "blank",
    },
  },
  {
    path: "*",
    element: <Error />,
    meta: {
      layout: "blank",
    },
  },
];

const getRouteMeta = (route) => {
  if (isObjEmpty(route.element.props)) {
    if (route.meta) {
      return { routeMeta: route.meta };
    } else {
      return {};
    }
  }
};

// ** Return Filtered Array of Routes & Paths
const MergeLayoutRoutes = (layout, defaultLayout) => {
  const LayoutRoutes = [];

  if (Routes) {
    Routes.filter((route) => {
      let isBlank = false;
      // ** Checks if Route layout or Default layout matches current layout
      if (
        (route.meta && route.meta.layout && route.meta.layout === layout) ||
        ((route.meta === undefined || route.meta.layout === undefined) &&
          defaultLayout === layout)
      ) {
        const RouteTag = PublicRoute;

        // ** Check for public or private route
        if (route.meta) {
          route.meta.layout === "blank" ? (isBlank = true) : (isBlank = false);
        }
        if (route.element) {
          const Wrapper =
            // eslint-disable-next-line multiline-ternary
            isObjEmpty(route.element.props) && isBlank === false
              ? // eslint-disable-next-line multiline-ternary
                LayoutWrapper
              : Fragment;

          route.element = (
            <Wrapper {...(isBlank === false ? getRouteMeta(route) : {})}>
              <RouteTag route={route}>{route.element}</RouteTag>
            </Wrapper>
          );
        }

        // Push route to LayoutRoutes
        LayoutRoutes.push(route);
      }
      return LayoutRoutes;
    });
  }
  return LayoutRoutes;
};

const getRoutes = (layout) => {
  const defaultLayout = layout || "vertical";
  const layouts = ["vertical", "horizontal", "blank"];

  const AllRoutes = [];

  layouts.forEach((layoutItem) => {
    const LayoutRoutes = MergeLayoutRoutes(layoutItem, defaultLayout);

    AllRoutes.push({
      path: "/",
      element: getLayout[layoutItem] || getLayout[defaultLayout],
      children: LayoutRoutes,
    });
  });
  return AllRoutes;
};

export { DefaultRoute, TemplateTitle, Routes, getRoutes };
