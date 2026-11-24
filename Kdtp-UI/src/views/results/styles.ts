import {DsColor} from "../../ds/color.ts";

const container = {
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'start',
    mt: -20
}

const title = {
    mb: 5,
}

const wrapper = {
    width: '50%',
    minHeight: '80%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'start',
}

const panel = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-around",
    width: "90%",
    mt:3,
}

const tag = {
    width: "40px",
    height: "40px",
};

const tagNumber = {
    width: "60px",
    height: "60px",
    boxShadow: `0px 0px 0px 0px ${DsColor.Black}`,
    transform: "rotate(0deg)",
}

export default {
    container,
    wrapper,
    panel,
    tag,
    title,
    tagNumber,
}


