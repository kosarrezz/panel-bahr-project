import {  Home, Globe  ,Book,Airplay  , UserPlus,Users, FilePlus,Calendar ,Edit3,  Layers ,PlusSquare   } from "react-feather";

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
        icon: <Book   size={12} />,
        navLink: "/courses-page",
      },
            {
        id: "courses-add",
        title: "اضافه کردن دوره ",
        icon: <FilePlus   size={12} />,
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
        title: " اضافه کردن کاربر",
        icon: <UserPlus size={12} />,
        navLink: "/users/add",
      },
    ],
  },
      {
    id: "News",
    title:  "مدیریت اخبار  ",
    icon: <Globe  size={20} />,
    children: [
      {
        id: "News",
        title: "لیست اخبار ها",
        icon: < Globe size={12} />,
        navLink: "/news",
      },
            {
        id: "add-news",
        title: "اضافه کردن اخبار ",
        icon: <Edit3   size={12} />,
        navLink: "/news/add",
      },
    ],
  },
        {
    id: "Reserve",
    title:  " مدیریت رزروها ",
    icon: <Calendar   size={20} />,
    children: [
      {
        id: "Reserve",
        title: "لیست رزرو ها",
        icon: < Calendar  size={12} />,
        navLink: "/reserve",
      },

    ],
  },
      {
    id: "Building",
    title: "مدیریت ساختمان ها ",
    icon: <Layers size={20} />,
    children: [
      {
        id: "Building",
        title: "لیست ساختمان ها",
        icon: <Layers size={12} />,
        navLink: "/building",
      },
            {
        id: "add-building",
        title: " اضافه کردن ساختمان ",
        icon: <PlusSquare  size={12} />,
        navLink: "/building/add",
      },
    ],
  },

    {
    id: "ClassRoom",
    title: "مدیریت کلاس ها ",
    icon: <Airplay   size={20} />,
    children: [
      {
        id: "Building",
        title: "لیست کلاس ها",
        icon: <Airplay   size={12} />,
        navLink: "/classRoom",
      },
            {
        id: "AddClassRoom",
        title: " اضافه کردن کلاس ",
        icon: <PlusSquare  size={12} />,
        navLink: "/classRoom/add",
      },
    ],
  }
];
