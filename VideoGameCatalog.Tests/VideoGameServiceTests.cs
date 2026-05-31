using Microsoft.EntityFrameworkCore;
using VideoGameCatalog.Api.Data;
using VideoGameCatalog.Api.Dtos;
using VideoGameCatalog.Api.Models;
using VideoGameCatalog.Api.Services;
using Xunit;
namespace VideoGameCatalog.Tests;

public class VideoGameServiceTests
{
    [Fact]
    public async Task GetAllAsync_ReturnsAllGames()
    {
        await using var context = CreateContext();
        context.VideoGames.AddRange(
            new VideoGame { Id = 1, Title = "Halo Infinite", Genre = "Shooter", Publisher = "Xbox Game Studios", ReleaseYear = 2021 },
            new VideoGame { Id = 2, Title = "Minecraft", Genre = "Sandbox", Publisher = "Mojang Studios", ReleaseYear = 2011 }
        );
        await context.SaveChangesAsync();

        var service = new VideoGameService(context);

        var result = await service.GetAllAsync();

        Assert.Equal(2, result.Count);
        Assert.Contains(result, game => game.Title == "Halo Infinite");
        Assert.Contains(result, game => game.Title == "Minecraft");
    }

    [Fact]
    public async Task GetByIdAsync_WhenGameExists_ReturnsGame()
    {
        await using var context = CreateContext();
        context.VideoGames.Add(new VideoGame
        {
            Id = 1,
            Title = "Forza Horizon 5",
            Genre = "Racing",
            Publisher = "Xbox Game Studios",
            ReleaseYear = 2021
        });
        await context.SaveChangesAsync();

        var service = new VideoGameService(context);

        var result = await service.GetByIdAsync(1);

        Assert.NotNull(result);
        Assert.Equal("Forza Horizon 5", result.Title);
    }

    [Fact]
    public async Task UpdateAsync_WhenGameExists_UpdatesGame()
    {
        await using var context = CreateContext();
        context.VideoGames.Add(new VideoGame
        {
            Id = 1,
            Title = "Original Title",
            Genre = "Original Genre",
            Publisher = "Original Publisher",
            ReleaseYear = 2000
        });
        await context.SaveChangesAsync();

        var service = new VideoGameService(context);
        var updateDto = new UpdateVideoGameDto
        {
            Title = "Updated Title",
            Genre = "RPG",
            Publisher = "Updated Publisher",
            ReleaseYear = 2024,
            Description = "Updated description"
        };

        var result = await service.UpdateAsync(1, updateDto);

        Assert.NotNull(result);
        Assert.Equal("Updated Title", result.Title);
        Assert.Equal("RPG", result.Genre);
        Assert.Equal(2024, result.ReleaseYear);
    }

    [Fact]
    public async Task UpdateAsync_WhenGameDoesNotExist_ReturnsNull()
    {
        await using var context = CreateContext();
        var service = new VideoGameService(context);

        var result = await service.UpdateAsync(999, new UpdateVideoGameDto
        {
            Title = "Missing",
            Genre = "Unknown",
            Publisher = "Unknown",
            ReleaseYear = 2024
        });

        Assert.Null(result);
    }
    [Fact]
    public async Task CreateAsync_CreatesGame()
    {
        await using var context = CreateContext();
        var service = new VideoGameService(context);

        var createDto = new CreateVideoGameDto
        {
            Title = "The Legend of Zelda",
            Genre = "Adventure",
            Publisher = "Nintendo",
            ReleaseYear = 2023,
            Description = "Created from unit test"
        };

        var result = await service.CreateAsync(createDto);

        Assert.NotNull(result);
        Assert.True(result.Id > 0);
        Assert.Equal("The Legend of Zelda", result.Title);
        Assert.Equal("Adventure", result.Genre);
        Assert.Equal("Nintendo", result.Publisher);
        Assert.Equal(2023, result.ReleaseYear);

        var savedGame = await context.VideoGames.FirstOrDefaultAsync(game => game.Id == result.Id);
        Assert.NotNull(savedGame);
        Assert.Equal("The Legend of Zelda", savedGame.Title);
    }
    [Fact]
    public async Task DeleteAsync_WhenGameExists_DeletesGame()
    {
        await using var context = CreateContext();

        context.VideoGames.Add(new VideoGame
        {
            Id = 1,
            Title = "Delete Me",
            Genre = "Action",
            Publisher = "Test",
            ReleaseYear = 2024
        });

        await context.SaveChangesAsync();

        var service = new VideoGameService(context);

        var result = await service.DeleteAsync(1);

        Assert.True(result);

        var deletedGame = await context.VideoGames.FindAsync(1);

        Assert.Null(deletedGame);
    }

    [Fact]
    public async Task DeleteAsync_WhenGameDoesNotExist_ReturnsFalse()
    {
        await using var context = CreateContext();

        var service = new VideoGameService(context);

        var result = await service.DeleteAsync(999);

        Assert.False(result);
    }
    private static AppDbContext CreateContext()
    {
        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseInMemoryDatabase(Guid.NewGuid().ToString())
            .Options;

        return new AppDbContext(options);
    }
}
