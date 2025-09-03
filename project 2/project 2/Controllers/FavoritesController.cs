using BookAppAPI.Data;
using BookAppAPI.Dtos;
using BookAppAPI.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace BookAppAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class FavoritesController : ControllerBase
    {
        private readonly AppDbContext _context;
        public FavoritesController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<FavoriteDto>>> GetFavorites()
        {
            return await _context.Favorites
                .Include(f => f.User)
                .Include(f => f.Book)
                .Select(f => new FavoriteDto
                {
                    Id = f.Id,
                    UserId = f.UserId,
                    Username = f.User.Username,
                    BookId = f.BookId,
                    BookTitle = f.Book.Title
                })
                .ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<FavoriteDto>> GetFavorite(int id)
        {
            var favorite = await _context.Favorites
                .Include(f => f.User)
                .Include(f => f.Book)
                .Where(f => f.Id == id)
                .Select(f => new FavoriteDto
                {
                    Id = f.Id,
                    UserId = f.UserId,
                    Username = f.User.Username,
                    BookId = f.BookId,
                    BookTitle = f.Book.Title
                })
                .FirstOrDefaultAsync();

            if (favorite == null) return NotFound();

            return favorite;
        }

        [HttpPost]
        public async Task<ActionResult<FavoriteDto>> PostFavorite(FavoriteDto dto)
        {
            var favorite = new Favorite
            {
                UserId = dto.UserId,
                BookId = dto.BookId
            };

            _context.Favorites.Add(favorite);
            await _context.SaveChangesAsync();

            var result = await _context.Favorites
                .Include(f => f.User)
                .Include(f => f.Book)
                .Where(f => f.Id == favorite.Id)
                .Select(f => new FavoriteDto
                {
                    Id = f.Id,
                    UserId = f.UserId,
                    Username = f.User.Username,
                    BookId = f.BookId,
                    BookTitle = f.Book.Title
                })
                .FirstOrDefaultAsync();

            return CreatedAtAction(nameof(GetFavorites), new { id = favorite.Id }, result);
        }


        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteFavorite(int id)
        {
            var favorite = await _context.Favorites.FindAsync(id);
            if (favorite == null) return NotFound();
            _context.Favorites.Remove(favorite);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
