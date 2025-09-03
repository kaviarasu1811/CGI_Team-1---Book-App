namespace BookAppAPI.Models
{
    public class Favorite
    {
        public int Id { get; set; }

        // Foreign Keys
        public int UserId { get; set; }
        public int BookId { get; set; }

        // Navigation
        public User User { get; set; }
        public Book Book { get; set; }
    }
}
