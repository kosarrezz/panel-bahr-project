import {
  Home,
  Globe,
  Book,
  Airplay,
  UserPlus,
  Users,
  Calendar,
  Edit3,
  Layers,
  PlusSquare,
  UserCheck,
  BarChart2,
  FolderPlus,
  GitBranch,
  Grid,
  Server,
  PlusCircle,
  Cpu,
  List,
  MessageCircle,
  CreditCard,
  FileText,
  Activity,
  Clock,
} from "react-feather";

export default [
  {
    id: "home",
    title: "خانه",
    icon: <Home size={20} />,
    navLink: "/home",
  },

  {
    id: "courses",
    title: "مدیریت دوره ها ",
    icon: <Book size={20} />,
    children: [
      {
        id: "courses",
        title: "لیست دوره ها",
        icon: <Book size={12} />,
        navLink: "/courses-page",
      },
      {
        id: "courses-add",
        title: " افزودن دوره ",
        icon: <FolderPlus size={12} />,
        navLink: "/courses/add",
      },
    ],
  },
  {
    id: "Users",
    title: "مدیریت کاربر ها ",
    icon: <Users size={20} />,
    children: [
      {
        id: "users",
        title: "لیست کاربر ها",
        icon: <Users size={12} />,
        navLink: "/users",
      },
      {
        id: "add-courses",
        title: " افزودن  کاربر",
        icon: <UserPlus size={12} />,
        navLink: "/users/add",
      },
    ],
  },
  {
    id: "News",
    title: "مدیریت اخبار  ",
    icon: <Globe size={20} />,
    children: [
      {
        id: "News",
        title: "لیست اخبار ها",
        icon: <Globe size={12} />,
        navLink: "/news",
      },
      {
        id: "add-news",
        title: " افزودن اخبار ",
        icon: <Edit3 size={12} />,
        navLink: "/news/add",
      },
    ],
  },
  {
    id: "Reserve",
    title: " مدیریت رزروها ",
    icon: <Calendar size={20} />,
    children: [
      {
        id: "Reserve",
        title: "لیست رزرو ها",
        icon: <Calendar size={12} />,
        navLink: "/reserve",
      },
    ],
  },
  {
    id: "CoursePayment",
    title: "  مدیریت پرداخت ها",
    icon: <CreditCard size={20} />,
    children: [
      {
        id: "CoursePayment",
        title: "لیست پرداختی ها ",
        icon: <FileText size={12} />,
        navLink: "/CoursePayment",
      },
    ],
  },
  {
    id: "Building",
    title: "مدیریت ساختمان ها ",
    icon: <Server size={20} />,
    children: [
      {
        id: "Building",
        title: "لیست ساختمان ها",
        icon: <Server size={12} />,
        navLink: "/building",
      },
      {
        id: "add-building",
        title: " افزودن  ساختمان ",
        icon: <PlusSquare size={12} />,
        navLink: "/building/add",
      },
    ],
  },

  {
    id: "ClassRoom",
    title: "مدیریت کلاس ها ",
    icon: <Airplay size={20} />,
    children: [
      {
        id: "Building",
        title: "لیست کلاس ها",
        icon: <Airplay size={12} />,
        navLink: "/classRoom",
      },
      {
        id: "AddClassRoom",
        title: "  افزودن کلاس ",
        icon: <PlusSquare size={12} />,
        navLink: "/classRoom/add",
      },
    ],
  },
  {
    id: "Department",
    title: "  مدیریت دپارتمان‌ها",
    icon: <GitBranch size={20} />,
    children: [
      {
        id: "Department",
        title: "لیست دپارتمان ها",
        icon: <GitBranch size={12} />,
        navLink: "/Department",
      },
      {
        id: "AddDepartment",
        title: " افزودن  دپارتمان ",
        icon: <Grid size={12} />,
        navLink: "/Department/add",
      },
    ],
  },
  {
    id: "CourseLevel",
    title: "  مدیریت سطوح دوره ها ",
    icon: <BarChart2 size={20} />,
    children: [
      {
        id: "CourseLevel",
        title: "لیست سطوح",
        icon: <BarChart2 size={12} />,
        navLink: "/courseLevel",
      },
    ],
  },

  {
    id: "Term",
    title: "  مدیریت ترم ها",
    icon: <Layers size={20} />,
    children: [
      {
        id: "Term",
        title: "لیست ترم ها",
        icon: <Layers size={12} />,
        navLink: "/Term",
      },
      {
        id: "AddTerm",
        title: " افزودن  ترم ",
        icon: <PlusCircle size={12} />,
        navLink: "/Term/add",
      },
    ],
  },
  {
    id: "Technology",
    title: "  مدیریت تکنولوژِی ها",
    icon: <Cpu size={20} />,
    children: [
      {
        id: "Technology",
        title: "لیست تکنولوژی ها",
        icon: <Cpu size={12} />,
        navLink: "/Technology",
      },
      {
        id: "AddTechnology",
        title: " افزودن  تکنولوژی ",
        icon: <List size={12} />,
        navLink: "/Technology/add",
      },
    ],
  },
  {
    id: "CourseComment",
    title: "  مدیریت کامنت ها",
    icon: <MessageCircle size={20} />,
    children: [
      {
        id: "CourseComment",
        title: "لیست کامنت  های دوره",
        icon: <List size={12} />,
        navLink: "/CourseComment",
      },
      {
        id: "newsComment",
        title: "لیست کامنت  های اخبار",
        icon: <List size={12} />,
        navLink: "/newsComment",
      },
    ],
  },

  {
    id: "CourseGroups",
    title: "  مدیریت گروه ها",
    icon: <Grid size={20} />,
    children: [
      {
        id: "CourseGroups",
        title: "لیست گروه ها",
        icon: <Grid size={12} />,
        navLink: "/CourseGroups",
      },
      {
        id: "AddCourseGroups",
        title: " افزودن  گروه ",
        icon: <PlusCircle size={12} />,
        navLink: "/CourseGroups/add",
      },
    ],
  },
  {
    id: "Status",
    title: "  مدیریت وضعیت ها",
    icon: <Activity size={20} />,
    children: [
      {
        id: "Status",
        title: "لیست وضعیت ها",
        icon: <Activity size={12} />,
        navLink: "/Status",
      },
      {
        id: "AddStatus",
        title: " افزودن  وضعیت ",
        icon: <PlusCircle size={12} />,
        navLink: "/Status/add",
      },
    ],
  },
  {
    id: "CourseAssistanceList",
    title: "مدیریت دستیار ها ",
    icon: <UserCheck size={20} />,
    children: [
      {
        id: "CourseAssistanceList",
        title: "لیست دستیار ها",
        icon: <UserCheck size={12} />,
        navLink: "/CourseAssistanceList",
      },
      {
        id: "AddCourseAssistance",
        title: " افزودن  دستیار ",
        icon: <UserPlus size={12} />,
        navLink: "/CourseAssistanceList/add",
      },
    ],
  },
  {
    id: "AssistanceWork",
    title: "  مدیریت تسک دستیارها ",
    icon: <UserCheck size={20} />,
    children: [
      {
        id: "AssistanceWork",
        title: "لیست تسک ها",
        icon: <UserCheck size={12} />,
        navLink: "/AssistanceWork",
      },
      {
        id: "AddAssistanceWork",
        title: " افزودن تسک ",
        icon: <PlusCircle size={12} />,
        navLink: "/AssistanceWork/add",
      },
    ],
  },
  {
    id: "schedule",
    title: "  مدیریت جلسه ها",
    icon: <Clock size={20} />,
    children: [
      {
        id: "schedule",
        title: "لیست جلسات ها",
        icon: <Clock size={12} />,
        navLink: "/schedule",
      },
      {
        id: "Addschedule",
        title: " افزودن جلسه ",
        icon: <PlusCircle size={12} />,
        navLink: "/schedule/add",
      },
    ],
  },
];
