using Microsoft.AspNetCore.Mvc;
using Azure.Messaging.ServiceBus;
using Newtonsoft.Json;
using Microsoft.Extensions.Logging;
using System.ComponentModel.DataAnnotations;
using System.Threading.Tasks;

namespace Conscea_Api.Controllers
{
    public class EmailMessage
    {
        [Required(ErrorMessage = "Body is required")]
        public string Body { get; set; }
        [Required(ErrorMessage = "Email is required")]

        public string Emailid { get; set; }

        [Required(ErrorMessage = "Subject is required")]
        public string Subject { get; set; }

        
        
    }

    [ApiController]
    [Route("[controller]")]
    public class EmailController : ControllerBase
    {
        private readonly ServiceBusClient _client;
        private readonly ILogger<EmailController> _logger;

        public EmailController(ServiceBusClient client, ILogger<EmailController> logger)
        {
            _client = client;
            _logger = logger;
        }

        // POST: /email
        [HttpPost]
        public async Task<ActionResult<EmailMessage>> SendEmail(EmailMessage email)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            try
            {
                var sender = _client.CreateSender("emailnotifications");
                var message = JsonConvert.SerializeObject(email);
                var serviceBusMessage = new ServiceBusMessage(message);
                await sender.SendMessageAsync(serviceBusMessage);
                await sender.CloseAsync();
                return Ok(email);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error sending email");
                return StatusCode(500, "Error sending email");
            }
        }
    }
}
