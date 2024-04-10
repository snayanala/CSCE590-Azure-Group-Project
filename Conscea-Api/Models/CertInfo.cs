using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace Conscea_Api.Models;


public class CertInfo
{
    [Required, Key]
    public string CertId { get; set; }

    [Required]
    public string Name { get; set; }

    public string Level { get; set; }

    public string Category { get; set; }

    public bool Expire { get; set; }

    public ICollection<CertArchive> CertArchives { get; }
}