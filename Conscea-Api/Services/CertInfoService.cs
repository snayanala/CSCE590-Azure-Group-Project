// using System.Reflection.Metadata.Ecma335;
// using System.Runtime.CompilerServices;
// using Conscea_Api.Models.DTOs;
// using Microsoft.AspNetCore.Mvc;

using Conscea_Api.Data;
using Conscea_Api.Models;
using Conscea_Api.Services.Interfaces;
using Conscea_Api.Services.Exceptions;
using Microsoft.EntityFrameworkCore;

namespace Conscea_Api.Services;


public class CertInfoService : ICertInfoService
{

    private readonly ConsceaContext _ctx;

    public CertInfoService(ConsceaContext ctx) { _ctx = ctx; }

    public async Task AddCertification(string certId, string name, string level, string category, bool expire)
    {
        
        CertInfo? cert = await _ctx.CertInfos.FindAsync(certId);

        if (cert != null)
            throw new DuplicateKeyException<CertInfo>(cert, 
                (c) => $"[Certificate] Name: {c.Name}\tId: {c.Id}\tCategory: {c.Category}");

            
        // What is this doing here twice? 
        // var my_item = _ctx.CertInfos.Find(certId);

        CertInfo certificate = new CertInfo {
            Id = certId,
            Name = name,
            Level = level,
            Category = category,
            Expire = expire,
        };
        await _ctx.CertInfos.AddAsync(certificate);
        await _ctx.SaveChangesAsync();

        return;
    }

    public async Task<CertInfo> GetCertification(string certId) 
    {
        CertInfo? cert = await _ctx.CertInfos.FindAsync(certId);
        if (cert is null) 
        {
            throw new KeyNotFoundException($"{certId} not found.");
        }
        return cert;

    }

    
    public async Task DeleteCertification(string certId)
    {
        // Throws automatically. No need to alleop the thrown exception from above.
        CertInfo? cert = await GetCertification(certId);
        _ctx.CertInfos.Remove(cert);
        await _ctx.SaveChangesAsync();

    }


    public async Task<IEnumerable<CertInfo>> GetAllAsync()
    {
        return await _ctx.CertInfos.ToArrayAsync();
    }

}

