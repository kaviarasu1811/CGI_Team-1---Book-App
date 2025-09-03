using BookAppAPI.Data;
using BookAppAPI.Dtos;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace BookAppAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class SearchController : ControllerBase
    {
        private readonly AppDbContext _context;
        public SearchController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet("books")]
        public async Task<ActionResult<IEnumerable<BookDto>>> SearchBooks(string query)
        {
            var books = await _context.Books
                .Include(b => b.Author)
                .Where(b => b.Title.Contains(query))
                .Select(b => new BookDto
                {
                    Id = b.Id,
                    Title = b.Title,
                    Genre = b.Genre,
                    AuthorId = b.AuthorId,
                    AuthorName = b.Author.Name
                })
                .ToListAsync();

            return Ok(books);
        }

        [HttpGet("authors")]
        public async Task<ActionResult<IEnumerable<AuthorDto>>> SearchAuthors(string query)
        {
            var authors = await _context.Authors
                .Where(a => a.Name.Contains(query))
                .Select(a => new AuthorDto
                {
                    Id = a.Id,
                    Name = a.Name
                })
                .ToListAsync();

            return Ok(authors);
        }
    }
}
