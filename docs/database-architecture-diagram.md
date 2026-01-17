# Zomato MERN Database Architecture Diagram
```mermaid
graph TB
    %% Frontend Layer
    subgraph "Frontend (React)"
        FE[React Application]
        FE_API["API Calls<br/>fetch/axios"]
        FE_AUTH["Authentication<br/>JWT Token Storage"]
    end

    %% Backend Components
    subgraph "Backend (Express.js)"
        AUTH_ROUTES["Auth Routes<br/>/api/auth/*"]
        FOOD_ROUTES["Food Partner Routes<br/>/api/food/*"]
        AUTH_CTRL["Auth Controller<br/>registerUser<br/>loginUser<br/>logoutUser"]
        FOOD_CTRL["Food Partner Controller<br/>CRUD Operations"]
        JWT_MW["JWT Middleware<br/>Token Validation"]
        CORS_MW["CORS Middleware"]
        JSON_PARSER["JSON Parser<br/>express.json()"]
        COOKIE_PARSER["Cookie Parser<br/>cookie-parser"]
        USER_MODEL["User Model<br/>- fullName<br/>- email<br/>- password<br/>- timestamps"]
        FOOD_MODEL["Food Partner Model<br/>- name<br/>- email<br/>- password"]
    end

    %% Database Layer
    subgraph "Database Layer (MongoDB)"
        MONGODB[("MongoDB Database")]
        USERS_COLL[("users Collection")]
        FOOD_COLL[("foodpartners Collection")]
        MONGOOSE["Mongoose ODM"]
        CONN_STR["MONGODB_URI<br/>Environment Variable"]
    end

    %% Authentication Flow
    subgraph "Authentication Process"
        REG_REQ["Registration Request<br/>POST /api/auth/user/register"]
        LOGIN_REQ["Login Request<br/>POST /api/auth/user/login"]
        LOGOUT_REQ["Logout Request<br/>GET /api/auth/user/logout"]
        HASH_PASS["Password Hashing<br/>bcrypt.hash()"]
        VERIFY_PASS["Password Verification<br/>bcrypt.compare()"]
        JWT_GEN["JWT Token Generation<br/>jwt.sign()"]
        JWT_VERIFY["JWT Token Verification<br/>jwt.verify()"]
    end

    %% Data Flow Connections
    FE --> FE_API
    FE_API --> AUTH_ROUTES
    FE_API --> FOOD_ROUTES

    AUTH_ROUTES --> AUTH_CTRL
    FOOD_ROUTES --> FOOD_CTRL

    AUTH_CTRL --> JWT_MW
    AUTH_CTRL --> USER_MODEL
    FOOD_CTRL --> FOOD_MODEL

    USER_MODEL --> MONGOOSE
    FOOD_MODEL --> MONGOOSE

    MONGOOSE --> CONN_STR
    CONN_STR --> MONGODB

    MONGODB --> USERS_COLL
    MONGODB --> FOOD_COLL

    REG_REQ --> AUTH_CTRL
    LOGIN_REQ --> AUTH_CTRL
    LOGOUT_REQ --> AUTH_CTRL

    AUTH_CTRL --> HASH_PASS
    AUTH_CTRL --> VERIFY_PASS
    AUTH_CTRL --> JWT_GEN
    
    JWT_MW --> JWT_VERIFY

    %% Styling
    classDef frontend fill:#e1f5fe,stroke:#01579b,stroke-width:2px
    classDef backend fill:#f3e5f5,stroke:#4a148c,stroke-width:2px
    classDef database fill:#e8f5e8,stroke:#1b5e20,stroke-width:2px
    classDef auth fill:#ffebee,stroke:#b71c1c,stroke-width:2px

    class FE,FE_API,FE_AUTH frontend
    class AUTH_ROUTES,FOOD_ROUTES,AUTH_CTRL,FOOD_CTRL,USER_MODEL,FOOD_MODEL,JWT_MW,CORS_MW,JSON_PARSER,COOKIE_PARSER backend
    class MONGODB,USERS_COLL,FOOD_COLL,MONGOOSE,CONN_STR database
    class REG_REQ,LOGIN_REQ,LOGOUT_REQ,HASH_PASS,VERIFY_PASS,JWT_GEN,JWT_VERIFY auth
```
## Architecture Overview
### 1. **Frontend Layer (React)**
- React application makes API calls using fetch/axios
- Stores JWT tokens for authentication
- Sends user data and receives responses

### 2. **Backend Layer (Express.js)**
- **Routes**: Handle HTTP requests and route them to appropriate controllers
- **Controllers**: Business logic for authentication and food partner operations
- **Models**: Mongoose schemas defining data structures
- **Middleware**: CORS, JSON parsing, cookie parsing, JWT validation

### 3. **Database Layer (MongoDB)**
- MongoDB database (Atlas cloud or local)
- Two main collections: `users` and `foodpartners`
- Connection via Mongoose ODM using `MONGODB_URI` environment variable

## Data Flow Explanation

### User Registration Flow:
1. Frontend sends POST request to `/api/auth/user/register`
2. Request reaches Auth Routes → Auth Controller
3. Controller validates input, checks if user exists
4. Password is hashed using bcrypt
5. User data is saved to MongoDB via User Model
6. JWT token is generated and sent back as cookie

### User Login Flow:
1. Frontend sends POST request to `/api/auth/user/login`
2. Controller finds user by email, verifies password with bcrypt
3. If valid, generates JWT token and sends as cookie
4. Frontend stores token for subsequent requests

### Data Storage Process:
1. All data requests go through Express middleware (CORS, JSON parsing)
2. Controllers handle business logic and validation
3. Models use Mongoose to interact with MongoDB
4. Data is stored in respective collections with timestamps

### Authentication Middleware:
- JWT tokens are verified on protected routes
- Invalid tokens return 401 Unauthorized
- Valid tokens allow access to protected resources

## Environment Variables Required:
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT token signing

## Security Features:
- Password hashing with bcrypt (salt rounds: 10)
- JWT token-based authentication
- CORS protection
- Input validation in controllers
- Secure cookie handling for tokens
