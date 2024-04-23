


using System.Collections;
using System.Collections.Immutable;
using System.Drawing;
using Conscea_Api.Data;
using Conscea_Api.Models;
using Conscea_Api.Models.DTOs;
using Conscea_Api.Services.Interfaces;
using Microsoft.EntityFrameworkCore;
using Microsoft.Net.Http.Headers;

namespace Conscea_Api.Services;

public class AccountService : IAccountService
{

    private readonly ConsceaContext _ctx;

    public AccountService(ConsceaContext ctx) { _ctx = ctx; }
    public async Task<AccountActionResult> Create(string username, string digestHexString, string email, string title, string phone, string grade, string firstName, string lastName, string role, int id)
    {
        // username validation
        if (username.Length==0 || username.Length > 32)
            return AccountActionResult.INVALID_USERNAME_LEN;
        
        char[] unameChars = username.ToCharArray();

        for (int i = 0; i < username.Length; ++i) {
            if ('_'!=unameChars[i] && !Char.IsLetterOrDigit(unameChars[i]))
                return AccountActionResult.INVALID_USERNAME;
        }

        // not redundant. This is for error message in controller
        if (await _ctx.Accounts.Where(s=>s.Username==username).Select(s=>s).AnyAsync())
            return AccountActionResult.USERNAME_ALREADY_EXISTS;
        
        if (await _ctx.Accounts.Where(s=>s.Email==email).Select(s=>s).AnyAsync())
            return AccountActionResult.EMAIL_ALREADY_TAKEN;

        if (await _ctx.Accounts.Where(s=>s.Mobile==phone).Select(s=>s).AnyAsync())
            return AccountActionResult.NUMBER_ALREADY_TAKEN;
            
        byte[]? messageDigest = SHA256DigestBytesFromHex(digestHexString);

        if (messageDigest is null)
            return AccountActionResult.INVALID_DIGEST;

    
        Account acc = new Account {
            Id = id,
            Username = username,
            ShaDigest = messageDigest,
            IsOnline = false,
            Email = email,
            Title = title,
            Mobile = phone,
            Grade = grade,
            FirstName = firstName,
            LastName = lastName,
            Role = role,
        };

        await _ctx.Accounts.AddAsync(acc);
        await _ctx.SaveChangesAsync();
        
        return AccountActionResult.OKAY;
    }

    public async Task<string?> GetUsername(int accId)
    {
        Account? acc = await _ctx.Accounts.FindAsync(accId);
        if (acc is null)
            return null;
        return acc.Username;
        
    }

    public async Task<AccountActionResult> ChangePassword(string username, string newPassHex) {
        Account? acc = await _ctx.Accounts.Where(s=>s.Username == username).Select(s=>s).FirstOrDefaultAsync();
        if (acc is null)
            return AccountActionResult.USERNAME_DNE;
        
        byte[]? messageDigest = SHA256DigestBytesFromHex(newPassHex);
        if (messageDigest is null)
            return AccountActionResult.INVALID_DIGEST;
        
        acc.ShaDigest = messageDigest;
        await _ctx.SaveChangesAsync();
        return AccountActionResult.OKAY;
    }

    public async Task<AccountEntryDTO> GetById(int id) {
        Account? acc = await _ctx.Accounts.FindAsync(id);
        if (acc is null) {
            throw new KeyNotFoundException($"User with {id} not found.");
        }
        AccountEntryDTO ret = new AccountEntryDTO();
        ret.DeriveFromAccount(acc);
        return ret;

    }

    // public async Task<IEnumerable<Account>?> GetAll() {
    //     IEnumerable<AccountEntryDTO> ret = await Task.Run(() => _ctx.Accounts.Select( user =>
    //         new AccountEntryDTO {Id = user.Id, username = user.Username}));
    //     return ret;
    // }
    private struct AccEntDTOAccumulate {
        public AccountEntryDTO[] AccEnt {get;set;}
        public int NextIdx {get;set;}
    }

    public async Task<IEnumerable<AccountEntryDTO>?> GetAllAsync()
    {
        //return await _ctx.Accounts.ToArrayAsync();
        Account[] accountDBSetSnapshot = await _ctx.Accounts.ToArrayAsync<Account>();
        return accountDBSetSnapshot.Aggregate(
            new AccEntDTOAccumulate() {
                AccEnt  = new AccountEntryDTO[accountDBSetSnapshot.Length],
                NextIdx = 0
            }, 
            (accumulate, next) => {
                AccountEntryDTO refr = accumulate.AccEnt[accumulate.NextIdx++] = new AccountEntryDTO();
                refr.DeriveFromAccount(next);
                return accumulate;
            },
             accumulate => accumulate.AccEnt);


    }


    public async Task<bool> DeleteUser(int id)
    {
        Account? user = await _ctx.Accounts.FindAsync(id);
        if (user is null)
            return false;
        
        _ctx.Accounts.Remove(user);
        await _ctx.SaveChangesAsync();
        
        return true;

    }

