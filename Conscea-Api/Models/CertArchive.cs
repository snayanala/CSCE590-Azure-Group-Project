using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Conscea_Api.Models;


public class CertArchive
{
    [Required, Key, ForeignKey("Account")]
    public int AccountId { get; set; }

    [Required, Key, ForeignKey("CertInfo")]
    public string CertInfoId { get; set; }

    [Required, Key]
    public DateTime CertifiedDate { get; set; }

    [DatabaseGenerated(DatabaseGeneratedOption.Computed)]
    public DateTime? ExpireDate { get; set; }

    public Account Account { get; set; }
    public CertInfo CertInfo { get; set; }
}
