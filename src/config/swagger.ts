import swaggerJsdoc from 'swagger-jsdoc'

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Template API',
      version: '1.0.1',
      description:
        'API para plataforma de gerenciamento de negócios multi-tenant com integração WhatsApp, pagamentos e agendamentos',
      contact: {
        name: 'Template api',
        email: 'contato@templateapi.com.br',
      },
      license: {
        name: 'MIT',
        url: 'https://opensource.org/licenses/MIT',
      },
    },
    servers: [
      {
        url: 'http://localhost:3333/api',
        description: 'Development server',
      },
      {
        url: 'https://api.atendepormim.com.br/api',
        description: 'Production server',
      },
    ],
    components: {
      securitySchemes: {
        ApiKeyAuth: {
          type: 'apiKey',
          in: 'header',
          name: 'x-api-key',
          description: 'API Key for service authentication',
        },
        BearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'JWT token for user authentication',
        },
      },
      schemas: {
        Error: {
          type: 'object',
          properties: {
            message: {
              type: 'string',
              description: 'Error message',
            },
            error: {
              type: 'string',
              description: 'Error details',
            },
          },
        },
        User: {
          type: 'object',
          properties: {
            _id: {
              type: 'string',
              description: 'User ID',
            },
            name: {
              type: 'string',
              description: 'User name',
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'User email',
            },
            cellphone: {
              type: 'string',
              description: 'User phone number',
            },
            tenantId: {
              type: 'string',
              description: 'Tenant ID',
            },
            scope: {
              type: 'string',
              enum: ['professional', 'client'],
              description: 'User scope',
            },
            active: {
              type: 'boolean',
              description: 'User active status',
            },
            profileImage: {
              type: 'string',
              description: 'Profile image URL',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
            },
          },
        },
        Client: {
          type: 'object',
          properties: {
            _id: {
              type: 'string',
              description: 'Client ID',
            },
            name: {
              type: 'string',
              description: 'Client name',
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'Client email',
            },
            cellphone: {
              type: 'string',
              description: 'Client phone number',
            },
            tenantId: {
              type: 'string',
              description: 'Tenant ID',
            },
            scope: {
              type: 'string',
              enum: ['client'],
              description: 'Client scope',
            },
            active: {
              type: 'boolean',
              description: 'Client active status',
            },
          },
        },
        Tenant: {
          type: 'object',
          properties: {
            tenantId: {
              type: 'string',
              description: 'Tenant ID',
            },
            businessName: {
              type: 'string',
              description: 'Business name',
            },
            hasPaid: {
              type: 'boolean',
              description: 'Payment status',
            },
            address: {
              $ref: '#/components/schemas/Address',
            },
            instanceConfig: {
              $ref: '#/components/schemas/InstanceConfig',
            },
            features: {
              $ref: '#/components/schemas/Features',
            },
            payment: {
              $ref: '#/components/schemas/Payment',
            },
            planIdActive: {
              type: 'string',
              description: 'Active plan ID',
            },
            timezone: {
              type: 'string',
              description: 'Timezone',
            },
          },
        },
        Address: {
          type: 'object',
          properties: {
            timezone: {
              type: 'string',
              description: 'Timezone',
            },
            zipcode: {
              type: 'string',
              description: 'ZIP code',
            },
            street: {
              type: 'string',
              description: 'Street name',
            },
            number: {
              type: 'string',
              description: 'Street number',
            },
            neighborhood: {
              type: 'string',
              description: 'Neighborhood',
            },
            city: {
              type: 'string',
              description: 'City',
            },
            state: {
              type: 'string',
              description: 'State',
            },
            complement: {
              type: 'string',
              description: 'Address complement',
            },
          },
        },
        InstanceConfig: {
          type: 'object',
          properties: {
            instanceName: {
              type: 'string',
              description: 'WhatsApp instance name',
            },
            cellphone: {
              type: 'string',
              description: 'WhatsApp phone number',
            },
            status: {
              type: 'string',
              description: 'Connection status',
            },
            hash: {
              type: 'string',
              description: 'Instance hash',
            },
            instanceId: {
              type: 'string',
              description: 'Instance ID',
            },
            active: {
              type: 'boolean',
              description: 'Instance active status',
            },
            humanService: {
              type: 'boolean',
              description: 'Human service mode',
            },
            activeAIAgent: {
              type: 'boolean',
              description: 'AI agent status',
            },
          },
        },
        Features: {
          type: 'object',
          properties: {
            hasInstancesWhatsApp: {
              type: 'boolean',
              description: 'WhatsApp instances feature',
            },
            hasMarketing: {
              type: 'boolean',
              description: 'Marketing feature',
            },
          },
        },
        Payment: {
          type: 'object',
          properties: {
            payment_url: {
              type: 'string',
              description: 'Payment URL',
            },
            status: {
              type: 'string',
              description: 'Payment status',
            },
            expire_at: {
              type: 'string',
              description: 'Expiration date',
            },
            created_at: {
              type: 'string',
              format: 'date-time',
              description: 'Creation date',
            },
            custom_id: {
              type: 'string',
              description: 'Custom ID',
            },
            charge: {
              $ref: '#/components/schemas/Charge',
            },
          },
        },
        Charge: {
          type: 'object',
          properties: {
            id: {
              type: 'number',
              description: 'Charge ID',
            },
            status: {
              type: 'string',
              description: 'Charge status',
            },
            total: {
              type: 'number',
              description: 'Total amount',
            },
            parcel: {
              type: 'number',
              description: 'Installments',
            },
          },
        },
        LoginRequest: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: {
              type: 'string',
              format: 'email',
              description: 'User email',
            },
            password: {
              type: 'string',
              description: 'User password',
            },
          },
        },
        LoginResponse: {
          type: 'object',
          properties: {
            userData: {
              type: 'object',
              properties: {
                _id: {
                  type: 'string',
                },
                email: {
                  type: 'string',
                },
                name: {
                  type: 'string',
                },
                active: {
                  type: 'boolean',
                },
                block: {
                  type: 'boolean',
                },
                tenantId: {
                  type: 'string',
                },
                scope: {
                  type: 'string',
                },
                profileImage: {
                  type: 'string',
                },
                isAdmin: {
                  type: 'boolean',
                },
                isFirstLogin: {
                  type: 'object',
                },
                hasPaid: {
                  type: 'boolean',
                },
                payment: {
                  $ref: '#/components/schemas/Payment',
                },
              },
            },
            token: {
              type: 'string',
              description: 'JWT access token',
            },
            refreshToken: {
              type: 'string',
              description: 'JWT refresh token',
            },
          },
        },
        RefreshTokenRequest: {
          type: 'object',
          required: ['refreshToken'],
          properties: {
            refreshToken: {
              type: 'string',
              description: 'Refresh token',
            },
          },
        },
        RefreshTokenResponse: {
          type: 'object',
          properties: {
            accessToken: {
              type: 'string',
              description: 'New JWT access token',
            },
            refreshToken: {
              type: 'string',
              description: 'New JWT refresh token',
            },
          },
        },
        CreateUserRequest: {
          type: 'object',
          required: ['email', 'name', 'password', 'phone'],
          properties: {
            email: {
              type: 'string',
              format: 'email',
              description: 'User email',
            },
            name: {
              type: 'string',
              description: 'User name',
            },
            password: {
              type: 'string',
              description: 'User password',
            },
            confirmpassword: {
              type: 'string',
              description: 'Password confirmation',
            },
            phone: {
              type: 'string',
              description: 'User phone number',
            },
            scope: {
              type: 'string',
              description: 'User scope',
            },
            admin: {
              type: 'boolean',
              description: 'Admin status',
            },
            events: {
              type: 'array',
              items: {
                type: 'string',
              },
              description: 'Event IDs',
            },
            planId: {
              type: 'string',
              description: 'Plan ID',
            },
          },
        },
        CreateProfessionalRequest: {
          type: 'object',
          required: ['email', 'name'],
          properties: {
            name: {
              type: 'string',
              description: 'Professional name',
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'Professional email',
            },
            description: {
              type: 'string',
              description: 'Professional description',
            },
            password: {
              type: 'string',
              description: 'Professional password',
            },
            confirmpassword: {
              type: 'string',
              description: 'Password confirmation',
            },
            cellphone: {
              type: 'string',
              description: 'Professional phone number',
            },
            scope: {
              type: 'string',
              description: 'Professional scope',
            },
            bio: {
              type: 'string',
              description: 'Professional bio',
            },
            profileImage: {
              type: 'string',
              description: 'Profile image URL',
            },
            events: {
              type: 'array',
              items: {
                type: 'string',
              },
              description: 'Event IDs',
            },
            isAdmin: {
              type: 'boolean',
              description: 'Admin status',
            },
            onboardingWizard: {
              type: 'boolean',
              description: 'Onboarding wizard flag',
            },
            units: {
              type: 'array',
              items: {
                type: 'string',
              },
              description: 'Unit IDs',
            },
          },
        },
        CreateClientRequest: {
          type: 'object',
          required: ['name', 'cellphone'],
          properties: {
            name: {
              type: 'string',
              description: 'Client name',
            },
            cellphone: {
              type: 'string',
              description: 'Client phone number',
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'Client email',
            },
          },
        },
        UpdateUserRequest: {
          type: 'object',
          properties: {
            name: {
              type: 'string',
              description: 'User name',
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'User email',
            },
            cellphone: {
              type: 'string',
              description: 'User phone number',
            },
            password: {
              type: 'string',
              description: 'User password',
            },
            active: {
              type: 'boolean',
              description: 'User active status',
            },
            profileImage: {
              type: 'string',
              description: 'Profile image URL',
            },
            bio: {
              type: 'string',
              description: 'User bio',
            },
            description: {
              type: 'string',
              description: 'User description',
            },
          },
        },
        UpdateClientRequest: {
          type: 'object',
          required: ['name', 'cellphone'],
          properties: {
            name: {
              type: 'string',
              description: 'Client name',
            },
            cellphone: {
              type: 'string',
              description: 'Client phone number',
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'Client email',
            },
          },
        },
        UpdateTenantRequest: {
          type: 'object',
          properties: {
            businessName: {
              type: 'string',
              description: 'Business name',
            },
            address: {
              $ref: '#/components/schemas/Address',
            },
            instanceConfig: {
              $ref: '#/components/schemas/InstanceConfig',
            },
            features: {
              $ref: '#/components/schemas/Features',
            },
            timezone: {
              type: 'string',
              description: 'Timezone',
            },
          },
        },
        AddressByCepResponse: {
          type: 'object',
          properties: {
            cep: {
              type: 'string',
              description: 'ZIP code',
            },
            state: {
              type: 'string',
              description: 'State',
            },
            city: {
              type: 'string',
              description: 'City',
            },
            neighborhood: {
              type: 'string',
              description: 'Neighborhood',
            },
            street: {
              type: 'string',
              description: 'Street',
            },
            service: {
              type: 'string',
              description: 'Service provider',
            },
          },
        },
        WebhookPayStatus: {
          type: 'object',
          properties: {
            notification: {
              type: 'string',
              description: 'Notification token',
            },
          },
        },
        EvolutionWebhook: {
          type: 'object',
          properties: {
            event: {
              type: 'string',
              description: 'Event type',
            },
            instance: {
              type: 'string',
              description: 'Instance identifier',
            },
            state: {
              type: 'string',
              description: 'Connection state',
            },
            data: {
              type: 'object',
              description: 'Event data',
            },
          },
        },
      },
    },
    security: [
      {
        ApiKeyAuth: [],
      },
    ],
  },
  apis: ['./src/routes/*.ts', './src/controllers/**/*.ts'],
}

export const swaggerSpec = swaggerJsdoc(options)
