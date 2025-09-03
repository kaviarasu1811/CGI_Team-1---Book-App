using System.ComponentModel.DataAnnotations;

namespace BookAppAPI.Models
{
    public class User
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public string Username { get; set; } = string.Empty;

        [Required]
        public byte[] PasswordHash { get; set; } = Array.Empty<byte>();

        [Required]
        public byte[] PasswordSalt { get; set; } = Array.Empty<byte>();

        public string? ProfileImageUrl { get; set; }

        // Mark Favorites as optional + initialize it
        public List<Favorite>? Favorites { get; set; } = new List<Favorite>();
    }
}
