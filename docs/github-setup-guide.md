# GitHub Push Guide - Zomato MERN Project

## How to Push Your Project to GitHub Without node_modules

I've created a `.gitignore` file in your project root that will prevent `node_modules` and other unnecessary files from being pushed to GitHub.

---

## Step-by-Step Guide

### Step 1: Initialize Git Repository (if not already done)

Open terminal in your project folder (`d:\Zomato_Mern`) and run:

```bash
git init
```

### Step 2: Add All Files to Git

```bash
git add .
```

This will add all files EXCEPT those listed in `.gitignore` (like node_modules).

### Step 3: Commit Your Changes

```bash
git commit -m "Initial commit: Zomato MERN backend with authentication"
```

### Step 4: Create a New Repository on GitHub

1. Go to [GitHub](https://github.com)
2. Click the **"+"** icon in the top right
3. Select **"New repository"**
4. Enter repository name (e.g., `Zomato-MERN`)
5. Choose **Public** or **Private**
6. **DO NOT** initialize with README, .gitignore, or license (we already have them)
7. Click **"Create repository"**

### Step 5: Connect Your Local Repository to GitHub

Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual GitHub username and repository name:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```

### Step 6: Push Your Code to GitHub

For the first push:

```bash
git branch -M main
git push -u origin main
```

For subsequent pushes:

```bash
git push
```

---

## What's Included in .gitignore

The `.gitignore` file I created will prevent these from being pushed:

✅ **node_modules/** - All dependency folders  
✅ **.env files** - Environment variables with sensitive data  
✅ **Log files** - npm/yarn debug logs  
✅ **OS files** - .DS_Store, Thumbs.db  
✅ **IDE files** - VSCode, IntelliJ settings  
✅ **Build outputs** - dist/, build/ folders  
✅ **Testing** - coverage reports  

---

## Verifying Before Push

To check what files will be committed:

```bash
git status
```

You should see files like:
- ✅ Backend/package.json
- ✅ Backend/src/
- ✅ .gitignore
- ✅ docs/
- ❌ Backend/node_modules/ (should NOT appear)

---

## Future Updates to GitHub

### When You Make Changes:

1. **Check what changed:**
   ```bash
   git status
   ```

2. **Add specific files or all changes:**
   ```bash
   git add .
   # or
   git add Backend/src/Controllers/auth.controller.js
   ```

3. **Commit with a message:**
   ```bash
   git commit -m "Add user profile feature"
   ```

4. **Push to GitHub:**
   ```bash
   git push
   ```

---

## When Others Clone Your Repository

When someone clones your repository, they'll need to install dependencies:

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Navigate to backend
cd Zomato-MERN/Backend

# Install dependencies
npm install

# Start the server
npm start
```

The `package.json` file contains all dependency information, so `npm install` will recreate the `node_modules` folder.

---

## Common Git Commands Cheat Sheet

| Command | Description |
|---------|-------------|
| `git status` | Check current status and changes |
| `git add .` | Add all changes |
| `git add <file>` | Add specific file |
| `git commit -m "message"` | Commit changes with message |
| `git push` | Push to GitHub |
| `git pull` | Pull latest changes from GitHub |
| `git log` | View commit history |
| `git branch` | List branches |
| `git checkout -b <branch>` | Create new branch |

---

## Best Practices

✅ **DO:**
- Commit frequently with clear messages
- Pull before pushing if working with others
- Use meaningful commit messages
- Keep .gitignore updated

❌ **DON'T:**
- Push node_modules (already prevented)
- Push .env files with sensitive data
- Commit generated/build files
- Use vague commit messages like "fix" or "update"

---

## Example Commit Messages

Good commit messages:
```bash
git commit -m "Add user authentication with JWT"
git commit -m "Fix login error handling"
git commit -m "Update user model schema"
git commit -m "Add password reset feature"
```

Bad commit messages:
```bash
git commit -m "fix"
git commit -m "update"
git commit -m "changes"
```

---

## Troubleshooting

### If you already committed node_modules:

```bash
# Remove node_modules from git (keeps local files)
git rm -r --cached node_modules
git rm -r --cached Backend/node_modules

# Commit the removal
git commit -m "Remove node_modules from repository"

# Push changes
git push
```

### If you need to undo last commit:

```bash
# Keep changes but undo commit
git reset --soft HEAD~1

# Discard changes and undo commit
git reset --hard HEAD~1
```

---

## Quick Start Commands (Copy & Paste)

```bash
# Initialize and push to GitHub
git init
git add .
git commit -m "Initial commit: Zomato MERN backend with authentication"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

---

## Backend Setup and Running Commands

### Project Structure

The project has the following structure:
- **Root folder:** `d:\Zomato_Mern` (contains Frontend and Backend folders)
- **Backend folder:** `d:\Zomato_Mern\Backend\` (contains package.json, server.js, and src/ folder)

### Commands to Run from Backend Folder

After cloning the repository, follow these steps to set up and run the backend:

#### Step 1: Navigate to Backend Folder

From the project root (`d:\Zomato_Mern`), change directory to Backend:

```bash
cd Backend
```

**Note:** All subsequent commands should be run from inside the `Backend` folder (`d:\Zomato_Mern\Backend\`).

#### Step 2: Install Dependencies

Install all required Node.js packages:

```bash
npm install
```

This command reads `package.json` and installs all dependencies listed in the `dependencies` section:
- `express` - Web framework for Node.js
- `mongoose` - MongoDB object modeling
- `bcrypt` - Password hashing
- `jsonwebtoken` - JWT authentication
- `cookie-parser` - Parse cookies
- `dotenv` - Environment variables

#### Step 3: Set Up Environment Variables

Create a `.env` file in the Backend folder with your configuration:

```bash
# Copy the example .env file (if available) or create one
copy .env.example .env
```

Then edit the `.env` file with your actual values:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/zomato_mern
JWT_SECRET=your_jwt_secret_key_here
```

**Important:** Never commit the `.env` file to GitHub as it contains sensitive information.

#### Step 4: Ensure MongoDB is Running

Make sure MongoDB is installed and running on your system. For local development:
- Install MongoDB Community Server
- Start MongoDB service
- Default connection: `mongodb://localhost:27017`

#### Step 5: Start the Backend Server

Run the development server with auto-reload:

```bash
npm start
```

This runs: `node --watch server.js`

- The server will start on the port specified in `.env` (default: 5000)
- `--watch` flag enables automatic restart when files change
- You should see output like: "Server running on port 5000"

#### Step 6: Verify the Server is Running

Test the backend by making a request:

```bash
# In a new terminal, test the server
curl http://localhost:5000
```

Or open in browser: `http://localhost:5000`

### Development Workflow

#### Making Changes to Backend Code

1. Edit files in `Backend/src/` (Controllers, Models, Routes, etc.)
2. Save changes - the server will auto-reload due to `--watch` flag
3. Check terminal for any errors
4. Test API endpoints

#### Common Development Commands

From Backend folder:

```bash
# Install new dependency
npm install package-name

# Install development dependency
npm install --save-dev package-name

# Run server (same as npm start)
node --watch server.js

# Check Node.js version
node --version

# Check npm version
npm --version
```

#### Stopping the Server

In the terminal running the server, press `Ctrl + C` to stop.

### Troubleshooting Backend Setup

#### Port Already in Use

If port 5000 is busy:
- Change PORT in `.env` file
- Or kill the process using the port

#### MongoDB Connection Error

- Ensure MongoDB service is running
- Check MONGO_URI in `.env`
- Verify MongoDB is installed

#### Module Not Found Errors

- Run `npm install` again
- Delete `node_modules` and `package-lock.json`, then run `npm install`

#### Permission Errors

- On Windows, run command prompt as Administrator
- On Linux/Mac, use `sudo` if needed (not recommended for npm)

### Production Deployment

For production deployment:

```bash
# Install production dependencies only
npm install --production

# Start without watch mode
node server.js
```

---

## Additional Resources

- [GitHub Docs](https://docs.github.com)
- [Git Cheat Sheet](https://education.github.com/git-cheat-sheet-education.pdf)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [JWT.io](https://jwt.io/)

---

**Note:** Your `.gitignore` file is now set up and ready to use! Simply follow the steps above to push your project to GitHub without the node_modules folder.
