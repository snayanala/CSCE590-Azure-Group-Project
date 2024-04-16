using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace Conscea_Api.Models;

[PrimaryKey(nameof(Id))]
public class Account
{
    
    [Required]
    public int Id { get; set; }

    [Required, StringLength(32)]
    public string Username { get; set; }

    /* Password stored as SHA-256 hash code. */
    /* Password. 32 chars long seems like a prudent limit. */
    [Required, Column(TypeName = "varbinary(32)")]
    public byte[] ShaDigest { get; set; }

    [Required]
    public bool IsOnline { get; set; }

    [Required, EmailAddress]
    public string Email { get; set; }

    [StringLength(10)]
    public string? Phone { get; set; }

    [StringLength(1)]
    public string? Grade { get; set; }

    public string? FirstName { get; set; }
    public string? LastName { get; set; }
    public string? Role { get; set; }

    public ICollection<CertArchive> CertArchives { get; }
}
