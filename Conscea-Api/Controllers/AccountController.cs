using System.ComponentModel.DataAnnotations;
using Conscea_Api.Models;
using Conscea_Api.Models.DTOs;
using Conscea_Api.Services;
using Conscea_Api.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace Conscea_Api.Controllers;

[ApiController]
[Route("[controller]")]
public class AccountController : ControllerBase {
    private readonly IAccountService _accountService;
    public AccountController(IAccountService accountService) {
        _accountService = accountService;
    }

    [HttpGet("Usernames/{id}")]
    public async Task<IActionResult> GetUsername(int id) {
        string? username = await _accountService.GetUsername(id);
        return username is null ? NotFound() : Ok(username);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetInfo(int id) {
        try {
            return Ok(await _accountService.GetById(id));
        } catch (KeyNotFoundException e) {
            return NotFound(e.Message);
        } 
    }

    [HttpPost("Change/{id}")]
    public async Task<IActionResult> ChangeDemoUserStats(int id,[Required] [FromBody]AccountChangeDTO changes) {
        {
            var outcome = await _accountService.Login("user-admin", changes.AdminPassword);
            if (0>outcome.Item1) {
                return BadRequest("Failed to validate admin credentials.");
            }
            await _accountService.Logout(outcome.Item2);
        }
        await _accountService.UpdateUser(id, changes.Email, changes.NewPass);
        return Ok();
    }

    [HttpPost("ChangePass")]
    public async Task<IActionResult> ChangePassword([Required] [FromBody] NewPassDTO body) {
        var outcome = await _accountService.Login(body.Username, body.OldPassword);
        
        if (0 > outcome.Item1) {
            return outcome.Item1 switch {
                AccountActionResult.USERNAME_DNE => NotFound("User with given username does not exist."),
                AccountActionResult.INVALID_DIGEST => BadRequest("Malformed SHA256 digest in request body."),
                AccountActionResult.WRONG_PASSWORD => BadRequest("Wrong password."),
                _ => BadRequest("Undefined state."),
            };
        }
        await _accountService.Logout(outcome.Item2);

        var outcome2 = await _accountService.ChangePassword(body.Username, body.NewPassword);
        if (0 > outcome2) {
            return outcome2 switch {
                AccountActionResult.USERNAME_DNE => NotFound("User with given username does not exist."),
                AccountActionResult.INVALID_DIGEST => BadRequest("Malformed SHA256 digest in request body."),
                AccountActionResult.WRONG_PASSWORD => BadRequest("Wrong password."),
                _ => BadRequest("Undefined state."),
            };
        }

        return Ok("Password changed successfully.");



    }

    [HttpPost("Login")]
    public async Task<IActionResult> Login([Required] string username, [Required] [FromBody] string hexHash) {
        Tuple<AccountActionResult, int> outcome = await _accountService.Login(username, hexHash);

        if (0 > outcome.Item1) {
            return outcome.Item1 switch {
                AccountActionResult.USERNAME_DNE => NotFound("User with given username does not exist."),
                AccountActionResult.INVALID_DIGEST => BadRequest("Malformed SHA256 digest in request body."),
                AccountActionResult.WRONG_PASSWORD => BadRequest("Wrong password."),
                _ => BadRequest("Undefined state."),
            };
        }
        return Ok(outcome.Item2);
    }

    /*[HttpPost("Create")]
    public async Task<IActionResult> Create([Required, FromBody] AccountCreationDTO bodyData) {
        AccountActionResult outcome = await _accountService.Create(bodyData.Username, bodyData.Hash, bodyData.Email, bodyData.Title, bodyData.Phone, bodyData.Grade, bodyData.FirstName, bodyData.LastName, bodyData.Role, bodyData.Id);
        if (0 > outcome) {
            return outcome switch  {
                AccountActionResult.INVALID_USERNAME_LEN => 
                    BadRequest("Invalid username. Username " + 
                        (bodyData.Username.Length==0 ? "too short." : "too long.")),
                AccountActionResult.INVALID_USERNAME => 
                    BadRequest("Invalid username. Username can only contain "
                        + "letters, numbers, and underscores."),
                AccountActionResult.USERNAME_ALREADY_EXISTS =>
                    BadRequest("Username already taken."),
                AccountActionResult.EMAIL_ALREADY_TAKEN =>
                    BadRequest("Email already taken."),
                AccountActionResult.NUMBER_ALREADY_TAKEN =>
                    BadRequest("Phone number already taken."),
                AccountActionResult.INVALID_DIGEST =>
                    BadRequest("Malformed SHA256 digest in request body."),
                _ => BadRequest("Undefined state."),

            };
        }

        return Ok();
    }*/


    [HttpPost("Logout")]
    public async Task<IActionResult> Logout([Required] int accountId) {
        bool outcome = await _accountService.Logout(accountId);
        return outcome ? Ok("Successfully logged out user.") : NotFound("No online users found with matching account ID.");
    }

    [HttpGet("GetAllAccounts")]
    public async Task<IActionResult> GetAllUsers() {
        var accounts = await _accountService.GetAllAsync();
        return accounts is null ? NotFound("Didnt work") : Ok(accounts);
    }
    



}