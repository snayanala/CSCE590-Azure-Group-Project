using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Conscea_Api.Models;


public class CertArchive
{
    [Required, ForeignKey("Account")]
    public int AccountId { get; set; }

    [Required, ForeignKey("CertInfo")]
    public string CertInfoId { get; set; }

    [Required]
    public DateTime CertifiedDate { get; set; }

    [DatabaseGenerated(DatabaseGeneratedOption.Computed)]
    public DateTime? ExpireDate { get; set; }

    public Account Account { get; set; }
    public CertInfo CertInfo { get; set; }
}
