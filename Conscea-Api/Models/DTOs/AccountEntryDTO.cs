namespace Conscea_Api.Models.DTOs;


public class AccountEntryDTO
{
    public int Id { get; set; }
    public string Username { get; set; }
    public string? FirstName { get; set; }
    public string? LastName { get; set; }
    public string Email { get; set; }
    public string? Mobile { get; set; }
    public string? Grade { get; set; }
    public string? Role { get; set; }
    public bool IsOnline { get; set; }

    public void DeriveFromAccount(Account src) {
        Id = src.Id;
        Username = src.Username;
        FirstName = src.FirstName;
        LastName = src.LastName;
        Email = src.Email;
        Mobile = src.Mobile;
        Grade = src.Grade;
        Role = src.Role;
        IsOnline = src.IsOnline;
    }

    // don't think this is necessary
    // public ICollection<CertArchiveDTO> CertArchives { get; set; }
}