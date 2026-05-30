using Microsoft.EntityFrameworkCore;
using VideoGameCatalog.Api.Models;

namespace VideoGameCatalog.Api.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<VideoGame> VideoGames => Set<VideoGame>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<VideoGame>().HasData(
            new VideoGame
            {
                Id = 1,
                Title = "Elden Ring",
                Genre = "Action RPG",
                Publisher = "Bandai Namco Entertainment",
                ReleaseYear = 2022,
                Description = "Open-world action RPG with challenging combat."
            },
            new VideoGame
            {
                Id = 2,
                Title = "Baldur's Gate 3",
                Genre = "RPG",
                Publisher = "Larian Studios",
                ReleaseYear = 2023,
                Description = "Party-based role-playing game inspired by Dungeons & Dragons."
            },
            new VideoGame
            {
                Id = 3,
                Title = "Cyberpunk 2077",
                Genre = "Action RPG",
                Publisher = "CD Projekt",
                ReleaseYear = 2020,
                Description = "Story-driven open-world game set in Night City."
            },
            new VideoGame
            {
                Id = 4,
                Title = "The Legend of Zelda: Tears of the Kingdom",
                Genre = "Adventure",
                Publisher = "Nintendo",
                ReleaseYear = 2023,
                Description = "Adventure game focused on exploration, puzzles, and creativity."
            }
        );
    }
}
