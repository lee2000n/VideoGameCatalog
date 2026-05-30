using System.ComponentModel.DataAnnotations;

namespace VideoGameCatalog.Api.Models;

public class VideoGame
{
    public int Id { get; set; }

    [Required]
    [MaxLength(120)]
    public string Title { get; set; } = string.Empty;

    [Required]
    [MaxLength(80)]
    public string Genre { get; set; } = string.Empty;

    [Required]
    [MaxLength(120)]
    public string Publisher { get; set; } = string.Empty;

    [Range(1970, 2100)]
    public int ReleaseYear { get; set; }

    [MaxLength(500)]
    public string? Description { get; set; }
}
