const { getTableClient, ensureTableExists } = require('../shared/tableStorage');
const { requireAuth } = require('../shared/auth');

module.exports = async function (context, req) {
    context.log('Update RSVP request received');

    if (req.method !== 'PUT') {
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
        const updates = req.body;

        context.log('Looking for RSVP with ID:', rsvpId);

        // Ensure table exists
        await ensureTableExists();

        // Get existing RSVP from Table Storage
        const tableClient = getTableClient();

        try {
            const entity = await tableClient.getEntity('rsvp', rsvpId);

            // Update the entity (use !== undefined to handle falsy values correctly)
            const updatedEntity = {
                partitionKey: 'rsvp',
                rowKey: rsvpId,
                name: updates.name !== undefined ? updates.name : entity.name,
                attending: updates.attending !== undefined ? updates.attending : entity.attending,
                guestCount: updates.guestCount !== undefined ? updates.guestCount : entity.guestCount,
                submittedAt: entity.submittedAt,
                updatedAt: new Date().toISOString()
            };

            // Update in Table Storage
            await tableClient.updateEntity(updatedEntity, 'Replace');

            context.res = {
                status: 200,
                body: {
                    success: true,
                    message: 'RSVP updated successfully',
                    rsvp: {
                        id: updatedEntity.rowKey,
                        name: updatedEntity.name,
                        attending: updatedEntity.attending,
                        guestCount: updatedEntity.guestCount,
                        submittedAt: updatedEntity.submittedAt,
                        updatedAt: updatedEntity.updatedAt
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
        context.log.error('Error updating RSVP:', error);
        context.res = {
            status: 500,
            body: { error: 'Internal server error' }
        };
    }
};
