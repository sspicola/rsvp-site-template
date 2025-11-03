// Azure Static Web Apps native authentication
// Azure handles auth via staticwebapp.config.json routes
// This checks authentication and email authorization

// List of email addresses allowed to access admin functions
// Set via ADMIN_EMAILS environment variable (comma-separated)
// Example: "admin@example.com,user@example.com"
function getAllowedEmails() {
    const emailsEnv = process.env.ADMIN_EMAILS;

    if (!emailsEnv) {
        console.warn('WARNING: ADMIN_EMAILS environment variable not set. No users will be authorized.');
        return [];
    }

    // Parse comma-separated emails and trim whitespace
    return emailsEnv.split(',').map(email => email.trim()).filter(email => email.length > 0);
}

function requireAuth(context, req) {
    // Azure provides user info in x-ms-client-principal header when authenticated
    const clientPrincipal = req.headers['x-ms-client-principal'];

    if (!clientPrincipal) {
        context.log('No client principal header - user not authenticated');
        context.res = {
            status: 401,
            body: { error: 'Authentication required' }
        };
        return false;
    }

    // Decode the user information (base64 encoded JSON)
    try {
        const buffer = Buffer.from(clientPrincipal, 'base64');
        const user = JSON.parse(buffer.toString('ascii'));

        context.log('Authenticated user:', user.userDetails);

        // Check if user's email is in the allowed list (case-insensitive)
        const userEmail = user.userDetails.toLowerCase();
        const allowedEmails = getAllowedEmails().map(email => email.toLowerCase());

        if (allowedEmails.length === 0 || !allowedEmails.includes(userEmail)) {
            context.log('Access denied for user:', user.userDetails);
            context.res = {
                status: 403,
                body: { error: 'Access denied', message: 'Your account is not authorized to access this resource' }
            };
            return false;
        }

        context.log('User authorized:', user.userDetails);
        return true;
    } catch (error) {
        context.log.error('Error parsing client principal:', error);
        context.res = {
            status: 401,
            body: { error: 'Invalid authentication' }
        };
        return false;
    }
}

module.exports = {
    requireAuth
};
