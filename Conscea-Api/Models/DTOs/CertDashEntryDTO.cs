namespace Conscea_Api.Models.DTOs;


public class CertDashEntryDTO : IComparable<CertDashEntryDTO> {
    /// <summary>
    /// Id of user whose cert this is
    /// </summary> 
    public CertDashEntryDTO(Account earner, CertInfo certificate, DateTime certDate) {
        Id = earner.Id;
        FName = earner.FirstName;
        LName = earner.LastName;
        Email = earner.Email;
        Mobile = earner.Mobile;
        Role = earner.Role;
        Grade = earner.Grade;
        Username = earner.Username;
        Certification = certificate.Id;
        CertificationName = certificate.Name;
        Level = certificate.Level;
        Category = certificate.Category;
        
        CertDate = DateOnly.FromDateTime(certDate);
    }

    public CertDashEntryDTO(Account earner, CertInfo certificate) {
        Id = earner.Id;
        FName = earner.FirstName;
        LName = earner.LastName;
        Email = earner.Email;
        Mobile = earner.Mobile;
        Role = earner.Role;
        Grade = earner.Grade;
        Username = earner.Username;
        Certification = certificate.Id;
        CertificationName = certificate.Name;
        Level = certificate.Level;
        Category = certificate.Category;
        
        CertDate = null;
    }

    public int Id {get;set;} 

    public string? FName {get;set;}
    public string? LName {get;set;}
    public string? Email {get;set;}
    public string? Mobile {get;set;}

    public string? Role {get;set;}
    public string? Grade {get;set;}
    public string? Username {get;set;}
    /// <summary>
    /// The Cert ID? I think?
    /// </summary>
    public string? Certification {get;set;}
    public string? CertificationName {get;set;}
    
    public string? Level {get;set;}
    
    public string? Category {get;set;}
    public DateOnly? CertDate {get;set;}

    public int CompareTo(CertDashEntryDTO? other)
    {
        if (null == other)
            return 1;
        int diff = Id - other.Id;
        if (0 == diff)
            return string.Compare(Certification, other.Certification);
        return diff;
    }
}