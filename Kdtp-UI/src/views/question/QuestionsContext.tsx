import { Box, Typography } from "@mui/material";
import {
  useGetPlayersQuery,
  useGetQuestionsSetQuery, useValidateSessionQuery,
} from "../../api/RTK/Game.ts";
import { useEffect, useMemo, useState } from "react";
import type { QuestionSet } from "../../api/models/QuestionSet.ts";
import { Question } from "./Question.tsx";
import styles from "./styles.ts";
import { DsColor } from "../../ds/color.ts";
import { Chip } from "../../ds/components/chip/Chip.tsx";
import { Panel } from "../../ds/components/panel/Panel.tsx";
import { Avatar } from "../../ds/components/avatar/Avatar.tsx";
import { avatars } from "../../ds/avatars/avatars.ts";
import { Pin } from "../../ds/components/pin/Pin.tsx";
import { useEvent } from "../../common/eventContext/eventContext.tsx";
import { LoadingScreen } from "../../common/loadingScreen/LoadingScreen.tsx";
import Results from "../results/Results.tsx";
import { Logo } from "../../common/logo/Logo.tsx";
import RoutingPaths from "../../routing/routingConstants.ts";
import {useNavigate, useParams } from "react-router";

const colors = [
  DsColor.HotPink,
  DsColor.LimeGreen,
  DsColor.ElectricYellow,
  DsColor.Orange,
  DsColor.Purple,
  DsColor.Cyan,
];

const borderColors = [
  DsColor.MutedPurpleText,
  DsColor.DarkCorrectGreen,
  DsColor.Orange,
  DsColor.Red,
  DsColor.MutedPurpleText,
  DsColor.Blue,
];

const QuestionsContext = () => {
  const {
    roundCompleted,
    submittedPlayers,
    clearSubmittedPlayers,
    clearRoundCompleted,
  } = useEvent();
  const navigate = useNavigate();
  const {id} = useParams();
  const { data: isSessionValid, isLoading: validatingSession } = useValidateSessionQuery(id!);
  const { data: questionSetsWithSession, isLoading } = useGetQuestionsSetQuery();
  const { data: players, refetch } = useGetPlayersQuery();
  const [gameCompleted, setGameCompleted] = useState(false);
  const [displayScore, setDisplayScore] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState<QuestionSet | null>(
    null,
  );

  useEffect(() => {
    if(validatingSession) return;
    if(!isSessionValid) navigate(RoutingPaths.dashboard)
  }, [isSessionValid, validatingSession]);

  useEffect(() => {
    if (gameCompleted) refetch();
  }, [gameCompleted]);

  useEffect(() => {
    if (questionSetsWithSession) {
      const questionSet =
          questionSetsWithSession.questionSets.find(q => q.question.id === questionSetsWithSession.currentQuestionSet);
      setCurrentQuestion(questionSet!);
    }
  }, [questionSetsWithSession]);

  useEffect(() => {
    if (
      !questionSetsWithSession ||
      !currentQuestion ||
      !players ||
      roundCompleted.length !== players.length
    )
      return;

    const questionSets = questionSetsWithSession.questionSets;

    const currentQuestionIndex = questionSets.findIndex(
        (q) => q.question.id === currentQuestion.question.id,
    );
    if (currentQuestionIndex == questionSets.length - 1) {
      setTimeout(() => {
        setDisplayScore(true);
      }, 1000);

      setTimeout(() => {
        setGameCompleted(true);
      }, 5000);
      return;
    }
    setTimeout(() => {
      setDisplayScore(true);
    }, 1000);
    setTimeout(() => {
      clearSubmittedPlayers();
      clearRoundCompleted();
      setDisplayScore(false);
      setCurrentQuestion(questionSets[currentQuestionIndex + 1]);
    }, 5000);
  }, [roundCompleted]);

  const PlayersState = useMemo(() => {
    const submittedCount = submittedPlayers.length;

    return (
      <>
        <Typography variant="h6">GLOSOWANIE</Typography>
        <Box sx={styles.usersCount}>
          <Typography>
            {submittedCount}/{players?.length} ZAGLOSOWALO
          </Typography>
        </Box>
        <Box sx={styles.usersChip}>
          {players?.map((p, index) => (
            <Chip
              sx={styles.userChip}
              color={
                submittedPlayers.includes(p.id) || roundCompleted.length !== 0
                  ? DsColor.TagCyanBackground
                  : DsColor.TagGrayBackground
              }
              borderColor={
                submittedPlayers.includes(p.id) || roundCompleted.length !== 0
                  ? DsColor.LimeGreen
                  : DsColor.TagGrayBorder
              }
            >
              <Avatar
                src={avatars[index]}
                color={colors[index]}
                borderColor={borderColors[index]}
                sx={styles.avatar}
              />
              <Typography>{p.username}</Typography>
              <Pin
                color={
                  submittedPlayers.includes(p.id) || roundCompleted.length !== 0
                    ? DsColor.LimeGreen
                    : DsColor.TagGrayBorder
                }
              />
              {displayScore && roundCompleted && (
                <Chip
                  sx={styles.score}
                  color={DsColor.LimeGreen}
                  borderColor={DsColor.Black}
                >
                  <Typography>
                    +{roundCompleted.find((s) => s.PlayerId === p.id)?.Score}
                  </Typography>
                </Chip>
              )}
            </Chip>
          ))}
        </Box>
      </>
    );
  }, [players, submittedPlayers, roundCompleted, displayScore]);

  return (
    <Box sx={styles.container}>
      <Box sx={styles.logoWrapper}>
        <Logo sx={styles.logo} />
        <Panel
          sx={styles.logoPanel}
          color={DsColor.Black}
          backgroundColor={DsColor.HotPink}
        >
          <Typography>KTORY DEBIL TO POWIEDZIAL</Typography>
        </Panel>
      </Box>
      <Box sx={styles.questionsContainer}>
        {<LoadingScreen isLoading={isLoading} />}
        {!gameCompleted && currentQuestion && !isLoading && (
          <Box sx={styles.wrapper}>
            <Question question={currentQuestion} displayScore={displayScore} />
            <Box sx={styles.usersBox}>
              <Panel
                sx={styles.usersPanel}
                color={DsColor.LimeGreen}
                backgroundColor={DsColor.White}
              >
                {PlayersState}
              </Panel>
            </Box>
          </Box>
        )}
        {gameCompleted && <Results />}
      </Box>
    </Box>
  );
};

export default QuestionsContext;
