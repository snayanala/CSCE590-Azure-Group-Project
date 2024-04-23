namespace Conscea_Api.Models.DTOs;


public class CertArchiveEntryDTO
{
    public Guid Id {get;set;}
    public int AccountId { get; set; }
    public string CertId { get; set; }
    public DateOnly CertifiedDate { get; set; }
    public DateOnly? ExpiryDate { get; set; }
    
}
