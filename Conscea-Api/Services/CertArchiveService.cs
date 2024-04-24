// using System.Reflection.Metadata.Ecma335;
// using System.Runtime.CompilerServices;
// using Conscea_Api.Models.DTOs;
// using Microsoft.AspNetCore.Mvc;

using System.Numerics;
using System.Reflection.Metadata;
using System.Security.AccessControl;
using Azure.Messaging.ServiceBus;
using Conscea_Api.Data;
using Conscea_Api.Models;
using Conscea_Api.Models.DTOs;
using Conscea_Api.Services.Exceptions;
using Conscea_Api.Services.Interfaces;
using Microsoft.EntityFrameworkCore;
using Microsoft.Identity.Client;
using Newtonsoft.Json;

namespace Conscea_Api.Services;

public class CertArchiveService : ICertArchiveService
{

    private readonly ConsceaContext _ctx;

    private readonly ILogger<EmailMessageDTO> _logger;
    private readonly ServiceBusClient _client;

    public CertArchiveService(ConsceaContext ctx, ServiceBusClient client, ILogger<EmailMessageDTO> logger) { 
        _ctx = ctx;
        _client = client;
        _logger = logger;

    }

    public async Task AddCertification(int userId, string certId, DateTime certDate)
    {
        CertInfo? my_cert = await _ctx.CertInfos.Where(s=>s.Id==certId).Select(s=>s).FirstOrDefaultAsync();
        if (my_cert is null)
            throw new KeyNotFoundException($"Certificate with ID, \"{certId}\" not found in database.");
        Account? acc = await _ctx.Accounts.FindAsync(userId);
        if (acc is null)
            throw new KeyNotFoundException($"User with ID, \"{userId}\" not found in database.");

        CertArchive cert = new CertArchive {
            Id = Guid.NewGuid(),
            CertId = certId,
            AccountId = userId,
            CertifiedDate = certDate,
            ExpiryDate = certDate.AddDays(360)
        };
        try
        {
            
            EmailMessageDTO email = new() {
                Emailid = acc.Username,
                Subject = "[Conscea-Reazured] New Certificate Earned",
                Body = $"Congratulations! Your certification for {my_cert.Name} has been officially added to the database!"

            };
            
            var sender = _client.CreateSender("emailnotifications");
            var message = JsonConvert.SerializeObject(email);
            var serviceBusMessage = new ServiceBusMessage(message);
            await sender.SendMessageAsync(serviceBusMessage);
            await sender.CloseAsync();
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error sending email");
        }

        _ctx.CertArchives.Add(cert);
        _ctx.SaveChanges();

        return;
    }

