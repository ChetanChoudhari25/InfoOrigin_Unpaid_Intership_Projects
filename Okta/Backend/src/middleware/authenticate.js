// src/middleware/authenticate.js
require('dotenv').config();
const axios = require('axios');
const basicAuth = require('basic-auth');

// Okta domain for introspection and API calls
const OKTA_DOMAIN = process.env.OKTA_DOMAIN;
const OKTA_ORG_URL = process.env.OKTA_ORG_URL; // e.g., https://your-org.okta.com
const OKTA_API_TOKEN = process.env.OKTA_API_TOKEN; // API token with permissions to read users and groups

const INTROSPECT_URL = `${OKTA_DOMAIN}/v1/introspect`;

/**
 * Auth middleware:
 * - Basic Auth (admin) -> verifies user and fetches groups to derive scopes
 * - Bearer (Okta access token) -> introspects and loads scopes from token
 */
module.exports = async function authenticate(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';

    // ===== Basic Auth (verify against Okta users) =====
    if (authHeader.startsWith('Basic ')) {
      const creds = basicAuth(req);
      if (!creds) {
        return res.status(401).json({ message: 'Missing basic auth credentials' });
      }

      try {
        // 1. Call Okta Authentication API with username/password
        const authnResp = await axios.post(
          `${OKTA_ORG_URL}/api/v1/authn`,
          {
            username: creds.name,
            password: creds.pass,
          },
          {
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            timeout: 8000,
          }
        );

        const data = authnResp.data;
        if (data.status !== 'SUCCESS') {
          return res.status(401).json({ message: 'Authentication failed' });
        }

        // ✅ User authenticated
        const userId = data._embedded.user.id;
        req.user = { sub: userId, login: data._embedded.user.login };

        // 2. Fetch user groups using the Okta Users API
        if (!OKTA_API_TOKEN) {
          console.error('OKTA_API_TOKEN is not set. Cannot fetch user groups for Basic Auth.');
          return res.status(500).json({ message: 'Server auth configuration missing (API token)' });
        }

        const groupsResp = await axios.get(
          `${OKTA_ORG_URL}/api/v1/users/${userId}/groups`,
          {
            headers: {
              Accept: 'application/json',
              Authorization: `SSWS ${OKTA_API_TOKEN}`,
            },
            timeout: 8000,
          }
        );

        // Extract group names
        const groups = groupsResp.data.map(group => group.profile.name);

        // Derive scopes from user groups based on your mapping
        let scopes = [];
        // My credentials
        // if (groups.includes('readers')) scopes.push('read');
        // if (groups.includes('writers')) scopes.push('write');
        // if (groups.includes('deleters')) scopes.push('delete');

        // Shantanu credentials
        if (groups.includes('Read Group')) scopes.push('read');
        if (groups.includes('Write Group')) scopes.push('write');
        if (groups.includes('Delete Group')) scopes.push('delete');

        // Add more group-to-scope mappings as needed
        console.log(`User ${creds.name} authenticated with groups: ${groups.join(', ')} and derived scopes: ${scopes.join(', ')}`);


        req.userScopes = scopes;

        return next();
      } catch (err) {
        console.error('Okta Basic Auth/AuthN failed:', err.response?.data || err.message);
        return res.status(401).json({ message: 'Invalid basic credentials or failed to retrieve user groups' });
      }
    }


    // ===== Bearer (Okta Client Credentials token) =====
    if (authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];

      // Choose which Okta client to use for introspection.
      // Prefer dedicated introspection client if provided, else fall back to READ client.
      const introspectClientId =
        process.env.OKTA_INTROSPECT_CLIENT_ID ||
        process.env.OKTA_READ_CLIENT_ID ||
        process.env.OKTA_CLIENT_ID;
      const introspectClientSecret =
        process.env.OKTA_INTROSPECT_CLIENT_SECRET ||
        process.env.OKTA_READ_CLIENT_CLIENT_SECRET || // Corrected variable name here
        process.env.OKTA_CLIENT_SECRET;

      if (!INTROSPECT_URL || !introspectClientId || !introspectClientSecret) {
        return res.status(500).json({ message: 'Server auth configuration missing for Bearer token introspection' });
      }

      const params = new URLSearchParams();
      params.append('token', token);
      params.append('token_type_hint', 'access_token');

      const resp = await axios.post(INTROSPECT_URL, params, {
        auth: { username: introspectClientId, password: introspectClientSecret },
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        timeout: 8000,
      });

      if (!resp.data?.active) {
        return res.status(401).json({ message: 'Invalid or expired token' });
      }

      // Okta returns either "scope" (space-separated string) or "scp" (array) depending on context
      const scopes =
        Array.isArray(resp.data.scp)
          ? resp.data.scp
          : (resp.data.scope || '').split(' ').filter(Boolean);

      req.user = { sub: resp.data.sub || 'client-credentials' };
      req.userScopes = scopes;
      console.log(`Bearer token introspected with scopes: ${scopes.join(', ')}`);


      return next();
    }

    return res.status(401).json({ message: 'Authorization required (Missing Basic or Bearer header)' });
  } catch (err) {
    console.error('Authentication middleware error:', err.response?.data || err.message);
    // Be careful not to leak too much information in production errors
    return res.status(401).json({ message: 'Authentication failed due to server error or invalid token' });
  }
};
