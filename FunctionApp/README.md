# Azure Function App - CSV File Processing

This project creates an Azure Function App that processes CSV files uploaded to an Azure Blob Storage container and inserts the data into a SQL database using Entity Framework Core.

## Project Structure

The project consists of the following components:
- `FunctionApp`: The Azure Function App project that contains the `ProcessCsvFunction` class, which is triggered whenever a CSV file is uploaded to the specified Blob Storage container.
- `Conscea-Api`: The main API project that includes the data models, database context, and other related components.

## Prerequisites

Before running the project, ensure you have the following:
- Azure Storage account
- Azure SQL Database

## Local Development Setup

1. Clone the repository to your local machine.
2. Open the `FunctionApp` project in your preferred IDE.
3. Update the `local.settings.json` file with the following content:

   ```json
   {
       "IsEncrypted": false,
       "Values": {
           "AzureWebJobsStorage": "your_storage_connection_string",
           "FUNCTIONS_WORKER_RUNTIME": "dotnet-isolated",
           "ConsceaDB": "your_database_connection_string"
       }
   }
   ```

   Replace `"your_storage_connection_string"` with the actual connection string for your Azure Storage account, and `"your_database_connection_string"` with the connection string for your SQL database.

4. Build and run the `FunctionApp` project locally to test the function.

## Deployment to Azure

To deploy the Azure Function App to Azure, follow these steps:

1. Create a new Function App in the Azure portal.

2. Configure the following Application Settings in the Function App:
   - `AzureWebJobsStorage`: Set it to the connection string of your Azure Storage account.
   - `ConsceaDB`: Set it to the connection string of your SQL database.

3. Deploy the `FunctionApp` project to the Function App using your preferred deployment method (e.g., Visual Studio, Azure DevOps, GitHub Actions). For deploying using VSCode:

    - Open your Function App project in Visual Studio or your preferred IDE.
    - Right-click on the project and select "Publish" (or use the publish wizard in your IDE).
    - Follow the prompts to create a new Azure Function App or select an existing one.
    - Configure the necessary settings, such as the Azure subscription, resource group, and hosting plan.
    - Click "Publish" to deploy your Function App to Azure.

4. Verify that the deployment is successful and the Function App is running in Azure.

## Usage

1. Upload a CSV file to the specified Blob Storage container (i.e., "upload-employee").
2. The `ProcessCsvFunction` will be automatically triggered and process the CSV file.
3. The data from the CSV file will be inserted into the specified SQL database table.
4. You can monitor the Function App execution logs in the Azure portal to check the status and any potential errors.

## CSV File Format

The CSV file should have the following columns:

```
id,
first_name,
last_name,
email,
phone,
grade,
role,
username
```

Ensure that the CSV file follows this format for the data to be processed correctly.

## Additional Notes

- The `ProcessCsvFunction` assumes that the CSV file has a header row with the specified column names. If the CSV file doesn't have a header row, you'll need to modify the code accordingly.
- The function uses the `CsvHelper` library to parse the CSV file. Make sure to add the `CsvHelper` NuGet package to the `FunctionApp` project.
- The database connection is established using Entity Framework Core. Ensure that the `ConsceaContext` and related data models are properly configured in the `Conscea-Api` project.