    public async Task UpdateUser(int id, string newEmail, string newPass) {
        Account? user = await _ctx.Accounts.FindAsync(id);
        if (user is null) 
            throw new KeyNotFoundException($"User ID {id} DNE.");
        byte[]? digest = SHA256DigestBytesFromHex(newPass);
        if (digest is null) {
            throw new Exception("Failed to parse sha");
        }
        user.Email = newEmail;
        user.ShaDigest = digest;

        await _ctx.SaveChangesAsync();



    }





    public async Task<Tuple<AccountActionResult, int>> Login(string username, string digestHexString)
    {
        Account? acc = await _ctx.Accounts.Where(s=>s.Username==username).Select(s=>s).FirstOrDefaultAsync();
        if (acc is null)
            return new Tuple<AccountActionResult, int>(AccountActionResult.USERNAME_DNE, -1);

        byte[]? digestBytes = SHA256DigestBytesFromHex(digestHexString);
        if (digestBytes is null)
            return new Tuple<AccountActionResult, int>(AccountActionResult.INVALID_DIGEST, -1);

        if (!PassMatch(acc.ShaDigest, digestBytes))
            return new Tuple<AccountActionResult, int>(AccountActionResult.WRONG_PASSWORD, -1);

        acc.IsOnline = true;
        await _ctx.SaveChangesAsync();
        return new Tuple<AccountActionResult, int>(AccountActionResult.OKAY, acc.Id);
    }

    public async Task<bool> Logout(int accId)
    {
        Account? acc = await _ctx.Accounts.FindAsync(accId);
        if (acc is null)
            return false;

        if (!acc.IsOnline)
            return false;

        acc.IsOnline = false;
        await _ctx.SaveChangesAsync();

        return true;
    }

    //PRIVATE SERVICES

    private static bool PassMatch(byte[] a, byte[] b) {
        if ((b.Length != 32) || (a.Length != b.Length))
            return false;
        for (int i = 0; i < 4; ++i)
        {
            // BitConverter.ToUInt<bitlength> (allegedly according to Bing) allows for raw reinterpretation of bits
            // that comprise a memory block as a different-sized int type, like how you can do in C/C++
            // (ex:
            // uint8_t foo[256];
            // uint64_t bar = *(&foo[16]);
            // -------- equivalent in C#:
            // byte foo[256];
            // UInt64 bar = BitConverter.ToUint64(foo, 16));
            // )
            // This sort of raw reinterpretation of a block of memory turns this 32-member byte array equality check
            // into a 4-member ulong array (4 ulongs = 32 bytes / 8 bytes per ulong) equality check without any
            // of the significant overhead we'd otherwise risk incurring if we were to use more-abstracted/higher-level
            // methods of conversion/typecasting.
            if (BitConverter.ToUInt64(a, i << 3) == BitConverter.ToUInt64(b, i << 3))
                continue;
            return false;
        }
        return true;
    }

    private static sbyte ParseCapitalHexDigit(char x) {
        if (x > '9' ) {
            if (x < 'A' || x > 'F')
                return -1;
            x += (char)10;
            x -= 'A';
        } else if (x < '0') {
            return -1;
        } else {
            x -= '0';
        }

        return (sbyte)x;

    }

    private static byte[]? SHA256DigestBytesFromHex(string passWdMsgDigest) {
        if (passWdMsgDigest.Length != 64)
            return null;
        sbyte tmp1, tmp2;  // Declared outside of loop body to save from overhead
                            // of having vars constantly being realloc'd each loop.
        byte[] ret = new byte[32];
        for (int i=0; i < 32; ++i)
        {
            // Hoping that using all of these bitwise operations in lieu of
            // regular arithmetic operators will offer at least some level
            // of noticeable improvement.

            // Using i << 1 and i << 1 | 1 in order to get every char in the array as paiif (!ParseCapitalHexDigit(tmp1) || !ParseCapitalHexDigit(tmp2))rs of chars.
            tmp1 = ParseCapitalHexDigit(char.ToUpper(passWdMsgDigest[i << 1]));  // Index: i << 1 = 2*i
            tmp2 = ParseCapitalHexDigit(char.ToUpper(passWdMsgDigest[(i << 1) | 1]));  // (i << 1) | 1 = 2*i + 1


            if ((0x0F&tmp1)!=tmp1 || (0x0F&tmp2)!=tmp2)
                return null;
            
            ret[i] = (byte)((tmp1<<4)&0xF0);
            ret[i] |= (byte)(tmp2&0x0F);

        }
        return ret;
    }

    /*public async Task<bool> Logout(int accId)
    {
        Account? acc = await _ctx.Accounts.FindAsync(accId);
        if (acc is null)
            return false;
        if (!acc.IsOnline)
            return false;
        
        acc.IsOnline = false;
        return true;
    }*/
}
