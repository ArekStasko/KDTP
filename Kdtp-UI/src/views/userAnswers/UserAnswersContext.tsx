import { Box } from "@mui/material";
import {
  useGetPlayersQuery,
  useGetQuestionsSetQuery, useValidateSessionQuery,
} from "../../api/RTK/Game.ts";
import { useEffect, useState } from "react";
import type { QuestionSet } from "../../api/models/QuestionSet.ts";
import { UserAnswers } from "./userAnswers.tsx";
import styles from "./styles.ts";
import { useEvent } from "../../common/eventContext/eventContext.tsx";
import { LoadingScreen } from "../../common/loadingScreen/LoadingScreen.tsx";
import { Logo } from "../../common/logo/Logo.tsx";
import { GameCompleted } from "./gameCompleted/GameCompleted.tsx";
import { getPlayerId } from "../../api/services/cookieService.ts";
import {useNavigate, useParams } from "react-router";
import RoutingPaths from "../../routing/routingConstants.ts";

const UserAnswersContext = () => {
  const playerId = getPlayerId();
  const navigate = useNavigate();
  const {id} = useParams();
  const { roundCompleted, clearSubmittedPlayers, clearRoundCompleted } =
    useEvent();
  const { data: isSessionValid, isLoading: validatingSession } = useValidateSessionQuery(id!);
  const { data: players, refetch } = useGetPlayersQuery();
  const { data: questionSetsWithSession, isLoading } = useGetQuestionsSetQuery();
  const [gameCompleted, setGameCompleted] = useState(false);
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
        setGameCompleted(true);
      }, 5000);
      return;
    }
    setTimeout(() => {
      clearSubmittedPlayers();
      clearRoundCompleted();
      setCurrentQuestion(questionSets[currentQuestionIndex + 1]);
    }, 6000);
  }, [roundCompleted]);

  return (
    <Box sx={styles.container}>
      <Box sx={styles.logoWrapper}>
        <Logo sx={styles.logo} />
      </Box>
      <Box sx={styles.answersContainer}>
        {<LoadingScreen isLoading={isLoading} />}
        {!gameCompleted && currentQuestion && !isLoading && (
          <UserAnswers questionSet={currentQuestion} />
        )}
        {players && players.length > 0 && gameCompleted && (
          <GameCompleted player={players.find((p) => p.id === playerId)} />
        )}
      </Box>
    </Box>
  );
};

export default UserAnswersContext;
