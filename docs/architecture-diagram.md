# Zomato MERN Application Architecture

## Complete System Architecture Diagram

```mermaid
graph TB
    subgraph "Entry Point"
        A[server.js<br/>Port: 3000]
    end
    
    subgraph "Application Layer"
        B[app.js<br/>Express App<br/>Middleware: JSON, Cookie Parser]
    end
    
    subgraph "Database Layer"
        C[db.js<br/>MongoDB Connection<br/>Database: food_view]
        D[(MongoDB<br/>localhost:27017/food_view)]
    end
    
    subgraph "Routes Layer"
        E[auth.routes.js<br/>/api/auth]
    end
    
    subgraph "Controller Layer"
        F[auth.controller.js<br/>registerUser<br/>loginUser]
    end
    
    subgraph "Model Layer"
        G[user.models.js<br/>User Schema]
    end
    
    subgraph "External Libraries"
        H[bcrypt<br/>Password Hashing]
        I[jsonwebtoken<br/>JWT Generation]
        J[cookie-parser<br/>Cookie Management]
    end
    
    A -->|imports & starts| B
    A -->|calls| C
    C -->|connects to| D
    B -->|registers routes| E
    E -->|POST /user/register| F
    E -->|POST /user/login| F
    F -->|uses| G
    F -->|uses| H
    F -->|uses| I
    G -->|stores in| D
    B -->|uses| J
    
    style A fill:#ff6b6b,stroke:#c92a2a,color:#fff
    style B fill:#4ecdc4,stroke:#0a9396,color:#fff
    style C fill:#45b7d1,stroke:#0077b6,color:#fff
    style D fill:#95e1d3,stroke:#38a3a5,color:#000
    style E fill:#f9ca24,stroke:#f39c12,color:#000
    style F fill:#f39c12,stroke:#e67e22,color:#fff
    style G fill:#a29bfe,stroke:#6c5ce7,color:#fff
```

## API Endpoints Flow

```mermaid
sequenceDiagram
    participant Client
    participant Express
    participant Routes
    participant Controller
    participant Model
    participant Database
    participant JWT
    participant Bcrypt

    Note over Client,Bcrypt: User Registration Flow
    Client->>Express: POST /api/auth/user/register
    Express->>Routes: Route to auth.routes
    Routes->>Controller: registerUser()
    Controller->>Model: findOne({email})
    Model->>Database: Query user by email
    Database-->>Model: User exists?
    Model-->>Controller: Return result
    
    alt User already exists
        Controller-->>Client: 400 - User already existed
    else New User
        Controller->>Bcrypt: hash(password, 10)
        Bcrypt-->>Controller: hashedPassword
        Controller->>Model: create(user data)
        Model->>Database: Insert new user
        Database-->>Model: User created
        Model-->>Controller: User object
        Controller->>JWT: sign({id: user._id})
        JWT-->>Controller: token
        Controller->>Express: Set cookie(token)
        Controller-->>Client: 201 - User registered successfully
    end

    Note over Client,Bcrypt: User Login Flow
    Client->>Express: POST /api/auth/user/login
    Express->>Routes: Route to auth.routes
    Routes->>Controller: loginUser()
    Controller->>Model: findOne({email})
    Model->>Database: Query user by email
    Database-->>Model: User data
    Model-->>Controller: User object
    
    alt User not found
        Controller-->>Client: 400 - Invalid email or password
    else User found
        Controller->>Bcrypt: compare(password, user.password)
        Bcrypt-->>Controller: isPasswordValid
        
        alt Password invalid
            Controller-->>Client: 400 - Invalid email or password
        else Password valid
            Controller->>JWT: sign({id: user._id})
            JWT-->>Controller: token
            Controller->>Express: Set cookie(token)
            Controller-->>Client: 200 - User logged in successfully
        end
    end
```

## File Structure

