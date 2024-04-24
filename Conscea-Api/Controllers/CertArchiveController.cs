using Conscea_Api.Models;
using Conscea_Api.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace Conscea_Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CertArchiveController : ControllerBase
{
    private readonly ICertArchiveService _certArchiveService;

    public CertArchiveController(ICertArchiveService certArchiveService)
    {
        _certArchiveService = certArchiveService;
    }

    // GET: api/CertArchive/{userId}
    [HttpGet("{userId}")]
    public async Task<ActionResult<IEnumerable<CertArchive>>> GetUserCertificates(int userId)
    {
        var certs = await _certArchiveService.GetAllByUserFixed(userId);
        if (certs == null || !certs.Any())
        {
            return NotFound($"No certificates found for user with ID {userId}.");
        }
        return Ok(certs);
    }

    // POST: api/CertArchive/AddCertification
    [HttpPost("AddCertification")]
    public async Task<ActionResult> AddCertification(int UserId, string CertId, DateTime CertifiedDate, DateTime? ExpiryDate)
    {
        try
        {
            if (ExpiryDate.HasValue)
            {
                await _certArchiveService.AddCertification(UserId, CertId, CertifiedDate, ExpiryDate.Value);
            }
            else
            {
                await _certArchiveService.AddCertification(UserId, CertId, CertifiedDate);
            }
            return Ok("Certification added successfully.");
        }
        catch (Exception ex)
        {
            return BadRequest($"Error adding certification: {ex.Message}");
        }
    }

    // PUT: api/CertArchive/UpdateCertification/{id}
    [HttpPut("UpdateCertification/{id}")]
    public async Task<ActionResult> UpdateCertificationDates(Guid id, DateTime CertifiedDate, DateTime? ExpiryDate)
    {
        try
        {
            await _certArchiveService.UpdateDates(id, CertifiedDate, ExpiryDate);
            return Ok("Certification dates updated successfully.");
        }
        catch (KeyNotFoundException ex) 
        {
            return NotFound(ex.Message);
        }
        catch (Exception ex)
        {
            return BadRequest($"Error updating certification: {ex.Message}");
        }
    }

    // DELETE: api/CertArchive/{userId}/{certId}
    [HttpDelete("{userId}/{certId}")]
    public async Task<ActionResult> DeleteCertification(int userId, string certId)
    {
        try
        {
            await _certArchiveService.DeleteCertification(userId, certId);
            return Ok("Certification deleted successfully.");
        }
        catch (Exception ex)
        {
            return BadRequest($"Error deleting certification: {ex.Message}");
        }
    }

    [HttpDelete("{guid}")]
    public async Task<ActionResult> DeleteCertification(Guid guid) {
        try {
            await _certArchiveService.DeleteCertification(guid);
        } catch (KeyNotFoundException e) {
            return NotFound(e.Message);
        }
        return Ok($"Deleted archive entry, \"{guid}\", from database.");
    }
    [HttpGet("All")]
    public async Task<ActionResult> GetAll() {
        return Ok(await _certArchiveService.GetAllUsersCerts());
    }
}
