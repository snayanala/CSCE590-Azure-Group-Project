namespace Conscea_Api.Models.DTOs;


public class CertArchiveDTO
{
    public int AccountId { get; set; }
    public string CertInfoId { get; set; }
    public DateTime CertifiedDate { get; set; }
    public DateTime? ExpireDate { get; set; }
    public AccountDTO Account { get; set; }
    public CertInfoDTO CertInfo { get; set; }
}
