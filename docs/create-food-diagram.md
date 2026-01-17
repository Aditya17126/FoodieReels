# Create Food Component Flow

## Simple Explanation

The **Create Food** page (`CreateFood.jsx`) is designed for Food Partners to upload new menu items. Here is how it works in simple terms:

1.  **User Inputs**: The user enters the food's **Name** and **Description**.
2.  **Video Upload**: The user can click to select a file or drag and drop a video file.
    *   The code checks if the file is a valid video.
    *   If valid, it creates a temporary URL to show a **video preview** immediately.
3.  **Validation**: The "Save Food" button remains disabled until a name and a video are provided.
4.  **Submission**: When the user clicks save, the text and video are packaged together (using `FormData`) and sent to the server.
5.  **Completion**: If successful, the user is redirected to the home page.

## Mermaid Diagram

```mermaid
graph TD
    A[Start: User opens Create Food Page] --> B{User Interaction}
    
    B -->|Type Name & Description| C[Update Text State]
    B -->|Select or Drop File| D{Is File a Video?}
    
    D -- No --> E[Show Error Message]
    D -- Yes --> F[Set Video File State]
    F --> G[Generate Preview URL]
    G --> H[Display Video Player]
    
    C --> I{Is Form Valid?}
    H --> I
    
    I -- No --> J[Disable Save Button]
    I -- Yes --> K[Enable Save Button]
    
    K -->|Click Save| L[Create FormData Object]
    L --> M[POST Request to /api/food]
    M --> N[Redirect to Home Page]
```