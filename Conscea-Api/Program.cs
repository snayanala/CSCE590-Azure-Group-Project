using Conscea_Api.Data;
using Conscea_Api.Services;
using Conscea_Api.Services.Interfaces;
using Microsoft.AspNetCore.Cors.Infrastructure;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Azure;

namespace Conscea_Api;
    
class Program {
        public static void Main(String[] args) {    
        var builder = WebApplication.CreateBuilder(args);

        var ConsceaAllowSpecificOrigins = "_consceaAllowSpecificOrigins";

        var ConsceaAllowAnyOrigins = "_consceaAllowAnyOrigins";

        builder.Services.AddCors(options =>
        {
            // Set up both production and development env policies now (...*)
            options.AddPolicy(name: ConsceaAllowSpecificOrigins, policy => {
                policy.WithOrigins(
                    builder.Configuration.GetValue<string[]>("AllowedOrigins") 
                            ?? (new string[2] {"http://localhost:3000", "https://purple-ground-0970fd00f.5.azurestaticapps.net"}));
                // Additional policy change, allows any origin to make 
                // state-altering http req's like POST, PUT, etc
                policy.AllowAnyMethod();
                policy.AllowAnyHeader();
            });
            
            options.AddPolicy(name: ConsceaAllowAnyOrigins, policy=> {
                policy.AllowAnyOrigin();
                policy.AllowAnyMethod();
                policy.AllowAnyHeader();
            });
        });

        builder.Services.AddDbContext<ConsceaContext>((
            opts => opts.UseSqlServer(builder.Configuration.GetConnectionString("ConsceaDB"))));
        

        {
            string? cstr = builder.Configuration.GetConnectionString("ServiceBus");
            if (cstr is null)
                throw new Exception("Service Bus Connection String not added yet.");
            builder.Services.AddAzureClients(
                builder => builder.AddServiceBusClient(cstr));
        }

        builder.Services.AddLogging();
        // Add services to the container.
        builder.Services.AddScoped<IAccountService, AccountService>();
        builder.Services.AddScoped<ICertInfoService, CertInfoService>();
        builder.Services.AddScoped<ICertArchiveService, CertArchiveService>();

        builder.Services.AddControllers();

        
        // Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
        builder.Services.AddEndpointsApiExplorer();
        builder.Services.AddSwaggerGen();

        
        

        
        var app = builder.Build();
        
        // Configure the HTTP request pipeline.
        
        if (false)//(app.Environment.IsDevelopment())
        {
            // (...*): and then choose correct policy based on what app.Environment.IsDevelopment() returns later
            app.UseCors(ConsceaAllowAnyOrigins);
            app.UseSwagger();
            app.UseSwaggerUI();

        } else {
            app.UseCors(ConsceaAllowSpecificOrigins);
            app.UseSwagger();
            app.UseSwaggerUI();
        }
    
        app.UseHttpsRedirection();
    
        app.UseAuthorization();
    
        app.MapControllers();
    
        app.Run();
    }
}