using Kdtp.Domain.Enums;
using Kdtp.Domain.Models;
using Kdtp.Persistance.repository;
using Kdtp.Services.Realtime;

namespace Kdtp.Services.Services;

public class GameService(IGameState gameState, IRealtimeNotifier realtimeNotifier, IGameRepository repository) : IGameService
{
    private readonly object _lock = new();
    
    public IReadOnlyCollection<Player> GetPlayers()
    {
        lock (_lock)
        {
            return gameState.Players
                .Select(ClonePlayer)
                .ToArray();
        }
    }

    public async Task CreateSession()
    {
        lock (gameState.SyncRoot)
        {
            gameState.Session = new Session();
            gameState.Status = GameStatus.InProgress;
        }
        
        await realtimeNotifier.GameStartedAsync(gameState.Session);
    }

    public bool IsSessionValid(string id)
    {
        Guid sessionId;
        lock (gameState.SyncRoot)
        {
            if (gameState.Session == null)
            {
                return false;
            }
            sessionId = gameState.Session.Id;
        }
        
        return id == sessionId.ToString();
    }

    public void DeleteSession(string id)
    {
        lock (gameState.SyncRoot)
        {
            gameState.Session = null;
            gameState.Players.Clear();
            gameState.Status = null;
        }
    }

    public async Task<Player> JoinAsync(string username)
    {
        if (string.IsNullOrWhiteSpace(username))
        {
            throw new ArgumentNullException(nameof(username));
        }

        username = username.Trim();

        Player player;

        lock (gameState.SyncRoot)
        {
            if (gameState.Players.Count >= 10)
            {
                throw new InvalidOperationException("The game is full");
            }

            if (gameState.Players.Any(
                    p => string.Equals(
                        p.Username,
                        username,
                        StringComparison.OrdinalIgnoreCase)))
            {
                throw new InvalidOperationException(
                    "This username is already taken.");
            }
            
            var role = gameState.Players.Count == 0
                ? PlayerRole.SuperPlayer
                : PlayerRole.Player;
            
            player = new Player
            {
                Username = username,
                Role = role
            };
            
            gameState.Players.Add(player);
        }

        await realtimeNotifier.PlayerJoinedAsync(
            player.Id,
            player.Username,
            player.Role.ToString());

        return ClonePlayer(player);
    }

    public async Task<QuestionSetWithSession> GetQuestionSetsAsync()
    {
        var result = new QuestionSetWithSession();
        lock (gameState.SyncRoot)
        {
            if (gameState.QuestionSets != null)
            {
                result.questionSets = gameState.QuestionSets;
                result.currentQuestionSet = gameState.CurrentQuestionSetId;
                return result;
            }
        }
        var questionSets = await repository.GetQuestionsSetAsync();
        
        lock (gameState.SyncRoot)
        {
            gameState.QuestionSets = questionSets;
            gameState.CurrentQuestionSetId = questionSets.FirstOrDefault().Question.Id;
        }
        
        result.questionSets = questionSets;
        result.currentQuestionSet = questionSets.FirstOrDefault().Question.Id;
        
        return result;
    }

    private static Player ClonePlayer(Player player) => new()
    {
        Id = player.Id,
        Username = player.Username,
        Role = player.Role,
        HasSubmittedAnswer = player.HasSubmittedAnswer,
        Score = player.Score
    };
}