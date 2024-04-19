using System.IO;
using System.Threading.Tasks;
using Microsoft.Azure.Functions.Worker;
using Microsoft.Extensions.Logging;
using CsvHelper;
using System.Globalization;
using Conscea_Api.Data;
using Conscea_Api.Models;


namespace FunctionApp
{
    public class ProcessCsvFunction
    {
        private readonly ILogger<ProcessCsvFunction> _logger;
        private readonly ConsceaContext _context;

        public ProcessCsvFunction(ILogger<ProcessCsvFunction> logger, ConsceaContext context)
        {
            _logger = logger;
            _context = context;
        }

        [Function(nameof(ProcessCsvFunction))]
        public async Task Run([BlobTrigger("upload-employee/{name}.csv", Connection = "AzureWebJobsStorage")] Stream stream, string name)
        {
            _logger.LogInformation($"C# Blob trigger function Processed blob\n Name: {name}\n Blob content:");
            using var reader = new StreamReader(stream);
            using var csv = new CsvReader(reader, CultureInfo.InvariantCulture);

            // parse the .csv file into dynamic records
            var records = csv.GetRecords<dynamic>();

            foreach (var record in records)
            {
                _logger.LogInformation(record.ToString());
                var account = new Account
                {
                    Id = record.id,
                    FirstName = record.first_name,
                    LastName = record.last_name,
                    Email = record.email,
                    Mobile = record.phone,
                    Grade = record.grade,
                    Role = record.role,
                    Username = record.username,
                    ShaDigest = System.Text.Encoding.UTF8.GetBytes("password"),
                    IsOnline = false,
                    Title = ""
                };
                _context.Accounts.Add(account);
            }
            await _context.SaveChangesAsync();
            _logger.LogInformation($"Processed {records.Count} records from blob {name}");
        }
    }
}
