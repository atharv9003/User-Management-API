'use strict';

const swaggerJsdoc   = require('swagger-jsdoc');
const swaggerUi      = require('swagger-ui-express');

/**
 * Swagger / OpenAPI 3.0 Configuration
 *
 * The spec is auto-generated from JSDoc comments in the route files.
 * UI is served at /api/v1/docs.
 */
const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title      : 'TaskFlow API',
      version    : '1.0.0',
      description: `
## TaskFlow REST API

A production-ready REST API with:
- **JWT Authentication** (register, login, profile)
- **Role-Based Access Control** (user / admin)
- **Task CRUD** with ownership validation
- **Pagination** on all list endpoints

### Authentication
All protected endpoints require a **Bearer token** in the Authorization header:
\`\`\`
Authorization: Bearer <your_jwt_token>
\`\`\`
Get a token by calling \`POST /api/v1/auth/login\`.
      `,
      contact: {
        name : 'TaskFlow API Support',
        email: 'support@taskflow.dev',
      },
      license: {
        name: 'MIT',
        url : 'https://opensource.org/licenses/MIT',
      },
    },
    servers: [
      {
        url        : 'http://localhost:5000/api/v1',
        description: 'Development Server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type        : 'http',
          scheme      : 'bearer',
          bearerFormat: 'JWT',
          description : 'Enter your JWT token obtained from /auth/login',
        },
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            _id      : { type: 'string', example: '664f1a2b3c4d5e6f7a8b9c0d' },
            name     : { type: 'string', example: 'Jane Doe' },
            email    : { type: 'string', example: 'jane@example.com' },
            role     : { type: 'string', enum: ['user', 'admin'], example: 'user' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
        },
        Task: {
          type: 'object',
          properties: {
            _id        : { type: 'string', example: '664f1a2b3c4d5e6f7a8b9c0e' },
            title      : { type: 'string', example: 'Implement login feature' },
            description: { type: 'string', example: 'Build JWT-based authentication' },
            status     : { type: 'string', enum: ['pending', 'in-progress', 'completed'] },
            userId     : { type: 'string', example: '664f1a2b3c4d5e6f7a8b9c0d' },
            createdAt  : { type: 'string', format: 'date-time' },
            updatedAt  : { type: 'string', format: 'date-time' },
          },
        },
        ApiResponse: {
          type: 'object',
          properties: {
            success: { type: 'boolean' },
            message: { type: 'string' },
            data   : { type: 'object' },
          },
        },
        ApiError: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string', example: 'Resource not found' },
            errors : {
              type : 'array',
              items: { type: 'object' },
            },
          },
        },
      },
    },
  },
  // Paths to files with JSDoc @swagger annotations
  apis: ['./src/routes/*.js'],
};

const swaggerSpec = swaggerJsdoc(options);

/**
 * Attaches Swagger UI to the Express app.
 * @param {import('express').Application} app
 */
const setupSwagger = (app) => {
  // Serve the Swagger UI
  app.use(
    '/api/v1/docs',
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec, {
      explorer : true,
      customSiteTitle: 'TaskFlow API Docs',
      customCss: `
        .swagger-ui .topbar { background-color: #1a1a2e; }
        .swagger-ui .topbar .download-url-wrapper { display: none; }
        .swagger-ui .info .title { color: #6c63ff; }
      `,
    })
  );

  // Serve raw OpenAPI JSON spec (useful for Postman import)
  app.get('/api/v1/docs.json', (_req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.json(swaggerSpec);
  });
};

module.exports = { setupSwagger, swaggerSpec };
