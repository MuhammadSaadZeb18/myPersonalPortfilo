import {
  FaJs, FaReact, FaGitAlt, FaRobot, FaGraduationCap, FaSchool, FaFigma,
  FaMobileAlt, FaHtml5, FaCss3Alt, FaBootstrap, FaInstagram, FaYoutube, FaGlobe,
} from "react-icons/fa";
import {
  SiTypescript, SiNextdotjs, SiVuedotjs, SiExpo, SiTailwindcss, SiReactquery,
  SiMui, SiNodedotjs, SiExpress, SiMongodb, SiFigma,
} from "react-icons/si";
import { AiOutlineApi } from "react-icons/ai";
import { BsGithub, BsLinkedin, BsTwitter } from "react-icons/bs";

const icons = {
  FaJs, FaReact, FaGitAlt, FaRobot, FaGraduationCap, FaSchool, FaFigma,
  FaMobileAlt, FaHtml5, FaCss3Alt, FaBootstrap, FaInstagram, FaYoutube, FaGlobe,
  SiTypescript, SiNextdotjs, SiVuedotjs, SiExpo, SiTailwindcss, SiReactquery,
  SiMui, SiNodedotjs, SiExpress, SiMongodb, SiFigma, AiOutlineApi,
  BsGithub, BsLinkedin, BsTwitter,
};

export default function ContentIcon({ name, ...props }) {
  const Icon = icons[name] || FaGlobe;
  return <Icon {...props} />;
}
