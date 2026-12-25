# Saloni Sathish Bhoyar — Portfolio

A responsive personal portfolio built with **HTML, CSS and vanilla JavaScript**. It does not require React, Vite, Node.js or a backend.

## Run locally

1. Extract the project folder.
2. Open `index.html` in a browser, or open the folder in VS Code and use the Live Server extension.
3. No `npm install` command is required.

## Customize the portfolio

Most editable content is in `script.js`:

- Skills: `portfolio.skills`
- Projects: `portfolio.projects`
- GitHub links: `portfolio.projects` and the GitHub links in `index.html`
- LinkedIn: `portfolio.linkedin`
- Contact email: `portfolio.email`
- Certificates: `portfolio.certificates`

### Add a profile photograph

Put the real photograph in `assets/images/` and replace the `.portrait-placeholder` block in `index.html` with an image element, for example:

```html
<img class="profile-photo" src="assets/images/saloni-photo.jpg" alt="Saloni Sathish Bhoyar" />
```

Add suitable CSS for `.profile-photo` in `styles.css` (width and height 100%, `object-fit: cover`, and matching rounded corners).

### Add a resume

Put the real resume PDF at `assets/Saloni-Resume.pdf`, then replace the disabled resume button in `index.html` with a download link to that file. The button stays disabled until the file is supplied.

### Add project screenshots

Place genuine screenshots in `assets/images/`. Add an `image` field to a project object in `script.js` and update the project card renderer to use it if you want screenshot thumbnails. Current cards use designed visual placeholders.

### Add certificates

Only add verified certificates. Put each image in `assets/certificates/` and add an object to `portfolio.certificates` in `script.js`:

```js
{ title: "Actual certificate title", issuer: "Actual issuer", date: "Month Year", image: "assets/certificates/certificate-file.jpg" }
```

The certificate gallery and click-to-preview modal will render automatically. The gallery intentionally shows an empty state until real certificate details are added.

### Contact form behaviour

The form validates all fields. It does not send or store messages on a server. To enable an email-app handoff, set `portfolio.email` in `script.js` to Saloni's real email address. On submit, the visitor's email application opens with a prefilled message; the visitor must send it themselves. For server-side delivery, connect a real form service or backend later.

## Free hosting

### GitHub Pages

1. Create a GitHub repository and upload the contents of this folder (make sure `index.html` is at the repository root).
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Select the `main` branch and `/ (root)`, then save.

### Vercel

1. Push this folder to GitHub.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import the repository.
4. Choose **Other** as the framework preset if prompted. Leave build command and output directory empty; this is a static site.
5. Deploy. Vercel will serve `index.html` from the project root.

## Accessibility and responsive behaviour

Includes responsive mobile navigation, semantic sections, keyboard-closeable certificate modal, visible form status, reduced-motion support and scroll reveal effects.
