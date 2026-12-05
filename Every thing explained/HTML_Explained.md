# MediVault — Complete HTML Explained (Line by Line)

File: `index.html` (79 lines)

---

### Line 1
**Explanation:** Declares that this document uses modern HTML5.
```html
<!doctype html>
```

### Line 2
**Explanation:** Opens the root `<html>` element in English (`lang="en"`) and sets the default Bootstrap theme to light (`data-bs-theme="light"`).
```html
<html lang="en" data-bs-theme="light">
```

### Line 3
**Explanation:** Opens the `<head>` section containing page metadata, styles, and the pre-paint theme script.
```html
<head>
```

### Line 4
**Explanation:** Sets UTF-8 character encoding so all symbols and text render properly.
```html
  <meta charset="utf-8">
```

### Line 5
**Explanation:** Makes the layout responsive on mobile phones and tablets by matching screen width.
```html
  <meta name="viewport" content="width=device-width, initial-scale=1">
```

### Line 6
**Explanation:** Provides a short description of the MediVault app for browsers and search engines.
```html
  <meta name="description" content="Medi Vault - secure medical records vault for patients, documents, prescriptions and audit trails.">
```

### Line 7
**Explanation:** Sets the mobile browser address-bar color (`#17324D` navy); `theme.js` updates this when switching to dark mode.
```html
  <meta name="theme-color" content="#17324D">
```

### Line 8
**Explanation:** Sets the default browser tab title (dynamically updated per route by `setPage()` in `app.js`).
```html
  <title>Medi Vault</title>
```

### Line 9
**Explanation:** Loads `theme.js` synchronously in `<head>` so the saved Dark/Light theme is applied *before* the browser paints, preventing any white flash.
```html
  <script src="/static/js/theme.js?v=4"></script>
```

### Line 10
**Explanation:** Loads the bundled Bootstrap 5 CSS framework.
```html
  <link rel="stylesheet" href="/static/vendor/bootstrap/bootstrap.min.css">
```

### Line 11
**Explanation:** Loads the Bootstrap Icons stylesheet used for UI icons (`bi-*`).
```html
  <link rel="stylesheet" href="/static/vendor/bootstrap-icons/bootstrap-icons.min.css">
```

### Line 12
**Explanation:** Loads our custom MediVault stylesheet (`app.css`) containing Light/Dark tokens and layout styles.
```html
  <link rel="stylesheet" href="/static/css/app.css?v=4">
```

### Line 13
**Explanation:** Closes the `<head>` section.
```html
</head>
```

### Line 14
**Explanation:** Opens the visible `<body>` of the web page.
```html
<body>
```

### Line 15
**Explanation:** Accessibility skip-link (hidden until focused via Tab) so keyboard/screen-reader users can jump straight to `#main`.
```html
<a class="visually-hidden-focusable position-absolute top-0 start-0 m-2 btn btn-light" href="#main">Skip to content</a>
```

### Line 16
**Explanation:** Blank separator line for readability.
```html

```

### Line 17
**Explanation:** Empty container where `Views.renderNav()` injects the utility bar and role-based navigation bar.
```html
<div id="nav-root"></div>
```

### Line 18
**Explanation:** Blank separator line.
```html

```

### Line 19
**Explanation:** Fixed top-right container where `showToast()` appends temporary success, error, and info notifications.
```html
<div class="toast-container position-fixed top-0 end-0 p-3" id="toast-container" aria-live="polite" aria-atomic="true"></div>
```

### Line 20
**Explanation:** Blank separator line.
```html

```

### Line 21
**Explanation:** Main content container where our SPA router (`setPage()` in `app.js`) renders the active screen.
```html
<main id="main" class="container py-4 py-lg-5"></main>
```

### Line 22
**Explanation:** Blank separator line.
```html

```

### Line 23
**Explanation:** Opens the shared Bootstrap confirmation modal (`#confirm-modal`) used for Reset Data, Stop Prescription, and User Admin actions.
```html
<div class="modal fade" id="confirm-modal" tabindex="-1" aria-labelledby="modal-title" aria-hidden="true">
```

### Line 24
**Explanation:** Centers the confirmation dialog vertically in the viewport.
```html
  <div class="modal-dialog modal-dialog-centered">
```

### Line 25
**Explanation:** Styles the modal card with rounded corners and shadow.
```html
    <div class="modal-content border-0 rounded-4 shadow-lg">
```

### Line 26
**Explanation:** Opens the modal header without a bottom border.
```html
      <div class="modal-header border-0 pb-0">
```

### Line 27
**Explanation:** Displays the dynamic confirmation title (updated by `openConfirmModal()`).
```html
        <h2 class="modal-title fs-5 fw-bold" id="modal-title">Confirm Action</h2>
```

### Line 28
**Explanation:** Accessible close (`×`) button that dismisses the modal.
```html
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close dialog"></button>
```

### Line 29
**Explanation:** Closes the modal header.
```html
      </div>
```

