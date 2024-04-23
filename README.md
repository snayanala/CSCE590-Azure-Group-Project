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

# Database

## DB Design
- All attributes with no examples, have the same name in the excel files and thus will take the same values.
 
- If attribute `Certificate.Expire` is set to "True", the user should receive a notification when a certificate expires, that asks them to renew it (by updating the `CertArchive.ExpireDate`). Also if the `Certificate.Level == Advanced`, then `Certificate.Expire` should be set to True automatically.
If `Certificate.Expire` is False, then the certificate never expires.



[![Click me to edit](https://mermaid.ink/img/pako:eNqFlE1v2zAMhv8KoVMCJEDWnWagB6NJiiBtN6zrZfBFsRiHqCMVtBwsa_PfR9vxVzZnuhgUH_PjFaV3FTuDKlDIc9IJ631kQVYYxy63Ht4rs1gkZnetDHxbT2C5bpHMM9lk9PlmXNkvGbLVe4SXDnTQvCGr-Xjmnnd6Tglm_jJOm2pJnPknCTSMPOj_EYu9prRXSbzTPPo0G9f2o9tQiv9AGgLuWZsrOX6QT6-4v7uud-Nc2hM0-2pTskJUzKn63CH7ld267llcBpazWK4hUpgEEP6cfpnNIjVMP1VHUvO_c0YIV7DMrRGP9TrNYFSFGV-L84AHTIfdd9pj4vg43PHi1xtJ7kiFuXeQoEWWf8wEPOcItIW0yAC3t6DNQdsY62o60oQc7-iAXXXuczJ_TWrrrmf7wi41bKlG9q7dR4wU281TILQlNHNxDGNl18eWOTfTv3hwctPpx0evxUCUqhVoyhvk1ETtkWXojVzvUp1I-R3KFVEFYDS_FsFOwmmR__loYxUUwk9U_lbUfH4QVLCVgWh2F4a842YTS_OxekTKt-T0B4eqLEY?type=png)](https://mermaid.live/edit#pako:eNqFlE1v2zAMhv8KoVMCJEDWnWagB6NJiiBtN6zrZfBFsRiHqCMVtBwsa_PfR9vxVzZnuhgUH_PjFaV3FTuDKlDIc9IJ631kQVYYxy63Ht4rs1gkZnetDHxbT2C5bpHMM9lk9PlmXNkvGbLVe4SXDnTQvCGr-Xjmnnd6Tglm_jJOm2pJnPknCTSMPOj_EYu9prRXSbzTPPo0G9f2o9tQiv9AGgLuWZsrOX6QT6-4v7uud-Nc2hM0-2pTskJUzKn63CH7ld267llcBpazWK4hUpgEEP6cfpnNIjVMP1VHUvO_c0YIV7DMrRGP9TrNYFSFGV-L84AHTIfdd9pj4vg43PHi1xtJ7kiFuXeQoEWWf8wEPOcItIW0yAC3t6DNQdsY62o60oQc7-iAXXXuczJ_TWrrrmf7wi41bKlG9q7dR4wU281TILQlNHNxDGNl18eWOTfTv3hwctPpx0evxUCUqhVoyhvk1ETtkWXojVzvUp1I-R3KFVEFYDS_FsFOwmmR__loYxUUwk9U_lbUfH4QVLCVgWh2F4a842YTS_OxekTKt-T0B4eqLEY)



# Data Factory
> All Data Factory code has been uploaded to a separate repository under the same project. [Click here](https://dev.azure.com/AFirooz/CS590-Azure-Group-Project/_git/Data-Factory)

If any file is uploaded to the container called **"upload-certificate"** it will add the data to the sql database.

## Notes
1. if any of the rows have an error and couldn't upsert to the sql database, they will be added into a csv in "upload-certificate-error" container to later check
2. after a file is processed, it will be deleted from the container
3. two columns are derived from the source data ("Id" and "Expire")
    - example "Id" = "AZ-900"
    - "Expire" will be true if the certificate level is "advanced" otherwise false

# Function App
> All function app code is currently available under a different repository. [Click here](https://dev.azure.com/AFirooz/CS590-Azure-Group-Project/_git/Employee-Loader-Function-App)
todo: not working, fix "IDENTITY_INSERT OFF" error.
