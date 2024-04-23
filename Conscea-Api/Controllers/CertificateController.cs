using Conscea_Api.Models;
using Conscea_Api.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Formats.Asn1;
using System.Threading.Tasks;

namespace Conscea_Api.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class CertInfoController : ControllerBase
    {
        private readonly ICertInfoService _certInfoService;

        public CertInfoController(ICertInfoService certInfoService)
        {
            _certInfoService = certInfoService;
        }

        // GET: /certinfo
        [HttpGet]
        public async Task<ActionResult<IEnumerable<CertInfo>>> GetAllAsync()
        {
            return Ok(await _certInfoService.GetAllAsync());
        }

        // POST: /certinfo
        [HttpPost]
        public async Task<ActionResult> AddCertification(string certId, string name, string level, string category, bool expire)
        {
            await _certInfoService.AddCertification(certId, name, level, category, expire);
            return Ok();
        }

        // DELETE: /certinfo/{id}
        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteCertification(string id)
        {
            await _certInfoService.DeleteCertification(id);
            return Ok();
        }


        // PUT: /certinfo/{id}
        // [HttpPut("{id}")]
        // public async Task<ActionResult> EditCertification(string certId) 
        // {
            // await _c
// 
        // }
    }
}