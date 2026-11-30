import {  Home, Globe  ,Book,PlusCircle , UserPlus,Users, FilePlus,Calendar,Send ,Edit3,  Layers ,PlusSquare  } from "react-feather";

export default [
  {
    id: "home",
    title: "خانه",
    icon: <Home size={20} />,
    navLink: "/home",
  },

  {
    id: "courses",
    title: "دوره ها ",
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
    title: "کاربر ها ",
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
    title: "اخبار ",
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
    title: "رزروها ",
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
    title: "ساختمان ",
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
  }
];
