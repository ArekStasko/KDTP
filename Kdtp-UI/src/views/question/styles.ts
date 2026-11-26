import { Animations } from "../../ds/animations/animations.ts";
import { DsColor } from "../../ds/color.ts";

const container = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: "90%",
};

const questionsContainer = {
  width: "100%",
  height: "100%",
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "center",
  pt: 10,
};

const wrapper = {
  width: "100%",
  height: "100%",
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "space-around",
};

const questionBox = {
  width: "60%",
  height: "40%",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-around",
};

const questionWrapper = {
  p: 6,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  animation: Animations.cartoonSlideIn,
  animationDelay: "0.75s",
};

const answersBox = {
  display: "flex",
};

const answer = (index: number, displayScore: boolean) => ({
  width: "90%",
  p: 5,
  m: 1,

  animation: displayScore
    ? Animations.cartoonSlideOut
    : Animations.cartoonSlideIn,
  animationDelay: `${0.15 + index * 0.12}s`,
});

const usersBox = {
  width: "25%",
  height: "100%",
  pt: 3,

  animation: Animations.cartoonSlideIn,
  animationDelay: "0.75s",
};

const usersPanel = {
  width: "100%",
  height: "70%",
  display: "flex",
  flexDirection: "column",
  justifyContent: "flex-start",
  alignItems: "center",
};

const usersCount = {
  width: "100%",
  mt: 4,
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-start",
};

const usersChip = {
  width: "100%",
  height: "60%",
  mt: 4,
};

const userChip = {
  position: "relative",
  display: "flex",
  justifyContent: "space-around",
  alignItems: "center",
  p: 1,
  mt: 1,
};

const avatar = {
  p: 1,
  transform: "none",
  width: "15%",
  height: "15%",
  opacity: 0.8,
};

const score = {
  animation: Animations.scorePopUp,
  position: "absolute",
  top: -15,
  right: -10,
};

const logoWrapper = {
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-evenly",
  alignItems: "center",
};

const logoPanel = {
  width: "fit-content",
  color: DsColor.White,
  borderRadius: "10px",
  transform: "rotate(-3deg)",
  transformOrigin: "center center",
  willChange: "transform",
  "@media (prefers-reduced-motion: reduce)": {
    animation: "none",
  },
};

const logo = {
  display: "block",
  width: "100%",
  maxWidth: "450px",
  height: "auto",
  objectFit: "contain",
  transformOrigin: "center center",
  animation: Animations.logoPulseRotate,
  "@media (prefers-reduced-motion: reduce)": {
    animation: "none",
  },
};

export default {
  container,
  questionBox,
  questionWrapper,
  answersBox,
  usersBox,
  answer,
  wrapper,
  usersPanel,
  usersCount,
  usersChip,
  userChip,
  avatar,
  score,
  logoWrapper,
  logoPanel,
  logo,
  questionsContainer,
};
