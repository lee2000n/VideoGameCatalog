using Microsoft.AspNetCore.Mvc;
using VideoGameCatalog.Api.Dtos;
using VideoGameCatalog.Api.Services;

namespace VideoGameCatalog.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class VideoGamesController : ControllerBase
{
    private readonly IVideoGameService _videoGameService;

    public VideoGamesController(IVideoGameService videoGameService)
    {
        _videoGameService = videoGameService;
    }

    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<VideoGameDto>>> GetAll()
    {
        var games = await _videoGameService.GetAllAsync();
        return Ok(games);
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<VideoGameDto>> GetById(int id)
    {
        var game = await _videoGameService.GetByIdAsync(id);
        return game is null ? NotFound() : Ok(game);
    }
    [HttpPost]
public async Task<ActionResult<VideoGameDto>> Create(CreateVideoGameDto dto)
{
    var game = await _videoGameService.CreateAsync(dto);

    return CreatedAtAction(
        nameof(GetById),
        new { id = game.Id },
        game);
}
[HttpDelete("{id:int}")]
public async Task<IActionResult> Delete(int id)
{
    var deleted = await _videoGameService.DeleteAsync(id);

    return deleted ? NoContent() : NotFound();
}
    [HttpPut("{id:int}")]
    public async Task<ActionResult<VideoGameDto>> Update(int id, UpdateVideoGameDto dto)
    {
        var updatedGame = await _videoGameService.UpdateAsync(id, dto);
        return updatedGame is null ? NotFound() : Ok(updatedGame);
    }
}
