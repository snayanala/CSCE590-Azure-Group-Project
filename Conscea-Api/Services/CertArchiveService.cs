// using System.Reflection.Metadata.Ecma335;
// using System.Runtime.CompilerServices;
// using Conscea_Api.Models.DTOs;
// using Microsoft.AspNetCore.Mvc;

using Conscea_Api.Data;
using Conscea_Api.Models;
using Conscea_Api.Models.DTOs;
using Conscea_Api.Services.Exceptions;
using Conscea_Api.Services.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace Conscea_Api.Services;

public class CertArchiveService : ICertArchiveService
{

    private readonly ConsceaContext _ctx;

    public CertArchiveService(ConsceaContext ctx) { _ctx = ctx; }

    public async Task AddCertification(int userId, string certId, DateTime certDate)
    {
        CertInfo? my_cert = await _ctx.CertInfos.Where(s=>s.Id==certId).Select(s=>s).FirstOrDefaultAsync();
        if (my_cert is null)
            throw new KeyNotFoundException($"Certificate archive entry with certificate ID, \"{certId}\" not found in database.");
        var my_item = _ctx.CertInfos.Find(certId);
        CertArchive cert = new CertArchive {
            Id = Guid.NewGuid(),
            CertId = certId,
            AccountId = userId,
            CertifiedDate = certDate,
            ExpiryDate = certDate.AddDays(360)
        };
        _ctx.SaveChanges();

        return;
    }

    public async Task AddCertification(int userId, string certId, DateTime certDate, DateTime expDate)
    {
        CertInfo? my_cert = await _ctx.CertInfos.Where(s=>s.Id==certId).Select(s=>s).FirstOrDefaultAsync();
        if (my_cert is null)
            throw new KeyNotFoundException($"Certificate archive entry with certificate ID, \"{certId}\" not found in database.");

        var my_item = await _ctx.CertInfos.FindAsync(certId);
        CertArchive cert = new CertArchive {
            Id = Guid.NewGuid(),
            CertId = certId,
            AccountId = userId,
            CertifiedDate = certDate,
            ExpiryDate = expDate,
        };
        await _ctx.SaveChangesAsync();

        return;

        
    }

    public async Task DeleteCertification(int userId, string certId)
    {
        // Find the specific certification entry for the given user and certification IDs
        var certification = await _ctx.CertArchives.Where(c => c.CertId == certId && c.AccountId == userId).FirstOrDefaultAsync();

        // Check if the certification was actually found
        if (certification == null){
            throw new KeyNotFoundException($"Certificate archive entry with User ID, \"{userId}\" not found in database.");
        }

        // Remove the certification from the database
        _ctx.CertArchives.Remove(certification);
        await _ctx.SaveChangesAsync();
    }


    private class DEntAccumulate {
        public DEntAccumulate(CertDashEntryDTO[] init, int nextEmptyIndex) {
            Entries = init;
            Next = nextEmptyIndex;
        }
        public CertDashEntryDTO[] Entries {get;set;}
        public int Next {get;set;}
    }
    public async Task<IEnumerable<CertArchive>?> GetAllByUser(int userId)
    {
        var items = await _ctx.CertArchives.Where(cert => cert.AccountId == userId).Select(i => i).ToListAsync();

        return items;
    }

    public async Task<IEnumerable<CertInfo>?> GetAllUserCerts(int userId)
    {
        // Get all CertArchive entries for the given userId
        var certIds = _ctx.CertArchives
                                .Where(cert => cert.AccountId == userId)
                                .Select(cert => cert.CertId)
                                .ToHashSet();  // changed this to output a HashSet so that
                                               // certIds.Contains(...) is big O(1)

        // Use the collected certIds to find all matching CertInfo entries
        var certInfos = await _ctx.CertInfos
                                .Where(info => certIds.Contains(info.Id))
                                .ToListAsync();

        return certInfos;
    }

    
    public async Task<IEnumerable<CertDashEntryDTO>> GetAllUsersCerts() {
        CertArchive[] archive = await _ctx.CertArchives.ToArrayAsync();

        // Get ID to entity dicts for both Account and CertInfo for quick access to their respective info
        // when pulling up user certs for listing and returning
        Dictionary<string, CertInfo> certs = await _ctx.CertInfos.ToDictionaryAsync(ci=>ci.Id);
        Dictionary<int, Account> accs = await _ctx.Accounts.ToDictionaryAsync(acc=>acc.Id);


        IEnumerable<CertDashEntryDTO> ret = 
             archive.Aggregate(new DEntAccumulate(new CertDashEntryDTO[archive.Length], 0), 
                (accum, next) => {
                    Account? acc = accs.GetValueOrDefault(next.AccountId);
                    if (acc is null)
                        return accum;
                    
                    CertInfo? cert = certs.GetValueOrDefault(next.CertId);
                    if (cert is null)
                    return accum;

                    accum.Entries[accum.Next++] = new CertDashEntryDTO(acc, cert, next.CertifiedDate);
                    return accum;

                }, accumulation=>accumulation.Entries);
        return ret;
    }
 
    // TODO: 
    public async Task UpdateDates(Guid Id, DateTime certDate, DateTime? expDate)
    {
        // Find the specific certification entry for the given user and certification IDs
        // var cert = await _ctx.CertArchives
        //                     .FirstOrDefaultAsync(c => c.CertId == certId && c.AccountId == userId);
        var cert = _ctx.CertArchives.Find(Id);
    
        // Check if the certification was actually found
        if (cert == null)
        {
            throw new KeyNotFoundException($"Certificate archive with Id, \"{Id}\" not found in database.");
        }

        // Update the expiry date based on certDate plus 360 days
        
        cert.CertifiedDate = certDate;
        if (expDate == null)
            cert.ExpiryDate = certDate.AddDays(360); // assume it lasts for a year
        

        // Save changes to the database
        await _ctx.SaveChangesAsync();
    }
}
