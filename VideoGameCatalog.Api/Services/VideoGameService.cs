using Microsoft.EntityFrameworkCore;
using VideoGameCatalog.Api.Data;
using VideoGameCatalog.Api.Dtos;
using VideoGameCatalog.Api.Models;

namespace VideoGameCatalog.Api.Services;

public class VideoGameService : IVideoGameService
{
    private readonly AppDbContext _context;

    public VideoGameService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<IReadOnlyList<VideoGameDto>> GetAllAsync()
    {
        return await _context.VideoGames
            .AsNoTracking()
            .OrderBy(game => game.Title)
            .Select(game => ToDto(game))
            .ToListAsync();
    }

    public async Task<VideoGameDto?> GetByIdAsync(int id)
    {
        var game = await _context.VideoGames
            .AsNoTracking()
            .FirstOrDefaultAsync(item => item.Id == id);

        return game is null ? null : ToDto(game);
    }
	
	public async Task<VideoGameDto> CreateAsync(CreateVideoGameDto dto)
{
    var game = new VideoGame
    {
        Title = dto.Title.Trim(),
        Genre = dto.Genre.Trim(),
        Publisher = dto.Publisher.Trim(),
        ReleaseYear = dto.ReleaseYear,
        Description = dto.Description?.Trim()
    };

    _context.VideoGames.Add(game);
    await _context.SaveChangesAsync();

    return ToDto(game);
}

    public async Task<VideoGameDto?> UpdateAsync(int id, UpdateVideoGameDto dto)
    {
        var game = await _context.VideoGames.FindAsync(id);
        if (game is null)
        {
            return null;
        }

        game.Title = dto.Title.Trim();
        game.Genre = dto.Genre.Trim();
        game.Publisher = dto.Publisher.Trim();
        game.ReleaseYear = dto.ReleaseYear;
        game.Description = dto.Description?.Trim();

        await _context.SaveChangesAsync();

        return ToDto(game);
    }
    public async Task<bool> DeleteAsync(int id)
{
    var game = await _context.VideoGames.FindAsync(id);

    if (game is null)
    {
        return false;
    }

    _context.VideoGames.Remove(game);
    await _context.SaveChangesAsync();

    return true;
}
    private static VideoGameDto ToDto(VideoGame game)
    {
        return new VideoGameDto(
            game.Id,
            game.Title,
            game.Genre,
            game.Publisher,
            game.ReleaseYear,
            game.Description);
    }
}
