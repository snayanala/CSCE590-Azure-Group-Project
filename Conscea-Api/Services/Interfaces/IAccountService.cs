using Conscea_Api.Data;
using Conscea_Api.Models;
using Conscea_Api.Models.DTOs;

namespace Conscea_Api.Services.Interfaces;

public interface IAccountService {


    public Task<string?> GetUsername(int accId);
    public Task<AccountActionResult> Create(
        string username, 
        string digestHexString, 
        string email, 
        string title, 
        string phone, 
        string grade, 
        string firstName, 
        string lastName, 
        string role,
        int id); // creates user
    // public Task<AccountActionResult> Create(string username, string digestHexString); // creates user
    public Task<Tuple<AccountActionResult, int>> Login(string username, string digestHexString);
    public Task<bool> Logout(int accId);
    public Task<IEnumerable<AccountEntryDTO>?> GetAllAsync(); // see all users in db
    public Task<bool> DeleteUser(int id); // Delete user
    public Task<AccountEntryDTO> GetById(int id);
    public Task<AccountActionResult> ChangePassword(string username, string newPassHex);
    // For internal use only
    public Task UpdateUser(int id, string newEmail, string newPass);
}

public enum AccountActionResult {
    INVALID_USERNAME_LEN=-6,
    INVALID_USERNAME,
    INVALID_DIGEST,
    USERNAME_DNE,
    USERNAME_ALREADY_EXISTS,
    WRONG_PASSWORD,
    OKAY,
    EMAIL_ALREADY_TAKEN,
    NUMBER_ALREADY_TAKEN
}