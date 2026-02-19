# Push this project to GitHub

Your repo: **https://github.com/Siddesh200410/Netfilxapp.git**

Run these commands in a terminal (PowerShell or Command Prompt) from the **netflix-ui** folder.

## One-time setup

1. Open terminal and go to the project:
   ```bash
   cd c:\Users\siddu\new\netflix-ui
   ```

2. Initialize Git (if not already):
   ```bash
   git init
   ```

3. Add the GitHub remote:
   ```bash
   git remote add origin https://github.com/Siddesh200410/Netfilxapp.git
   ```
   If you get "remote origin already exists", use:
   ```bash
   git remote set-url origin https://github.com/Siddesh200410/Netfilxapp.git
   ```

## Push the code

4. Stage all files:
   ```bash
   git add .
   ```

5. Commit:
   ```bash
   git commit -m "Initial commit: Netflix-style React app with OMDb"
   ```

6. Push to GitHub (first time):
   ```bash
   git branch -M main
   git push -u origin main
   ```

If GitHub asks for login, use your GitHub username and a **Personal Access Token** (not your password).  
Create a token: GitHub → Settings → Developer settings → Personal access tokens.
