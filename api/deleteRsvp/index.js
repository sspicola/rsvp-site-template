const { getTableClient, ensureTableExists } = require('../shared/tableStorage');
const { requireAuth } = require('../shared/auth');

module.exports = async function (context, req) {
    context.log('Delete RSVP request received');

    if (req.method !== 'DELETE') {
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
        const rsvpId = String(context.bindingData.id);

        context.log('Attempting to delete RSVP with ID:', rsvpId);

        // Ensure table exists
        await ensureTableExists();

        // Get existing RSVP before deleting
        const tableClient = getTableClient();

        try {
            const entity = await tableClient.getEntity('rsvp', rsvpId);

            // Delete from Table Storage
            await tableClient.deleteEntity('rsvp', rsvpId);

            context.res = {
                status: 200,
                body: {
                    success: true,
                    message: 'RSVP deleted successfully',
                    deletedRsvp: {
                        id: entity.rowKey,
                        name: entity.name,
                        attending: entity.attending,
                        guestCount: entity.guestCount,
                        submittedAt: entity.submittedAt
                    }
                }
            };
        } catch (error) {
            if (error.statusCode === 404) {
                context.res = {
                    status: 404,
                    body: { error: 'RSVP not found' }
                };
                return;
            }
            throw error;
        }
    } catch (error) {
        context.log.error('Error deleting RSVP:', error);
        context.res = {
            status: 500,
            body: { error: 'Internal server error' }
        };
    }
};
