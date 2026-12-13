import kdtpApi from "../KdtpApi.ts";
import type { Player } from "../models/Player.ts";
import type { Answer } from "../models/Answer.ts";
import type {QuestionSetWithSession} from "../models/QuestionSetWithSession.ts";

export type JoinGame = {
  Username: string;
};

export type SubmitAnswer = {
  PlayerId: string;
  Answer: Answer;
};

export const GameApi = kdtpApi.injectEndpoints({
  endpoints: (build) => ({
    getPlayers: build.query<Player[], void>({
      query: () => "game/players",
      providesTags: ["Players"],
    }),
    getQuestionsSet: build.query<QuestionSetWithSession, void>({
      query: () => "game/questions-set",
    }),
    joinPlayer: build.mutation<Player, JoinGame>({
      query: (body) => ({
        url: "game/players",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Players"],
    }),
    createSession: build.mutation<void, void>({
      query: (body) => ({
        url: "game/session",
        method: "POST",
        body,
      }),
    }),
    validateSession: build.query<boolean, string>({
      query: (session) => `game/session/${session}`,
    }),
    submitAnswer: build.mutation<void, SubmitAnswer>({
      query: (body) => ({
        url: "answers/",
        method: "POST",
        body,
      }),
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetPlayersQuery,
  useGetQuestionsSetQuery,
  useJoinPlayerMutation,
  useCreateSessionMutation,
  useSubmitAnswerMutation,
    useValidateSessionQuery
} = GameApi;
