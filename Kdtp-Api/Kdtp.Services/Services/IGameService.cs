using Kdtp.Domain.Models;

namespace Kdtp.Services.Services;

public interface IGameService
{
    IReadOnlyCollection<Player> GetPlayers();
    Task CreateSession();
    bool IsSessionValid(string id);
    void DeleteSession(string id);
    Task<Player> JoinAsync(string username);
    Task<QuestionSetWithSession> GetQuestionSetsAsync();
}