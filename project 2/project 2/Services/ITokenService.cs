using BookAppAPI.Models;

namespace BookAppAPI.Services
{
    public interface ITokenService
    {
        string CreateToken(User user);
    }
}
