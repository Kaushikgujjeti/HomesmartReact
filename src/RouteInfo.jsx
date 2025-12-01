export const LoggedLinks = [
  {
    linkname: "LogOut",
    linkurl: "/logout",
  },

  {
    linkname: "Profile",
    linkurl: "/",
  },
];

export const AdminLinks = [
  ...LoggedLinks,
  {
    linkname: "Home",
    linkurl: "home",
  },
  {
    linkname: "Products",
    linkurl: "/",
  },
  {
    linkname: "Manage Users",
    linkurl: "/",
  },

  {
    linkname: "Orders",
    linkurl: "/",
  },
];

export const UserLinks = [
  ...LoggedLinks,
  {
    linkname: "Home",
    linkurl: "home",
  },

  {
    linkname: "Products",
    linkurl: "/",
  },

  {
    linkname: "Cart",
    linkurl: "/",
  },

  {
    linkname: "My Orders",
    linkurl: "/",
  },
];

export const CommonLinks = [
  ...LoggedLinks,

  {
    linkname: "About Us",
    linkurl: "/about",
  },

  {
    linkname: "Contact us",
    linkurl: "/contact",
  },
];

export const GuestLinks = [
  {
    linkname: "Home",
    linkurl: "/home",
  },

  {
    linkname: "Login",
    linkurl: "/login",
  },

  {
    linkname: "Register",
    linkurl: "/register",
  },
];
