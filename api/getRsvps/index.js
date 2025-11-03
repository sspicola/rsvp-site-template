// Get all RSVPs endpoint - requires JWT authentication
const { getTableClient, ensureTableExists } = require('../shared/tableStorage');
const { requireAuth } = require('../shared/auth');

module.exports = async function (context, req) {
    context.log('Get RSVPs request received');

    if (req.method !== 'GET') {
        context.res = {
            status: 405,
            body: { error: 'Method not allowed' }
        };
        return;
    }

    // Require authentication for admin access
    if (!requireAuth(context, req)) {
        return;
    }

    try {
        // Ensure table exists
        await ensureTableExists();

        // Get all RSVPs from Table Storage
        const tableClient = getTableClient();
        const entities = tableClient.listEntities({
            queryOptions: { filter: `PartitionKey eq 'rsvp'` }
        });

        const rsvps = [];
        for await (const entity of entities) {
            rsvps.push({
                id: entity.rowKey,
                name: entity.name,
                attending: entity.attending,
                guestCount: entity.guestCount,
                submittedAt: entity.submittedAt
            });
        }

        context.res = {
            status: 200,
            body: { rsvps }
        };
    } catch (error) {
        context.log.error('Error retrieving RSVPs:', error);
        context.res = {
            status: 500,
            body: { error: 'Internal server error' }
        };
    }
};