    public async Task AddCertification(int userId, string certId, DateTime certDate, DateTime expDate)
    {
        CertInfo? my_cert = await _ctx.CertInfos.Where(s=>s.Id==certId).Select(s=>s).FirstOrDefaultAsync();
        if (my_cert is null)
            throw new KeyNotFoundException($"Certificate archive entry with certificate ID, \"{certId}\" not found in database.");

        Account? acc = await _ctx.Accounts.FindAsync(userId);
        if (acc is null)
            throw new KeyNotFoundException($"User with ID, \"{userId}\" not found in database.");
        
        CertArchive cert = new CertArchive {
            Id = Guid.NewGuid(),
            CertId = certId,
            AccountId = userId,
            CertifiedDate = certDate,
            ExpiryDate = expDate,
        };

        try
        {
            
            EmailMessageDTO email = new() {
                Emailid = acc.Email,
                Subject = "Conscea-Reazured New Certificate Acknowledged",
                Body = $"Congratulations! Your certification for {my_cert.Id} has been officially added to the database!"
            };
            
            var sender = _client.CreateSender("emailnotifications");
            var message = JsonConvert.SerializeObject(email);
            var serviceBusMessage = new ServiceBusMessage(message);
            await sender.SendMessageAsync(serviceBusMessage);
            await sender.CloseAsync();
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error sending email");
        }

        _ctx.CertArchives.Add(cert);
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

    public async Task<IEnumerable<CertArchiveEntryDTO>> GetAllByUserFixed(int userId) {
        return await _ctx.CertArchives.Where(c=>c.AccountId == userId).Select((c)=>new CertArchiveEntryDTO() {
            Id = c.Id,
            AccountId = c.AccountId,
            CertId = c.CertId,
            CertifiedDate = DateOnly.FromDateTime(c.CertifiedDate),
            ExpiryDate = c.ExpiryDate==null?null:DateOnly.FromDateTime(c.ExpiryDate??DateTime.Now),
        }).ToListAsync();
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

    private class AccCert : IComparable<AccCert> {
        public AccCert(int accId, string certId, DateOnly? certDate) {
            AccId = accId;
            CertId = certId;
            CertDate = certDate;
        }

        public override int GetHashCode()
        {
            return $"{AccId}{CertId}".GetHashCode();
        }

        public override bool Equals(object? obj)
        {
            if (obj is null)
                return false;
            AccCert other = (AccCert)obj;
            return other.AccId == AccId && other.CertId == CertId;
            
        }

        public int CompareTo(AccCert? other)
        {
            if (other is null)
                return 1;
                
            if (null == other)
                return 1;
            int diff = AccId - other.AccId;
            if (0 == diff) {
                diff = string.Compare(CertId, other.CertId);
                if (0 == diff) {
                    if (CertDate is null && other.CertDate is not null)
                        return -1;
                    else if (CertDate is not null && other.CertDate is null)
                        return 1;
                    else
                        return CertDate == other.CertDate ? 0 : CertDate > other.CertDate ? 1 : -1;
                }
                return diff;
            }
            return diff;
            
        }

        public int AccId { get; set; }
        public string CertId {get;set;}
        public DateOnly? CertDate { get; set;}
    }
    
    public async Task<IEnumerable<CertDashEntryDTO>> GetAllUsersCerts() {
        CertArchive[] archive = await _ctx.CertArchives.ToArrayAsync();

        // Get ID to entity dicts for both Account and CertInfo for quick access to their respective info
        // when pulling up user certs for listing and returning
        Dictionary<string, CertInfo> certs = await _ctx.CertInfos.ToDictionaryAsync(ci=>ci.Id);
        Dictionary<int, Account> accs = await _ctx.Accounts.ToDictionaryAsync(acc=>acc.Id);
        SortedList<AccCert, CertDashEntryDTO> ret = new SortedList<AccCert, CertDashEntryDTO>();
        foreach (int accId in accs.Keys) {
            foreach(string certId in certs.Keys) {
            Account? acc = accs.GetValueOrDefault(accId);
            if (acc is null)
                continue;

            CertInfo? cert = certs.GetValueOrDefault(certId);
            if (cert is null)
                continue;

            ret.Add(new AccCert(accId, certId, null), new CertDashEntryDTO(acc, cert));
            }
        }
        
 
        return archive.Aggregate(ret, 
            (accum, next) => {
                Account? acc = accs.GetValueOrDefault(next.AccountId);
                if (acc is null)
                    return accum;
                
                CertInfo? cert = certs.GetValueOrDefault(next.CertId);
                if (cert is null)
                    return accum;
                AccCert key = new AccCert(next.AccountId, next.CertId, null);
                ret.Remove(key);
                CertDashEntryDTO val = new CertDashEntryDTO(acc, cert, next.CertifiedDate);
                key.CertDate = val.CertDate;
                accum.Add(key, val);
                return accum;
            }
        ).Values;
        
    }
 
    // TODO: 
    public async Task UpdateDates(Guid Id, DateTime certDate, DateTime? expDate)
    {
        // Find the specific certification entry for the given user and certification IDs
        // var cert = await _ctx.CertArchives
        //                     .FirstOrDefaultAsync(c => c.CertId == certId && c.AccountId == userId);
        var cert = await _ctx.CertArchives.FindAsync(Id);

    
        // Check if the certification was actually found
        if (cert == null)
        {
            throw new KeyNotFoundException($"Certificate archive with Id, \"{Id}\" not found in database.");
        }

        // Update the expiry date based on certDate plus 360 days

        Account? acc = await _ctx.Accounts.FindAsync(cert.AccountId);

        if (acc is null) {
            throw new KeyNotFoundException($"Cert archive entry {Id} references a user Id, {cert.AccountId}, not found in DB");
        }

        if (expDate < certDate) {
            throw new Exception("Expiration date has to be later than certification date.");
        }
            
        cert.CertifiedDate = certDate;
        // regardless of whether expDate is null or not, update the date, since some certs dont expire.
        cert.ExpiryDate = expDate;


        // Save changes to the database
        await _ctx.SaveChangesAsync();


        try
        {
            
            EmailMessageDTO email = new() {
                Emailid = acc.Email,
                Subject = "Conscea-Reazured: Certification Modified",
                Body = $"Alert! Your certification for the {cert.CertId} has been modified! Check your Conscea-Reazured account for updated certification dates!"
            };
            
            var sender = _client.CreateSender("emailnotifications");
            var message = JsonConvert.SerializeObject(email);
            var serviceBusMessage = new ServiceBusMessage(message);
            await sender.SendMessageAsync(serviceBusMessage);
            await sender.CloseAsync();
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error sending email");
        }

        
        

    }

    public async Task DeleteCertification(Guid archiveId) {
        CertArchive? ca = await _ctx.CertArchives.FindAsync(archiveId);
        if (ca is null)
            throw new KeyNotFoundException($"Archive entry with key {archiveId} not found in database.");
        _ctx.CertArchives.Remove(ca);
        await _ctx.SaveChangesAsync();
    }
}
