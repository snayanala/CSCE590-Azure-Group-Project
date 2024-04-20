using Conscea_Api.Data;
using Microsoft.Azure.Functions.Extensions.DependencyInjection;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;

[assembly: FunctionsStartup(typeof(FunctionApp.Startup))]

namespace FunctionApp
{
    public class Startup : FunctionsStartup
    {
        public override void Configure(IFunctionsHostBuilder builder)
        {
            string connectionString = System.Environment.GetEnvironmentVariable("ConsceaDB");
            builder.Services.AddDbContext<ConsceaContext>(options =>
                options.UseSqlServer(connectionString));
        }
    }
}