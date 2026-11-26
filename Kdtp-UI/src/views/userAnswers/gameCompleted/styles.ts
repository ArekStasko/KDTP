const container = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "space-around",
    width: "90%",
    height: "80%",
};

const userSubtitle = {
    height: '20%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
}

const avatarWrapper = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
}

const gameCompletedChip = {
    width: "100%",
    height: "20%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-evenly",
    alignItems: "center",
};

export default {
    container,
    userSubtitle,
    avatarWrapper,
    gameCompletedChip
}