### Line 30
**Explanation:** Opens the modal body.
```html
      <div class="modal-body">
```

### Line 31
**Explanation:** Displays the dynamic confirmation message (updated by `openConfirmModal()`).
```html
        <p class="modal-body-text mb-0">Are you sure you want to proceed?</p>
```

### Line 32
**Explanation:** Hidden container shown only when an action accepts an optional reason (e.g., stopping a prescription).
```html
        <div id="modal-reason-container" class="mt-3 d-none">
```

### Line 33
**Explanation:** Label for the optional reason text input.
```html
          <label for="modal-reason-input" class="form-label">Reason (optional, max 200 characters)</label>
```

### Line 34
**Explanation:** Input field where the doctor can type why a prescription is being stopped (max 200 chars).
```html
          <input id="modal-reason-input" class="form-control" placeholder="e.g. Completed course, allergy, changed dose..." maxlength="200">
```

### Line 35
**Explanation:** Closes the reason container.
```html
        </div>
```

### Line 36
**Explanation:** Closes the modal body.
```html
      </div>
```

### Line 37
**Explanation:** Opens the modal footer containing action buttons.
```html
      <div class="modal-footer border-0 pt-0">
```

### Line 38
**Explanation:** Cancel button that closes the modal without running the action.
```html
        <button type="button" class="btn btn-outline-secondary rounded-pill px-4" data-bs-dismiss="modal">Cancel</button>
```

### Line 39
**Explanation:** Confirm button that triggers `confirmCallback(reason)` in `app.js`.
```html
        <button type="button" class="btn btn-danger rounded-pill px-4 modal-confirm-btn">Confirm</button>
```

### Line 40–43
**Explanation:** Closes the modal footer, content, dialog, and `#confirm-modal`.
```html
      </div>
    </div>
  </div>
</div>
```

### Line 44
**Explanation:** Blank separator line.
```html

```

### Line 45–58
**Explanation:** Shared extra-large modal (`#file-viewer-modal`) used by `openFilePreview()` to display PDFs (`<iframe>`) or images (`<img>`) and provide a Download button (`#file-viewer-download`).
```html
<div class="modal fade" id="file-viewer-modal" tabindex="-1" aria-labelledby="file-viewer-title" aria-hidden="true">
  <div class="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">
    <div class="modal-content border-0 rounded-4 shadow-lg">
      <div class="modal-header border-0">
        <h2 class="modal-title fs-5 fw-bold" id="file-viewer-title">Document Preview</h2>
        <div class="d-flex align-items-center gap-2 ms-auto">
          <a id="file-viewer-download" href="#" download class="btn btn-sm btn-outline-primary rounded-pill px-3"><i class="bi bi-download me-1" aria-hidden="true"></i>Download</a>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close preview"></button>
        </div>
      </div>
      <div class="modal-body p-0" id="file-viewer-body" style="min-height: 70vh; background: var(--mv-surface-2);"></div>
    </div>
  </div>
</div>
```

### Line 59
**Explanation:** Blank separator line.
```html

```

### Line 60–71
**Explanation:** Global footer showing the MediVault brand, a link to `#security`, and `#reset-demo-btn` ("Reset data") to clear and re-seed initial accounts.
```html
<footer class="mv-footer">
  <div class="wrap">
    <div>
      <strong>Medi Vault</strong>
      <small>Healthcare records platform</small>
    </div>
    <div class="d-flex align-items-center gap-3">
      <a href="/#security">Security &amp; privacy</a>
      <button type="button" class="btn btn-link p-0 text-decoration-none" id="reset-demo-btn" style="color: #9fd8d1; font-size: 13px;">Reset data</button>
    </div>
  </div>
</footer>
```

### Line 72
**Explanation:** Blank separator line.
```html

```

### Line 73
**Explanation:** Loads Bootstrap 5 JavaScript bundle (required for modals, toasts, tabs, and navbar collapse).
```html
<script src="/static/vendor/bootstrap/bootstrap.bundle.min.js"></script>
```

### Line 74
**Explanation:** Loads `db.js` (Supabase sync, IndexedDB, Web Crypto hashing, magic-byte file checks).
```html
<script src="/static/js/db.js?v=1"></script>
```

### Line 75
**Explanation:** Loads `auth.js` (RBAC permissions, session TTL/versioning, 5-attempt lockout, audit logger).
```html
<script src="/static/js/auth.js?v=1"></script>
```

### Line 76
**Explanation:** Loads `views.js` (`esc()` XSS protection and all 18 HTML view renderers).
```html
<script src="/static/js/views.js?v=1"></script>
```

### Line 77
**Explanation:** Loads `app.js` last—initializes the app, router, event listeners, and UI widgets.
```html
<script src="/static/js/app.js?v=4"></script>
```

### Line 78–79
**Explanation:** Closes `<body>` and `<html>`.
```html
</body>
</html>
```
