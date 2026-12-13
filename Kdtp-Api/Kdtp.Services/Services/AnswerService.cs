using Kdtp.Domain.Models;
using Kdtp.Domain.Models.Persistance;
using Kdtp.Services.Realtime;

namespace Kdtp.Services.Services;

public class AnswerService(IGameState gameState, IRealtimeNotifier realtimeNotifier) : IAnswerService
{
    public async Task SaveAnswer(Answer answer, Guid playerId)
    {
        bool roundCompleted;
        List<PlayerScore> playerScores = new List<PlayerScore>();
        lock (gameState.SyncRoot)
        {
            var playerState = gameState.Players.FirstOrDefault(p => p.Id == playerId);
            if(playerState == null) throw new NullReferenceException($"Player {playerId} not found");
            playerState.LastSubmittedAnswer = answer.IsCorrect;
            playerState.HasSubmittedAnswer = true;

            roundCompleted = gameState.Players.All(p => p.HasSubmittedAnswer);

            if (roundCompleted)
            {
                var correctAnswers = gameState.Players.Count(p => p.LastSubmittedAnswer);
                var singlePoints = correctAnswers == 0 ? 1000 : 1000 / correctAnswers;
                gameState.Players.ForEach(p =>
                {
                    playerScores.Add(new PlayerScore()
                    {
                        PlayerId = p.Id,
                        Score = p.LastSubmittedAnswer ? singlePoints : 0
                    });

                    if (p.LastSubmittedAnswer)
                        p.Score += singlePoints;
                    
                    p.HasSubmittedAnswer = false;
                });
                
                var nextQuestion = gameState.QuestionSets?
                    .SkipWhile(q => q.Question.Id != gameState.CurrentQuestionSetId)
                    .Skip(1)
                    .FirstOrDefault();
                        
                if (nextQuestion is not null)
                    gameState.CurrentQuestionSetId = nextQuestion.Question.Id;
            }
        }
        
        if (roundCompleted)
        {
            await realtimeNotifier.RoundCompleted(playerScores);
            return;
        }

        await realtimeNotifier.PlayerSubmit(playerId);
    }
}