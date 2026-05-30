using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace VideoGameCatalog.Api.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "VideoGames",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Title = table.Column<string>(type: "nvarchar(120)", maxLength: 120, nullable: false),
                    Genre = table.Column<string>(type: "nvarchar(80)", maxLength: 80, nullable: false),
                    Publisher = table.Column<string>(type: "nvarchar(120)", maxLength: 120, nullable: false),
                    ReleaseYear = table.Column<int>(type: "int", nullable: false),
                    Description = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_VideoGames", x => x.Id);
                });

            migrationBuilder.InsertData(
                table: "VideoGames",
                columns: new[] { "Id", "Description", "Genre", "Publisher", "ReleaseYear", "Title" },
                values: new object[,]
                {
                    { 1, "Open-world action RPG with challenging combat.", "Action RPG", "Bandai Namco Entertainment", 2022, "Elden Ring" },
                    { 2, "Party-based role-playing game inspired by Dungeons & Dragons.", "RPG", "Larian Studios", 2023, "Baldur's Gate 3" },
                    { 3, "Story-driven open-world game set in Night City.", "Action RPG", "CD Projekt", 2020, "Cyberpunk 2077" },
                    { 4, "Adventure game focused on exploration, puzzles, and creativity.", "Adventure", "Nintendo", 2023, "The Legend of Zelda: Tears of the Kingdom" }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "VideoGames");
        }
    }
}
