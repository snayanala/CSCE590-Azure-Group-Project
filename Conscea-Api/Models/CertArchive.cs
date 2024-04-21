using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Conscea_Api.Models
{
    public class CertArchive : IComparable<CertArchive>
    {
    [Required, Key]
    public Guid Id { get; set; }

    [Required]
    public int EmployeeId { get; set; }
    public virtual Employee? Employee { get; set; }

    [Required]
    public required string CertificateName { get; set; }   
     public virtual CertArchive? Certificate { get; set; }

    [Required]
    public DateTime CertifiedDate { get; set; }

    [DatabaseGenerated(DatabaseGeneratedOption.Computed)]
    public DateTime? ExpiryDate { get; set; }

    public int CompareTo(CertArchive? other)
    {
        if (other != null)
        {
        return this.Id.CompareTo(other.Id);
        }
        // if null or otherwise, return 
        return 1;
    }
    }
}