```mermaid
graph TD
    A[Zomato_Mern/]
    A --> B[Backend/]
    A --> C[Frontend/]
    A --> D[docs/]
    
    B --> B1[server.js]
    B --> B2[package.json]
    B --> B3[src/]
    
    B3 --> B4[app.js]
    B3 --> B5[Controllers/]
    B3 --> B6[DB/]
    B3 --> B7[Models/]
    B3 --> B8[Routes/]
    
    B5 --> B9[auth.controller.js]
    B6 --> B10[db.js]
    B7 --> B11[user.models.js]
    B8 --> B12[auth.routes.js]
    
    C --> C1[Empty - To be developed]
    D --> D1[architecture-diagram.md]
    
    style A fill:#2d3561,stroke:#1a1f3a,color:#fff
    style B fill:#4a5899,stroke:#2d3561,color:#fff
    style B3 fill:#6b7db8,stroke:#4a5899,color:#fff
    style C fill:#4a5899,stroke:#2d3561,color:#fff
    style D fill:#4a5899,stroke:#2d3561,color:#fff
```

## Database Schema

```mermaid
erDiagram
    USER {
        ObjectId _id PK
        String fullName "required"
        String email "required, unique"
        String password "hashed"
        Date createdAt "auto"
        Date updatedAt "auto"
    }
```

## Request/Response Data Models

```mermaid
classDiagram
    class RegisterRequest {
        +String fullName
        +String email
        +String password
    }
    
    class RegisterResponse {
        +String message
        +Object user
        +String user._id
        +String user.email
        +String user.fullName
    }
    
    class LoginRequest {
        +String email
        +String password
    }
    
    class LoginResponse {
        +String message
        +Object user
    }
    
    class UserModel {
        +ObjectId _id
        +String fullName
        +String email
        +String password
        +Date createdAt
        +Date updatedAt
    }
    
    class ErrorResponse {
        +String message
    }
    
    RegisterRequest --> RegisterResponse : Success
    RegisterRequest --> ErrorResponse : User exists
    LoginRequest --> LoginResponse : Success
    LoginRequest --> ErrorResponse : Invalid credentials
    UserModel --> RegisterResponse : Created
    UserModel --> LoginResponse : Authenticated
```

## Component Dependencies

```mermaid
graph LR
    A[server.js] --> B[app.js]
    A --> C[db.js]
    
    B --> D[express]
    B --> E[cookie-parser]
    B --> F[auth.routes.js]
    
    F --> G[express.Router]
    F --> H[auth.controller.js]
    
    H --> I[user.models.js]
    H --> J[bcrypt]
    H --> K[jsonwebtoken]
    
    I --> L[mongoose]
    C --> L
    
    style A fill:#e74c3c,stroke:#c0392b,color:#fff
    style B fill:#3498db,stroke:#2980b9,color:#fff
    style C fill:#2ecc71,stroke:#27ae60,color:#fff
    style F fill:#f39c12,stroke:#e67e22,color:#fff
    style H fill:#9b59b6,stroke:#8e44ad,color:#fff
    style I fill:#1abc9c,stroke:#16a085,color:#fff
```

## Middleware Stack

```mermaid
graph TB
    A[Incoming Request] --> B[Express App]
    B --> C[express.json<br/>Body Parser]
    C --> D[cookie-parser<br/>Cookie Parser]
    D --> E[Route Matching]
    E --> F{Route Found?}
    F -->|Yes| G[Controller Handler]
    F -->|No| H[404 Not Found]
    G --> I[Business Logic]
    I --> J[Database Operations]
    J --> K[Response with Cookie]
    K --> L[Outgoing Response]
    
    style A fill:#3498db,stroke:#2980b9,color:#fff
    style B fill:#2ecc71,stroke:#27ae60,color:#fff
    style C fill:#f39c12,stroke:#e67e22,color:#fff
    style D fill:#f39c12,stroke:#e67e22,color:#fff
    style E fill:#9b59b6,stroke:#8e44ad,color:#fff
    style G fill:#e74c3c,stroke:#c0392b,color:#fff
    style I fill:#1abc9c,stroke:#16a085,color:#fff
    style J fill:#34495e,stroke:#2c3e50,color:#fff
    style K fill:#16a085,stroke:#138d75,color:#fff
    style L fill:#27ae60,stroke:#229954,color:#fff
```

## Authentication Flow

