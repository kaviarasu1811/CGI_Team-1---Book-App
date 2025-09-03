namespace BookAppAPI.Dtos
{
    public class FavoriteDto
    {
        public int Id { get; set; }

        public int UserId { get; set; }
        public string Username { get; set; } = string.Empty;

        public int BookId { get; set; }
        public string BookTitle { get; set; } = string.Empty;
    }
}
