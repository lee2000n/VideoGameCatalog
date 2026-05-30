namespace VideoGameCatalog.Api.Dtos;

public record VideoGameDto(
    int Id,
    string Title,
    string Genre,
    string Publisher,
    int ReleaseYear,
    string? Description);