```mermaid
stateDiagram-v2
    [*] --> Unauthenticated
    
    Unauthenticated --> Registration: POST /api/auth/user/register
    Unauthenticated --> Login: POST /api/auth/user/login
    
    Registration --> CheckUserExists: Validate email
    CheckUserExists --> UserExists: Email found
    CheckUserExists --> HashPassword: Email not found
    
    UserExists --> Unauthenticated: 400 Error
    
    HashPassword --> CreateUser: bcrypt.hash()
    CreateUser --> GenerateToken: User created
    GenerateToken --> SetCookie: jwt.sign()
    SetCookie --> Authenticated: Cookie set
    
    Login --> FindUser: Find by email
    FindUser --> UserNotFound: No user
    FindUser --> ValidatePassword: User found
    
    UserNotFound --> Unauthenticated: 400 Error
    
    ValidatePassword --> InvalidPassword: bcrypt.compare() = false
    ValidatePassword --> GenerateLoginToken: bcrypt.compare() = true
    
    InvalidPassword --> Unauthenticated: 400 Error
    
    GenerateLoginToken --> SetLoginCookie: jwt.sign()
    SetLoginCookie --> Authenticated: Cookie set
    
    Authenticated --> [*]
```

## Technology Stack

```mermaid
mindmap
    root((Zomato MERN))
        Backend
            Node.js
                Express.js v5.2.1
            Database
                MongoDB
                Mongoose v9.0.2
            Security
                bcrypt v6.0.0
                jsonwebtoken v9.0.3
            Utilities
                cookie-parser v1.4.7
        Frontend
            To be developed
        Development
            npm
            node --watch
```

## Key Features & Modules

```mermaid
graph LR
    A[Zomato MERN Backend] --> B[Authentication System]
    A --> C[Database Management]
    A --> D[API Routing]
    
    B --> B1[User Registration]
    B --> B2[User Login]
    B --> B3[Password Hashing]
    B --> B4[JWT Tokens]
    B --> B5[Cookie Management]
    
    C --> C1[MongoDB Connection]
    C --> C2[User Model]
    C --> C3[Mongoose ODM]
    
    D --> D1[Express Router]
    D --> D2[REST API Endpoints]
    D --> D3[JSON Middleware]
    
    style A fill:#e74c3c,stroke:#c0392b,color:#fff
    style B fill:#3498db,stroke:#2980b9,color:#fff
    style C fill:#2ecc71,stroke:#27ae60,color:#fff
    style D fill:#f39c12,stroke:#e67e22,color:#fff
```

## Security Implementation

```mermaid
graph TD
    A[User Password] --> B[bcrypt.hash]
    B --> C[Hashed Password<br/>Salt Rounds: 10]
    C --> D[Store in MongoDB]
    
    E[User Login] --> F[bcrypt.compare]
    D --> F
    F --> G{Password Valid?}
    
    G -->|Yes| H[jwt.sign]
    G -->|No| I[Return Error]
    
    H --> J[JWT Token<br/>Secret Key]
    J --> K[Set HTTP Cookie]
    K --> L[Authenticated Session]
    
    style A fill:#3498db,stroke:#2980b9,color:#fff
    style B fill:#e74c3c,stroke:#c0392b,color:#fff
    style C fill:#95a5a6,stroke:#7f8c8d,color:#fff
    style D fill:#2ecc71,stroke:#27ae60,color:#fff
    style H fill:#9b59b6,stroke:#8e44ad,color:#fff
    style J fill:#f39c12,stroke:#e67e22,color:#fff
    style K fill:#1abc9c,stroke:#16a085,color:#fff
    style L fill:#27ae60,stroke:#229954,color:#fff
```

---

## Summary

This is a **Zomato MERN Stack Backend Application** with the following characteristics:

### Current Implementation:
- **Backend**: Node.js + Express.js REST API
- **Database**: MongoDB (food_view database)
- **Authentication**: JWT-based with bcrypt password hashing
- **Features**: User registration and login

### Key Components:
1. **server.js**: Entry point, starts Express server on port 3000
2. **app.js**: Express application setup with middleware
3. **db.js**: MongoDB connection handler
4. **user.models.js**: Mongoose user schema (fullName, email, password)
5. **auth.controller.js**: Business logic for register/login
6. **auth.routes.js**: API route definitions

### API Endpoints:
- `POST /api/auth/user/register` - User registration
- `POST /api/auth/user/login` - User login

### Security:
- Password hashing with bcrypt (10 salt rounds)
- JWT token generation for authentication
- HTTP cookies for session management
- Email uniqueness validation

### Future Development:
- Frontend implementation (React.js expected)
- Additional features and routes
- Middleware for authentication verification
