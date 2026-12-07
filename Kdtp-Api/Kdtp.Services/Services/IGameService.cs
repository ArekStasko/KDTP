using Kdtp.Domain.Models;

namespace Kdtp.Services.Services;

public interface IGameService
{
    IReadOnlyCollection<Player> GetPlayers();
    Task CreateSession();
    bool IsSessionValid(string id);
    Task<Player> JoinAsync(string username);
    
    Task<List<QuestionSet>> GetQuestionSetsAsync();
}