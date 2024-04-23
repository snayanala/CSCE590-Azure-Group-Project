using System.ComponentModel.DataAnnotations;

namespace Conscea_Api.Models.DTOs;
public class EmailMessageDTO
{
    [Required(ErrorMessage = "Body is required")]
    public string Body { get; set; }
    [Required(ErrorMessage = "Email is required")]

    public string Emailid { get; set; }

    [Required(ErrorMessage = "Subject is required")]
    public string Subject { get; set; }

    
    
}