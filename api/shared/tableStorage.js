const { TableClient } = require('@azure/data-tables');

const TABLE_NAME = 'rsvps';

// Get Table Client
function getTableClient() {
    // Try custom setting first (for Azure Static Web Apps), fall back to AzureWebJobsStorage (for local dev)
    const connectionString = process.env.TABLE_STORAGE_CONNECTION || process.env.AzureWebJobsStorage;

    if (!connectionString) {
        throw new Error('TABLE_STORAGE_CONNECTION or AzureWebJobsStorage connection string is not configured');
    }

    return TableClient.fromConnectionString(connectionString, TABLE_NAME);
}

// Ensure table exists
async function ensureTableExists() {
    try {
        const tableClient = getTableClient();
        await tableClient.createTable();
    } catch (error) {
        // Table already exists, ignore error
        if (error.statusCode !== 409) {
            throw error;
        }
    }
}

module.exports = {
    getTableClient,
    ensureTableExists,
    TABLE_NAME
};
