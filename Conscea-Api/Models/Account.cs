using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace Conscea_Api.Models;


public class Account
{
    [Required, Key]
    public int Id { get; set; }  // todo: foreign key

    [Required, StringLength(32), Index(IsUnique = true)]
    public string Username { get; set; }

    /* Password stored as SHA-256 hash code. */
    /* Password. 32 chars long seems like a prudent limit. */
    [Required, Column(TypeName = "varbinary(32)")]
    public byte[] ShaDigest { get; set; }

    [Required]
    public bool IsOnline { get; set; }

    [Required, EmailAddress, Index(IsUnique = true)]
    public string Email { get; set; }

    [StringLength(10), Index(IsUnique = true)]
    public string? Phone { get; set; }

    [StringLength(1)]
    public string? Grade { get; set; }

    public string? FirstName { get; set; }
    public string? LastName { get; set; }
    public string? Role { get; set; }

    public ICollection<CertArchive> CertArchives { get; }
}
