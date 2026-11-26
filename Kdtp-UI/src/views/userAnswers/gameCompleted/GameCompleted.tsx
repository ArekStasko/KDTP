import {Panel} from "../../../ds/components/panel/Panel.tsx";
import {DsColor} from "../../../ds/color.ts";
import {Avatar} from "../../../ds/components/avatar/Avatar.tsx";
import gary from "../../../ds/avatars/gary.png";
import {Box, Typography} from "@mui/material";
import styles from "./styles.ts";
import type {Player} from "../../../api/models/Player.ts";
import {Chip} from "../../../ds/components/chip/Chip.tsx";

export type PlayerProps = {
    player?: Player
}

export const GameCompleted = ({player}: PlayerProps) => {

    if(!player) return;

    return(
        <Panel
            sx={styles.container}
            color={DsColor.HotPink}
            backgroundColor={DsColor.White}
        >
            <Box sx={styles.avatarWrapper}>
            <Avatar
                src={gary}
                color={DsColor.LimeGreen}
                borderColor={DsColor.Black}
            />
                <Typography variant="h5">{player.username}</Typography>
            </Box>
                <Chip
                    color={DsColor.Cyan}
                    sx={styles.gameCompletedChip}
                    borderColor={DsColor.Black}
                >
                    <Typography variant="h6">Twoj wynik too...</Typography>
                    <Typography variant="h5">{player.score}</Typography>
                </Chip>
            <Typography>
                Mozesz zamknac strone.
            </Typography>
        </Panel>
    )
}