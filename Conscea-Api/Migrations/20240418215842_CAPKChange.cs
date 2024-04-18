using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ConsceaApi.Migrations
{
    /// <inheritdoc />
    public partial class CAPKChange : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropPrimaryKey(
                name: "PK_CertArchive",
                table: "CertArchive");

            migrationBuilder.AlterColumn<string>(
                name: "CertId",
                table: "CertArchive",
                type: "nvarchar(max)",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "nvarchar(450)");

            migrationBuilder.AddPrimaryKey(
                name: "PK_CertArchive",
                table: "CertArchive",
                column: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropPrimaryKey(
                name: "PK_CertArchive",
                table: "CertArchive");

            migrationBuilder.AlterColumn<string>(
                name: "CertId",
                table: "CertArchive",
                type: "nvarchar(450)",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "nvarchar(max)");

            migrationBuilder.AddPrimaryKey(
                name: "PK_CertArchive",
                table: "CertArchive",
                columns: new[] { "AccountId", "CertId", "CertifiedDate" });
        }
    }
}
