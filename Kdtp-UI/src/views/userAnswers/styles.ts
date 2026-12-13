import { Animations } from "../../ds/animations/animations.ts";

const container = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: "100%",
  pt: 10,
};

const answersContainer = {
  height: "100%",
  width: "100%",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const answersBox = {
  display: "flex",
  flexDirection: "column",
  width: "80%",
  height: "90%",
  justifyContent: "space-evenly",
};

const logoWrapper = {
  display: "flex",
  alignItems: "center",
};

const logo = {
  display: "block",
  width: "90%",
  maxWidth: "250px",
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
  answersBox,
  answersContainer,
  logoWrapper,
  logo,
};
