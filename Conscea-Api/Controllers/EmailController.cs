using Microsoft.AspNetCore.Mvc;
using Azure.Messaging.ServiceBus;
using Newtonsoft.Json;
using Microsoft.Extensions.Logging;
using System.Threading.Tasks;

namespace Conscea_Api.Controllers
{
    public class EmailMessage {
        public required string Email { get; set; }
        public required string Subject { get; set; }
        public required string Body { get; set; }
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
            var sender = _client.CreateSender("emails");
            var message = JsonConvert.SerializeObject(email);
            var serviceBusMessage = new ServiceBusMessage(message);
            await sender.SendMessageAsync(serviceBusMessage);
            return email;
        }
    }
}