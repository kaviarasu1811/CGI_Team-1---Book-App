using System.Text.Json.Serialization;

namespace BookAppAPI.Models
{
    public class Author
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;

        // Navigation
        public List<Book> Books { get; set; } = new();
    }
}
