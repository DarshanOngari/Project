const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Flipkart Backend API",
      version: "1.0.0",
      description: "API documentation for Flipkart backend",
    },
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
      schemas: {
        UserSignup: {
          type: "object",
          required: ["name", "email", "password"],
          properties: {
            name: {
              type: "string",
              example: "Darshan",
            },
            email: {
              type: "string",
              example: "darshan@example.com",
            },
            password: {
              type: "string",
              example: "password123",
            },
            role: {
              type: "string",
              enum: ["admin", "user"],
              example: "user",
            },
          },
        },
        UserLogin: {
          type: "object",
          required: ["email", "password"],
          properties: {
            email: {
              type: "string",
              example: "darshan@example.com",
            },
            password: {
              type: "string",
              example: "password123",
            },
          },
        },
        Category: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "65f1d2a9c2b4f7a1b8d9e012",
            },
            Category: {
              type: "string",
              example: "Mobiles",
            },
          },
        },
        CategoryInput: {
          type: "object",
          required: ["Category"],
          properties: {
            Category: {
              type: "string",
              example: "Mobiles",
            },
          },
        },
        Product: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "65f1d2a9c2b4f7a1b8d9e456",
            },
            name: {
              type: "string",
              example: "iPhone 15",
            },
            description: {
              type: "string",
              example: "Apple smartphone",
            },
            price: {
              type: "number",
              example: 79999,
            },
            image: {
              type: "string",
              example: "https://ik.imagekit.io/example/product.jpg",
            },
            category: {
              oneOf: [
                {
                  type: "string",
                  example: "65f1d2a9c2b4f7a1b8d9e012",
                },
                {
                  $ref: "#/components/schemas/Category",
                },
              ],
            },
          },
        },
        ProductInput: {
          type: "object",
          required: ["name", "price", "des", "category"],
          properties: {
            name: {
              type: "string",
              example: "iPhone 15",
            },
            price: {
              type: "number",
              example: 79999,
            },
            des: {
              type: "string",
              example: "Apple smartphone",
            },
            image: {
              type: "string",
              example: "https://ik.imagekit.io/example/product.jpg",
            },
            category: {
              type: "string",
              example: "65f1d2a9c2b4f7a1b8d9e012",
            },
          },
        },
      },
    },
    servers: [
      {
        url: "http://localhost:3000",
      },
    ],
  },
  apis: ["./routes/*.js"],
};

module.exports = swaggerJsdoc(options);
