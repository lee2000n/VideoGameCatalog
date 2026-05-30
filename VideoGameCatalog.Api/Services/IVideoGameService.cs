using VideoGameCatalog.Api.Dtos;

namespace VideoGameCatalog.Api.Services;

public interface IVideoGameService
{
    Task<IReadOnlyList<VideoGameDto>> GetAllAsync();
    Task<VideoGameDto?> GetByIdAsync(int id);
    Task<VideoGameDto?> UpdateAsync(int id, UpdateVideoGameDto dto);
}
