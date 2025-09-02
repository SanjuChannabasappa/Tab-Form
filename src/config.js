import Profile from "./components/Profile";
import Interests from "./components/Interests";
import Settings from "./components/Settings";

export const config = [
  {
    name: "profile",
    component: Profile,
    validations: () => {
      if (repo) {
      }
    },
  },
  { name: "interests", component: Interests },
  { name: "settings", component: Settings },
];
