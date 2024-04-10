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


[![](https://mermaid.ink/img/pako:eNqFk1FPwjAUhf_KTZ80gQT1yb0YIqIEVAL6YvZS18vWWFpz1y1O4L_bMgabwuzL0va7ueee9axYZASygCENJI-JL0MNbvWjyGTawqrc-iXdtr5GAqbjDgzHByS1JHV8QIaSUvvEl3gamfD_iLsllwpea22ihNPZRe-82k8To_EIsQfgnrhoaTEz6s_t2dXlrv41RdJOYqNDzuldak7FjpsnfCBjTO0BeTdGNQxLn7WS2nUqmU35uUWyI70wda9_C9wyld8QMowD6L91r3u9kJ2ueipFV_x3Rgj9EQwzLdyNtlylbeUTzFG1aOIWY0PF6YHvvj6laxkyL18uZOQqnHFKClgYggsokBMYrYqbSkfNkz5Ficyxbkv1Klue4N7NY84dMOGlQNNgpxDFwF9MW8hyKI81FDdjAxvT7a7XjTkCeOA5_vrnR7mQzVD5ti8mZKzDlkguA8KldOtFyGyCLjHMk4LThzdv4zieWTMvdMQCSxl2WPbpxe9yXR2ikNbQY5n6bfg3P97uGEk?type=png)](https://mermaid.live/edit#pako:eNqFk1FPwjAUhf_KTZ80gQT1yb0YIqIEVAL6YvZS18vWWFpz1y1O4L_bMgabwuzL0va7ueee9axYZASygCENJI-JL0MNbvWjyGTawqrc-iXdtr5GAqbjDgzHByS1JHV8QIaSUvvEl3gamfD_iLsllwpea22ihNPZRe-82k8To_EIsQfgnrhoaTEz6s_t2dXlrv41RdJOYqNDzuldak7FjpsnfCBjTO0BeTdGNQxLn7WS2nUqmU35uUWyI70wda9_C9wyld8QMowD6L91r3u9kJ2ueipFV_x3Rgj9EQwzLdyNtlylbeUTzFG1aOIWY0PF6YHvvj6laxkyL18uZOQqnHFKClgYggsokBMYrYqbSkfNkz5Ficyxbkv1Klue4N7NY84dMOGlQNNgpxDFwF9MW8hyKI81FDdjAxvT7a7XjTkCeOA5_vrnR7mQzVD5ti8mZKzDlkguA8KldOtFyGyCLjHMk4LThzdv4zieWTMvdMQCSxl2WPbpxe9yXR2ikNbQY5n6bfg3P97uGEk)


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
