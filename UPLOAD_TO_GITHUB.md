# Upload this project to GitHub

Suggested repository name: **IoT-Smart-Health-Kiosk**

Suggested description: **A cost-effective IoT health kiosk research prototype with multi-sensor monitoring, architecture diagrams, evaluation samples and an interactive data-flow simulation.**

## Before publishing

- Read the attribution and [license note](LICENSE-NOTE.md). Confirm permission from the project team to publish the paper figures.
- Decide whether to make the repository initially private while preparing it for public release.
- Add the original firmware and validated hardware details if you have them. Do not present the included demo as the actual firmware.
- Do not commit private credentials, patient data or unpublished material without permission.

## Online upload

1. Unzip the downloaded package. Open the extracted `IoT-Smart-Health-Kiosk` folder.
2. Sign into GitHub and create a new repository with the suggested name.
3. Leave “Add a README” unchecked if uploading this complete folder.
4. On the new repository page, choose **uploading an existing file** (or **Add file → Upload files**).
5. Drag the **contents** of the extracted folder into the GitHub upload area, including subfolders; do not upload the ZIP itself. The README should be at the repository root.
6. Commit the upload.
7. Verify the homepage README, PNG architecture, GIF, and all linked folders.

## Terminal / VS Code (recommended on Mac)

Open the extracted folder in VS Code, open its integrated terminal and run:

```bash
git init
git add .
git commit -m "Add smart health kiosk architecture, docs, and demo"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/IoT-Smart-Health-Kiosk.git
git push -u origin main
```

Create the remote repository first and replace `YOUR_USERNAME` with your account name. If the repository already exists locally, do not run `git remote add origin` again; inspect the existing remote before pushing.

## Try the demo locally

Open `demo/index.html` directly, or run `python3 -m http.server 8000` from the repository root and visit `http://localhost:8000/demo/`.

## Optional: publish the interactive demo

The demo is a static site contained in `demo/`. If your repository and GitHub Pages configuration allow publishing, select the main branch and the repository root as the Pages source. When Pages reports that deployment is ready, open the project's Pages URL with `/demo/` appended. The HTML uses only local assets and scripts. Do not include secrets or private test data in a published repository.
