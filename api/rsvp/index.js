const { getTableClient, ensureTableExists } = require('../shared/tableStorage');

module.exports = async function (context, req) {
    context.log('RSVP submission received');

    if (req.method !== 'POST') {
        context.res = {
            status: 405,
            body: { error: 'Method not allowed' }
        };
        return;
    }

    try {
        const rsvp = req.body;

        // Validate required fields
        if (!rsvp.name || !rsvp.attending) {
            context.res = {
                status: 400,
                body: { error: 'Missing required fields' }
            };
            return;
        }

        // Ensure table exists
        await ensureTableExists();

        // Create new RSVP entity
        const id = Date.now().toString();
        const entity = {
            partitionKey: 'rsvp',
            rowKey: id,
            name: rsvp.name,
            attending: rsvp.attending,
            guestCount: rsvp.guestCount || 0,
            submittedAt: rsvp.submittedAt || new Date().toISOString()
        };

        // Save to Table Storage
        const tableClient = getTableClient();
        await tableClient.createEntity(entity);

        context.res = {
            status: 200,
            body: {
                success: true,
                message: 'RSVP submitted successfully',
                rsvp: {
                    id: entity.rowKey,
                    name: entity.name,
                    attending: entity.attending,
                    guestCount: entity.guestCount,
                    submittedAt: entity.submittedAt
                }
            }
        };
    } catch (error) {
        context.log.error('Error processing RSVP:', error);
        context.res = {
            status: 500,
            body: { error: 'Internal server error' }
        };
    }
};
