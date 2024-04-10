# Introduction 
CSCE 590 Final Project - Spring 2024

In partnership with professors @ Capgemini, we built a Programming Certificate organizer.

Our project allows users to upload their certificates, track their status, and keep an eye on soon-to-expire certs.
It also allows system administrators to view all co-worker certificates, and confirm that their professionals are up to date.

# Team Members
- Ali Firooz
- Burt Sumner
- David Eta
- Nishwa Tuniki
- Patrick Burroughs
- Supriya Nayanala

# Getting Started
To get started:
- 1 Terminal:
 - cd into the frontend api folder: "consceafrontend"
 - `npm install`

# Build and Test
To Build the Project:

- 2 terminals
 - Terminal 1:
 - cd into the backend api folder: "Conscea-Api"
 - `dotnet run`

 - Terminal 2:
 - cd into the frontend api folder: "consceafrontend"
`npm start`

TODO: Describe how to run the tests. 


# DB Design

**Notes:**
- All attributes with no examples, have the same name in the excel files and thus will take the same values.
 
- If attribute `CertInfo.Expire` is set to "True", the user should receive a notification when a certificate expires, that asks them to renew it.

> TODO#1: check if this logic is good?
> TODO#2: check if my implementation if this logic is correct?
- If `CertInfo.Expire` == 1, then `CertArchive.ExpireDate` will be set to one year after it was obtained. Otherwise if `CertInfo.Expire` == 0, then the `CertArchive.ExpireDate` will never expire (set to forever).

> TODO#3: I think the user can also assign a desired value to `CertArchive.ExpireDate`? should this take president over the `CertInfo.Expire`?

> TODO#4: Renewing the certificate can mean changing the `CertArchive.ExpireDate` or `CertArchive.CertifiedDate`?



```mermaid
erDiagram
    Account {
        int             Id PK, FK
        string          FirstName
        string          LastName
        string          Email UK
        char(10)        Phone UK
        char(1)         Grade
        string          Role
        string(32)      Username UK
        varbinary(32)   ShaDigest
        bool            IsOnline

    }
    CertInfo {
        string          CertId PK, FK "eg: AZ-900"
        string          Name UK "eg: Azure AI Fundamentals"
        string          Level
        string          Category
        bool            Expire "Certificate valid for 1 year only?"
    }
    CertArchive {
        Account         Id PK, FK
        CertInfo        CertId PK, FK
        date            CertifiedDate PK
        date            ExpireDate
    }
    
    Account  }o--|| CertArchive : Have
    CertInfo }o--|| CertArchive : "Relate To"
```
