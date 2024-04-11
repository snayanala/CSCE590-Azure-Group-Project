using Conscea_Api.Models;
using Microsoft.EntityFrameworkCore;

namespace Conscea_Api.Data;

public class ConsceaContext : DbContext
{
    public ConsceaContext(DbContextOptions<ConsceaContext> opts) : base(opts) { return; }

    // using the convention of plural table names and singular class names
    public DbSet<Account> Accounts { get; set; }
    public DbSet<CertInfo> CertInfos { get; set; }
    public DbSet<CertArchive> CertArchives { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // not needed since the names are same, but good practice to have
        modelBuilder.Entity<Account>().ToTable("Account");
        modelBuilder.Entity<CertInfo>().ToTable("CertInfo");
        modelBuilder.Entity<CertArchive>().ToTable("CertArchive");

        modelBuilder.Entity<CertArchive>()
            .HasKey(ca => new { ca.AccountId, ca.CertInfoId, ca.CertifiedDate });

        modelBuilder.Entity<CertArchive>()
            .Property(ca => ca.ExpireDate)
            .HasComputedColumnSql(
                "CASE WHEN [CertInfo].[Expire] = 1 THEN DATEADD(year, 1, [CertifiedDate]) ELSE CONVERT(datetime, '9999-12-31 23:59:59.997') END");

        // Setting the Unique Keys
        modelBuilder.Entity<Account>()
        .HasIndex(a => a.Username)
        .IsUnique();

        modelBuilder.Entity<Account>()
        .HasIndex(a => a.Email)
        .IsUnique();

        modelBuilder.Entity<Account>()
        .HasIndex(a => a.Phone)
        .IsUnique();

        modelBuilder.Entity<CertInfo>()
        .HasIndex(a => a.Name)
        .IsUnique();
    }
}