// using Conscea_Api.Data;
using Conscea_Api.Models;
using Conscea_Api.Models.DTOs;

namespace Conscea_Api.Services.Interfaces;

public interface ICertArchiveService {
    public Task<IEnumerable<CertArchive>?> GetAllByUser(int userId); // see all certificates owned by a user in db
    public Task<IEnumerable<CertInfo>?> GetAllUserCerts(int userId); // see all certificate instances owned by a user
    public Task<IEnumerable<CertDashEntryDTO>> GetAllUsersCerts();
    public Task AddCertification(int userId, string certId, DateTime certDate); // Add certification
    public Task AddCertification(int userId, string certId, DateTime certDate, DateTime expDate); // Add certification with specified exp. date
    public Task DeleteCertification(int userId, string certId); // Delete certification
    public Task DeleteCertification(Guid archiveId);
    public Task UpdateDates(Guid Id, DateTime certDate, DateTime? expDate); // update dates
    public Task<IEnumerable<CertArchiveEntryDTO>> GetAllByUserFixed(int userId);
    // public Task UpdateDates(int userId, string certId, DateTime certDate); // update dates
}