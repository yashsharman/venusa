import {
  FaFacebookF,
  FaInstagram,
  FaStar,
  FaTiktok,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import {
  FiChevronLeft,
  FiChevronRight,
  FiMinus,
  FiPlus,
  FiSearch,
  FiShoppingBag,
  FiUser,
} from "react-icons/fi";
import { HiOutlineBars3 } from "react-icons/hi2";

const icons = {
  arrowLeft: FiChevronLeft,
  arrowRight: FiChevronRight,
  bag: FiShoppingBag,
  facebook: FaFacebookF,
  instagram: FaInstagram,
  menu: HiOutlineBars3,
  minus: FiMinus,
  plus: FiPlus,
  search: FiSearch,
  star: FaStar,
  tiktok: FaTiktok,
  user: FiUser,
  x: FaXTwitter,
  youtube: FaYoutube,
};

function Icon({ name, className = "" }) {
  const SelectedIcon = icons[name];

  return <SelectedIcon aria-hidden="true" className={className} />;
}

export default Icon;
