using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace BookAppAPI.Models
{
    public class Book
    {
        public int Id { get; set; }

        [Required]
        public string Title { get; set; } = string.Empty;
        public string Genre { get; set; } = string.Empty;

        [Required]
        public int AuthorId { get; set; }


        // Navigation
        [ForeignKey("AuthorId")]
        public Author? Author { get; set; }
        public List<Favorite> Favorites { get; set; } = new();
    }
}
