namespace Kdtp.Domain.Models;

public class QuestionSetWithSession
{
    public int currentQuestionSet { get; set; }
    public List<QuestionSet> questionSets { get; set; }
}