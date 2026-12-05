# MediVault — Complete CSS Explained (Line by Line)

File: `static/css/app.css` (401 lines)

---

### Line 1
**Explanation:** Section comment: Medi Vault - shared theme stylesheet (Light default; Dark under [data-bs-theme="dark"])
```css
/* Medi Vault - shared theme stylesheet (Light default; Dark under [data-bs-theme="dark"]) */
```

### Line 2
**Explanation:** Blank separator line for readability.
```css

```

### Line 3
**Explanation:** Section comment: 1. Design tokens: light
```css
/* 1. Design tokens: light */
```

### Line 4
**Explanation:** Opens Light Theme CSS custom properties (default design tokens on <html>).
```css
:root, [data-bs-theme="light"] {
```

### Line 5
**Explanation:** Defines MediVault theme design token(s): --mv-navy and related palette variables.
```css
  --mv-navy: #17324d; --mv-navy-strong: #10263b; --mv-teal: #138a83; --mv-teal-hover: #0f716b; --mv-on-teal: #fff;
```

### Line 6
**Explanation:** Defines MediVault theme design token(s): --mv-blue and related palette variables.
```css
  --mv-blue: #4b91c8; --mv-blue-strong: #2f6e9f; --mv-emerald: #299b70;
```

### Line 7
**Explanation:** Defines MediVault theme design token(s): --mv-teal-soft and related palette variables.
```css
  --mv-teal-soft: #e7f3f2; --mv-teal-soft-border: #c7e2df; --mv-blue-soft: #eaf2fa; --mv-blue-soft-border: #cfe0f0;
```

### Line 8
**Explanation:** Defines MediVault theme design token(s): --mv-bg and related palette variables.
```css
  --mv-bg: #f3f6fa; --mv-surface: #fff; --mv-surface-2: #f7f9fc; --mv-surface-3: #eef3f8; --mv-nav-bg: #fff;
```

### Line 9
**Explanation:** Defines MediVault theme design token(s): --mv-utility-bg and related palette variables.
```css
  --mv-utility-bg: #17324d; --mv-utility-text: #e7f0f6; --mv-utility-icon: #9fd8d1;
```

### Line 10
**Explanation:** Defines MediVault theme design token(s): --mv-footer-bg and related palette variables.
```css
  --mv-footer-bg: #17324d; --mv-footer-text: #fff; --mv-footer-muted: #c3d0db; --mv-structure-bg: #17324d; --mv-structure-text: #fff;
```

### Line 11
**Explanation:** Defines MediVault theme design token(s): --mv-heading and related palette variables.
```css
  --mv-heading: #17324d; --mv-text: #263746; --mv-muted: #5f7184; --mv-subtle: #718096; --mv-placeholder: #8a98a8;
```

### Line 12
**Explanation:** Defines MediVault theme design token(s): --mv-border and related palette variables.
```css
  --mv-border: #e0e7ee; --mv-border-strong: #c9d5e0; --mv-input-bg: #fff; --mv-input-border: #c9d5e0;
```

### Line 13
**Explanation:** Defines MediVault theme design token(s): --mv-table-head and related palette variables.
```css
  --mv-table-head: #f3f6fa; --mv-row-hover: #f6f9fc;
```

### Line 14
**Explanation:** Defines MediVault theme design token(s): --mv-success and related palette variables.
```css
  --mv-success: #27845b; --mv-success-soft: #e6f4ec; --mv-warning: #d69e36; --mv-warning-text: #8a5f12; --mv-warning-soft: #fbf3e2;
```

### Line 15
**Explanation:** Defines MediVault theme design token(s): --mv-danger and related palette variables.
```css
  --mv-danger: #c65353; --mv-danger-text: #a63e3e; --mv-danger-soft: #faeaea;
```

### Line 16
**Explanation:** Defines MediVault theme design token(s): --mv-info and related palette variables.
```css
  --mv-info: #4b91c8; --mv-info-text: #2f6e9f; --mv-info-soft: #eaf2fa; --mv-neutral-soft: #edf1f5; --mv-neutral-text: #4c5b6a;
```

### Line 17
**Explanation:** Defines MediVault theme design token(s): --mv-focus and related palette variables.
```css
  --mv-focus: 0 0 0 3px rgba(19, 138, 131, .28); --mv-shadow-sm: 0 1px 2px rgba(23, 50, 77, .05);
```

### Line 18
**Explanation:** Defines MediVault theme design token(s): --mv-shadow-md and related palette variables.
```css
  --mv-shadow-md: 0 6px 18px -8px rgba(23, 50, 77, .18); --mv-shadow-lg: 0 18px 40px -16px rgba(23, 50, 77, .28);
```

### Line 19
**Explanation:** Defines MediVault theme design token(s): --mv-close-filter and related palette variables.
```css
  --mv-close-filter: none; --mv-radius: 8px; --mv-radius-sm: 6px;
```

### Line 20
**Explanation:** Defines MediVault theme design token(s): --mv-gradient-soft and related palette variables.
```css
  --mv-gradient-soft: var(--mv-teal-soft); --mv-indigo: var(--mv-teal);
```

### Line 21
**Explanation:** Overrides Bootstrap 5 CSS variable(s) so Bootstrap components automatically follow our theme.
```css
  --bs-body-font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
```

### Line 22
**Explanation:** Overrides Bootstrap 5 CSS variable(s) so Bootstrap components automatically follow our theme.
```css
  --bs-body-bg: var(--mv-bg); --bs-body-bg-rgb: 243, 246, 250; --bs-body-color: var(--mv-text); --bs-body-color-rgb: 38, 55, 70;
```

### Line 23
**Explanation:** Overrides Bootstrap 5 CSS variable(s) so Bootstrap components automatically follow our theme.
```css
  --bs-emphasis-color: var(--mv-heading); --bs-heading-color: var(--mv-heading); --bs-secondary-color: var(--mv-muted);
```

### Line 24
**Explanation:** Overrides Bootstrap 5 CSS variable(s) so Bootstrap components automatically follow our theme.
```css
  --bs-secondary-bg: var(--mv-surface-3); --bs-tertiary-bg: var(--mv-surface-2); --bs-border-color: var(--mv-border);
```

### Line 25
**Explanation:** Overrides Bootstrap 5 CSS variable(s) so Bootstrap components automatically follow our theme.
```css
  --bs-border-color-translucent: rgba(23, 50, 77, .12); --bs-link-color: var(--mv-blue-strong); --bs-link-color-rgb: 47, 110, 159;
```

### Line 26
**Explanation:** Overrides Bootstrap 5 CSS variable(s) so Bootstrap components automatically follow our theme.
```css
  --bs-link-hover-color: var(--mv-navy); --bs-link-hover-color-rgb: 23, 50, 77; --bs-primary: var(--mv-teal); --bs-primary-rgb: 19, 138, 131;
```

### Line 27
**Explanation:** Overrides Bootstrap 5 CSS variable(s) so Bootstrap components automatically follow our theme.
```css
  --bs-success-rgb: 39, 132, 91; --bs-danger-rgb: 198, 83, 83; --bs-warning-rgb: 214, 158, 54; --bs-info-rgb: 75, 145, 200;
```

### Line 28
**Explanation:** Overrides Bootstrap 5 CSS variable(s) so Bootstrap components automatically follow our theme.
```css
  --bs-form-valid-color: var(--mv-success); --bs-form-valid-border-color: var(--mv-success);
```

### Line 29
**Explanation:** Overrides Bootstrap 5 CSS variable(s) so Bootstrap components automatically follow our theme.
```css
  --bs-form-invalid-color: var(--mv-danger-text); --bs-form-invalid-border-color: var(--mv-danger);
```

### Line 30
**Explanation:** Overrides Bootstrap 5 CSS variable(s) so Bootstrap components automatically follow our theme.
```css
  --bs-primary-bg-subtle: var(--mv-teal-soft); --bs-primary-text-emphasis: var(--mv-teal-hover); --bs-primary-border-subtle: var(--mv-teal-soft-border);
```

### Line 31
**Explanation:** Overrides Bootstrap 5 CSS variable(s) so Bootstrap components automatically follow our theme.
```css
  --bs-success-bg-subtle: var(--mv-success-soft); --bs-success-text-emphasis: var(--mv-success); --bs-success-border-subtle: #c3e3d1;
```

### Line 32
**Explanation:** Overrides Bootstrap 5 CSS variable(s) so Bootstrap components automatically follow our theme.
```css
  --bs-warning-bg-subtle: var(--mv-warning-soft); --bs-warning-text-emphasis: var(--mv-warning-text); --bs-warning-border-subtle: #efdcb2;
```

### Line 33
**Explanation:** Overrides Bootstrap 5 CSS variable(s) so Bootstrap components automatically follow our theme.
```css
  --bs-danger-bg-subtle: var(--mv-danger-soft); --bs-danger-text-emphasis: var(--mv-danger-text); --bs-danger-border-subtle: #efc8c8;
```

### Line 34
**Explanation:** Overrides Bootstrap 5 CSS variable(s) so Bootstrap components automatically follow our theme.
```css
  --bs-info-bg-subtle: var(--mv-info-soft); --bs-info-text-emphasis: var(--mv-info-text); --bs-info-border-subtle: var(--mv-blue-soft-border);
```

### Line 35
**Explanation:** Tells the browser's native form controls & scrollbars to use light mode.
```css
  color-scheme: light;
```

### Line 36
**Explanation:** Closes the current CSS rule or media query block.
```css
}
```

### Line 37
**Explanation:** Blank separator line for readability.
```css

```

### Line 38
**Explanation:** Section comment: 2. Design tokens: dark
```css
/* 2. Design tokens: dark */
```

### Line 39
**Explanation:** Opens Dark Theme CSS custom properties applied when data-bs-theme='dark'.
```css
[data-bs-theme="dark"] {
```

### Line 40
**Explanation:** Defines MediVault theme design token(s): --mv-navy and related palette variables.
```css
  --mv-navy: #d6e4f0; --mv-navy-strong: #f1f5f9; --mv-teal: #39b8aa; --mv-teal-hover: #52c7ba; --mv-on-teal: #0b1a24;
```

### Line 41
**Explanation:** Defines MediVault theme design token(s): --mv-blue and related palette variables.
```css
  --mv-blue: #69a9df; --mv-blue-strong: #7fb7e6; --mv-emerald: #4cb98a;
```

### Line 42
**Explanation:** Defines MediVault theme design token(s): --mv-teal-soft and related palette variables.
```css
  --mv-teal-soft: rgba(57, 184, 170, .13); --mv-teal-soft-border: rgba(57, 184, 170, .32);
```

### Line 43
**Explanation:** Defines MediVault theme design token(s): --mv-blue-soft and related palette variables.
```css
  --mv-blue-soft: rgba(105, 169, 223, .13); --mv-blue-soft-border: rgba(105, 169, 223, .3);
```

### Line 44
**Explanation:** Defines MediVault theme design token(s): --mv-bg and related palette variables.
```css
  --mv-bg: #101b26; --mv-surface: #1c2d3d; --mv-surface-2: #24384a; --mv-surface-3: #2a4155; --mv-nav-bg: #152536;
```

### Line 45
**Explanation:** Defines MediVault theme design token(s): --mv-utility-bg and related palette variables.
```css
  --mv-utility-bg: #0c1620; --mv-utility-text: #c9d6e2; --mv-utility-icon: #39b8aa;
```

### Line 46
**Explanation:** Defines MediVault theme design token(s): --mv-footer-bg and related palette variables.
```css
  --mv-footer-bg: #152536; --mv-footer-text: #f1f5f9; --mv-footer-muted: #a7b5c3; --mv-structure-bg: #152536; --mv-structure-text: #f1f5f9;
```

### Line 47
**Explanation:** Defines MediVault theme design token(s): --mv-heading and related palette variables.
```css
  --mv-heading: #f1f5f9; --mv-text: #e2e9f0; --mv-muted: #a7b5c3; --mv-subtle: #95a5b5; --mv-placeholder: #7d8fa1;
```

### Line 48
**Explanation:** Defines MediVault theme design token(s): --mv-border and related palette variables.
```css
  --mv-border: #34495c; --mv-border-strong: #43596d; --mv-input-bg: #152536; --mv-input-border: #3d5468;
```

### Line 49
**Explanation:** Defines MediVault theme design token(s): --mv-table-head and related palette variables.
```css
  --mv-table-head: #24384a; --mv-row-hover: #21344a;
```

### Line 50
**Explanation:** Defines MediVault theme design token(s): --mv-success and related palette variables.
```css
  --mv-success: #4caf80; --mv-success-soft: rgba(76, 175, 128, .14); --mv-warning: #e3b45c; --mv-warning-text: #e8c27a; --mv-warning-soft: rgba(227, 180, 92, .14);
```

### Line 51
**Explanation:** Defines MediVault theme design token(s): --mv-danger and related palette variables.
```css
  --mv-danger: #e47777; --mv-danger-text: #ee9393; --mv-danger-soft: rgba(228, 119, 119, .14);
```

### Line 52
**Explanation:** Defines MediVault theme design token(s): --mv-info and related palette variables.
```css
  --mv-info: #69a9df; --mv-info-text: #8cbde7; --mv-info-soft: rgba(105, 169, 223, .14); --mv-neutral-soft: rgba(167, 181, 195, .14); --mv-neutral-text: #c2cfdb;
```

### Line 53
**Explanation:** Defines MediVault theme design token(s): --mv-focus and related palette variables.
```css
  --mv-focus: 0 0 0 3px rgba(57, 184, 170, .35); --mv-shadow-sm: 0 1px 2px rgba(0, 0, 0, .25);
```

### Line 54
**Explanation:** Defines MediVault theme design token(s): --mv-shadow-md and related palette variables.
```css
  --mv-shadow-md: 0 8px 22px -10px rgba(0, 0, 0, .55); --mv-shadow-lg: 0 20px 44px -18px rgba(0, 0, 0, .7);
```

### Line 55
**Explanation:** Defines MediVault theme design token(s): --mv-close-filter and related palette variables.
```css
  --mv-close-filter: invert(1) grayscale(100%) brightness(200%);
```

### Line 56
**Explanation:** Overrides Bootstrap 5 CSS variable(s) so Bootstrap components automatically follow our theme.
```css
  --bs-body-bg: var(--mv-bg); --bs-body-bg-rgb: 16, 27, 38; --bs-body-color: var(--mv-text); --bs-body-color-rgb: 226, 233, 240;
```

### Line 57
**Explanation:** Overrides Bootstrap 5 CSS variable(s) so Bootstrap components automatically follow our theme.
```css
  --bs-emphasis-color: var(--mv-heading); --bs-heading-color: var(--mv-heading); --bs-secondary-color: var(--mv-muted);
```

### Line 58
**Explanation:** Overrides Bootstrap 5 CSS variable(s) so Bootstrap components automatically follow our theme.
```css
  --bs-secondary-bg: var(--mv-surface-2); --bs-tertiary-bg: var(--mv-surface-2); --bs-border-color: var(--mv-border);
```

### Line 59
**Explanation:** Overrides Bootstrap 5 CSS variable(s) so Bootstrap components automatically follow our theme.
```css
  --bs-border-color-translucent: rgba(167, 181, 195, .16); --bs-link-color: var(--mv-blue); --bs-link-color-rgb: 105, 169, 223;
```

### Line 60
**Explanation:** Overrides Bootstrap 5 CSS variable(s) so Bootstrap components automatically follow our theme.
```css
  --bs-link-hover-color: #9fcaf0; --bs-link-hover-color-rgb: 159, 202, 240; --bs-primary: var(--mv-teal); --bs-primary-rgb: 57, 184, 170;
```

### Line 61
**Explanation:** Overrides Bootstrap 5 CSS variable(s) so Bootstrap components automatically follow our theme.
```css
  --bs-success-rgb: 76, 175, 128; --bs-danger-rgb: 228, 119, 119; --bs-warning-rgb: 227, 180, 92; --bs-info-rgb: 105, 169, 223;
```

### Line 62
**Explanation:** Overrides Bootstrap 5 CSS variable(s) so Bootstrap components automatically follow our theme.
```css
  --bs-success-border-subtle: rgba(76, 175, 128, .35); --bs-warning-border-subtle: rgba(227, 180, 92, .35); --bs-danger-border-subtle: rgba(228, 119, 119, .35);
```

### Line 63
**Explanation:** Tells the browser's native form controls & scrollbars to use dark mode.
```css
  color-scheme: dark;
```

### Line 64
**Explanation:** Closes the current CSS rule or media query block.
```css
}
```

### Line 65
**Explanation:** Blank separator line for readability.
```css

```

### Line 66
**Explanation:** Styles `.theme-transition, .theme-transition *, .theme-transition *::before, .theme-transition *::after`: applies layout, color, typography, or state rules.
```css
.theme-transition, .theme-transition *, .theme-transition *::before, .theme-transition *::after { transition: background-color .25s ease, border-color .25s ease, color .2s ease, fill .2s ease !important; }
```

### Line 67
**Explanation:** Blank separator line for readability.
```css

```

### Line 68
**Explanation:** Section comment: 3. Base
```css
/* 3. Base */
```

### Line 69
**Explanation:** Styles `*, *::before, *::after`: applies layout, color, typography, or state rules.
```css
*, *::before, *::after { box-sizing: border-box; }
```

### Line 70
**Explanation:** Styles `body`: applies layout, color, typography, or state rules.
```css
body { background: var(--mv-bg); color: var(--mv-text); min-height: 100vh; display: flex; flex-direction: column; -webkit-font-smoothing: antialiased; }
```

### Line 71
**Explanation:** Styles `main`: applies layout, color, typography, or state rules.
```css
main { flex: 1; }
```

### Line 72
**Explanation:** Styles `a`: applies layout, color, typography, or state rules.
```css
a { color: var(--bs-link-color); text-underline-offset: 3px; transition: color .15s ease; }
```

### Line 73
**Explanation:** Styles `a:hover`: applies layout, color, typography, or state rules.
```css
a:hover { color: var(--bs-link-hover-color); }
```

### Line 74
**Explanation:** Styles `h1, h2, h3, h4, h5, h6, .h1, .h2, .h3, .h4, .h5, .h6, .page-title`: applies layout, color, typography, or state rules.
```css
h1, h2, h3, h4, h5, h6, .h1, .h2, .h3, .h4, .h5, .h6, .page-title { color: var(--mv-heading); letter-spacing: -.025em; }
```

### Line 75
**Explanation:** Styles `h1, .page-title`: applies layout, color, typography, or state rules.
```css
h1, .page-title { font-weight: 700; }
```

### Line 76
**Explanation:** Styles `hr`: applies layout, color, typography, or state rules.
```css
hr { border-color: var(--mv-border); opacity: 1; }
```

### Line 77
**Explanation:** Styles `.text-body-secondary, .text-muted`: applies layout, color, typography, or state rules.
```css
.text-body-secondary, .text-muted { color: var(--mv-muted) !important; }
```

### Line 78
**Explanation:** Styles `.text-primary, .text-gradient`: applies layout, color, typography, or state rules.
```css
.text-primary, .text-gradient { color: var(--mv-teal) !important; }
```

### Line 79
**Explanation:** Styles `.text-success`: applies layout, color, typography, or state rules.
```css
.text-success { color: var(--mv-success) !important; }
```

### Line 80
**Explanation:** Styles `.text-danger`: applies layout, color, typography, or state rules.
```css
.text-danger { color: var(--mv-danger-text) !important; }
```

### Line 81
**Explanation:** Styles `.text-info`: applies layout, color, typography, or state rules.
```css
.text-info { color: var(--mv-info-text) !important; }
```

### Line 82
**Explanation:** Styles `.text-warning`: applies layout, color, typography, or state rules.
```css
.text-warning { color: var(--mv-warning-text) !important; }
```

### Line 83
**Explanation:** Styles `.wrap`: applies layout, color, typography, or state rules.
```css
.wrap { max-width: 1340px; width: 90%; margin-inline: auto; }
```

### Line 84
**Explanation:** Styles `::selection`: applies layout, color, typography, or state rules.
```css
::selection { background: rgba(19, 138, 131, .22); }
```

### Line 85
**Explanation:** Styles `:focus-visible, .btn:focus-visible, a:focus-visible, button:focus-visible`: applies layout, color, typography, or state rules.
```css
:focus-visible, .btn:focus-visible, a:focus-visible, button:focus-visible { outline: 2px solid var(--mv-teal); outline-offset: 2px; box-shadow: none; }
```

### Line 86
**Explanation:** Defines the subtle fade-up entrance animation used on cards.
```css
@keyframes mv-fade-up { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
```

### Line 87
**Explanation:** Styles `.fade-up`: applies layout, color, typography, or state rules.
```css
.fade-up { animation: mv-fade-up .35s ease-out both; }
```

### Line 88
**Explanation:** Styles `@media (prefers-reduced-motion: reduce)`: applies layout, color, typography, or state rules.
```css
@media (prefers-reduced-motion: reduce) { .fade-up { animation: none; } }
```

### Line 89
**Explanation:** Blank separator line for readability.
```css

```

### Line 90
**Explanation:** Section comment: 4. Utility bar, navigation, theme toggle
```css
/* 4. Utility bar, navigation, theme toggle */
```

### Line 91
**Explanation:** Styles `.utility`: applies layout, color, typography, or state rules.
```css
.utility { background: var(--mv-utility-bg); color: var(--mv-utility-text); font-size: 11px; letter-spacing: .025em; }
```

### Line 92
**Explanation:** Styles `.utility .wrap, .mv-footer .wrap, .mv-navbar > .wrap, .nav-actions, .nav-links, .actions, .section-heading, .profile-strip, .rx-row, .panel-head, .panel-row`: applies layout, color, typography, or state rules.
```css
.utility .wrap, .mv-footer .wrap, .mv-navbar > .wrap, .nav-actions, .nav-links, .actions, .section-heading, .profile-strip, .rx-row, .panel-head, .panel-row { display: flex; align-items: center; justify-content: space-between; }
```

### Line 93
**Explanation:** Styles `.utility .wrap`: applies layout, color, typography, or state rules.
```css
.utility .wrap { min-height: 31px; }
```

### Line 94
**Explanation:** Styles `.utility i`: applies layout, color, typography, or state rules.
```css
.utility i { color: var(--mv-utility-icon); margin-right: 6px; }
```

### Line 95
**Explanation:** Styles `.utility-end`: applies layout, color, typography, or state rules.
```css
.utility-end { opacity: .9; }
```

### Line 96
**Explanation:** Styles `.mv-navbar`: applies layout, color, typography, or state rules.
```css
.mv-navbar { padding: 0; background: var(--mv-nav-bg); border-bottom: 1px solid var(--mv-border); min-height: 72px; position: sticky; top: 0; z-index: 1030; }
```

### Line 97
**Explanation:** Styles `.mv-navbar > .wrap`: applies layout, color, typography, or state rules.
```css
.mv-navbar > .wrap { flex-wrap: wrap; gap: 0 12px; }
```

### Line 98
**Explanation:** Styles `.mv-navbar .brand`: applies layout, color, typography, or state rules.
```css
.mv-navbar .brand { order: 0; }
```

### Line 99
**Explanation:** Styles `.mv-navbar .navbar-collapse`: applies layout, color, typography, or state rules.
```css
.mv-navbar .navbar-collapse { order: 1; }
```

### Line 100
**Explanation:** Styles `.mv-navbar .theme-toggle`: applies layout, color, typography, or state rules.
```css
.mv-navbar .theme-toggle { order: 2; }
```

### Line 101
**Explanation:** Styles `.mv-navbar .navbar-toggler`: applies layout, color, typography, or state rules.
```css
.mv-navbar .navbar-toggler { order: 3; color: var(--mv-heading); border-color: var(--mv-border-strong); padding: 6px 10px; font-size: 20px; }
```

### Line 102
**Explanation:** Styles `.mv-navbar .navbar-toggler:focus`: applies layout, color, typography, or state rules.
```css
.mv-navbar .navbar-toggler:focus { box-shadow: var(--mv-focus); }
```

### Line 103
**Explanation:** Styles `.brand`: applies layout, color, typography, or state rules.
```css
.brand { display: flex; align-items: center; font-size: 26px; font-weight: 750; letter-spacing: -1.2px; color: var(--mv-heading) !important; padding: 0; text-decoration: none; }
```

### Line 104
**Explanation:** Styles `.brand span`: applies layout, color, typography, or state rules.
```css
.brand span { color: var(--mv-teal); margin-left: 3px; }
```

### Line 105
**Explanation:** Styles `.brand > i`: applies layout, color, typography, or state rules.
```css
.brand > i { display: grid; place-items: center; background: var(--mv-teal); color: var(--mv-on-teal); width: 36px; height: 38px; border-radius: 8px; margin-right: 10px; font-size: 22px; }
```

### Line 106
**Explanation:** Styles `.nav-links`: applies layout, color, typography, or state rules.
```css
.nav-links { gap: 6px; margin-left: clamp(16px, 3vw, 48px); }
```

### Line 107
**Explanation:** Styles `.nav-links a, .staff-link`: applies layout, color, typography, or state rules.
```css
.nav-links a, .staff-link { font-weight: 550; color: var(--mv-text); text-decoration: none; font-size: 14px; }
```

### Line 108
**Explanation:** Styles `.nav-links a`: applies layout, color, typography, or state rules.
```css
.nav-links a { position: relative; padding: 8px 12px; border-radius: var(--mv-radius-sm); transition: background-color .15s ease, color .15s ease; }
```

### Line 109
**Explanation:** Styles `.nav-links a:hover, .nav-links a.current`: applies layout, color, typography, or state rules.
```css
.nav-links a:hover, .nav-links a.current { color: var(--mv-teal); background: var(--mv-teal-soft); }
```

### Line 110
**Explanation:** Styles `.nav-links a.current::after`: applies layout, color, typography, or state rules.
```css
.nav-links a.current::after { content: ""; position: absolute; left: 12px; right: 12px; bottom: -15px; height: 2px; background: var(--mv-teal); border-radius: 2px; }
```

### Line 111
**Explanation:** Styles `.staff-link:hover`: applies layout, color, typography, or state rules.
```css
.staff-link:hover { color: var(--mv-teal); }
```

### Line 112
**Explanation:** Styles `.nav-actions`: applies layout, color, typography, or state rules.
```css
.nav-actions { gap: 18px; margin-left: auto; }
```

### Line 113
**Explanation:** Styles `.nav-actions form`: applies layout, color, typography, or state rules.
```css
.nav-actions form { margin: 0; }
```

### Line 114
**Explanation:** Styles `.staff-link i, .btn i:first-child`: applies layout, color, typography, or state rules.
```css
.staff-link i, .btn i:first-child { margin-right: 5px; }
```

### Line 115
**Explanation:** Styles `.theme-toggle`: applies layout, color, typography, or state rules.
```css
.theme-toggle { display: inline-grid; place-items: center; width: 38px; height: 38px; margin-left: 14px; padding: 0; border: 1px solid var(--mv-border-strong); border-radius: var(--mv-radius-sm); background: var(--mv-surface); color: var(--mv-heading); font-size: 16px; cursor: pointer; transition: background-color .15s ease, border-color .15s ease, color .15s ease; }
```

### Line 116
**Explanation:** Styles `.theme-toggle:hover`: applies layout, color, typography, or state rules.
```css
.theme-toggle:hover { background: var(--mv-teal-soft); border-color: var(--mv-teal); color: var(--mv-teal); }
```

### Line 117
**Explanation:** Styles `.theme-toggle .bi`: applies layout, color, typography, or state rules.
```css
.theme-toggle .bi { margin: 0 !important; line-height: 1; }
```

### Line 118
**Explanation:** Styles `.theme-toggle .icon-moon, [data-bs-theme="dark"] .theme-toggle .icon-sun`: applies layout, color, typography, or state rules.
```css
.theme-toggle .icon-moon, [data-bs-theme="dark"] .theme-toggle .icon-sun { display: none; }
```

### Line 119
**Explanation:** Styles `[data-bs-theme="dark"] .theme-toggle .icon-moon`: applies layout, color, typography, or state rules.
```css
[data-bs-theme="dark"] .theme-toggle .icon-moon { display: inline-block; color: var(--mv-blue); }
```

### Line 120
**Explanation:** Styles `.theme-toggle .icon-sun`: applies layout, color, typography, or state rules.
```css
.theme-toggle .icon-sun { color: var(--mv-warning); }
```

### Line 121
**Explanation:** Styles `.role-badge`: applies layout, color, typography, or state rules.
```css
.role-badge { display: inline-flex; align-items: center; gap: 4px; border-radius: 4px; font-size: 12px; font-weight: 600; padding: 3px 8px; background: var(--mv-teal-soft); color: var(--mv-teal-hover); text-transform: capitalize; }
```

### Line 122
**Explanation:** Styles `.role-doctor`: applies layout, color, typography, or state rules.
```css
.role-doctor { background: var(--mv-blue-soft); color: var(--mv-info-text); }
```

### Line 123
**Explanation:** Styles `.role-auditor`: applies layout, color, typography, or state rules.
```css
.role-auditor { background: var(--mv-warning-soft); color: var(--mv-warning-text); }
```

### Line 124
**Explanation:** Styles `.role-patient`: applies layout, color, typography, or state rules.
```css
.role-patient { background: var(--mv-success-soft); color: var(--mv-success); }
```

### Line 125
**Explanation:** Styles `.role-staff`: applies layout, color, typography, or state rules.
```css
.role-staff { background: var(--mv-neutral-soft); color: var(--mv-neutral-text); }
```

### Line 126
**Explanation:** Blank separator line for readability.
```css

```

### Line 127
**Explanation:** Section comment: 5. Buttons
```css
/* 5. Buttons */
```

### Line 128
**Explanation:** Styles `.btn`: applies layout, color, typography, or state rules.
```css
.btn { font-weight: 600; border-radius: var(--mv-radius-sm); font-size: 14px; padding: 9px 16px; line-height: 1.4; transition: background-color .15s ease, border-color .15s ease, color .15s ease, box-shadow .15s ease, transform .1s ease; }
```

### Line 129
**Explanation:** Styles `.btn:active`: applies layout, color, typography, or state rules.
```css
.btn:active { transform: translateY(1px); }
```

### Line 130
**Explanation:** Styles `.btn-sm`: applies layout, color, typography, or state rules.
```css
.btn-sm { font-size: 13px; padding: 6px 12px; }
```

### Line 131
**Explanation:** Styles `.btn.rounded-pill, .rounded-4, .modal-content`: applies layout, color, typography, or state rules.
```css
.btn.rounded-pill, .rounded-4, .modal-content { border-radius: var(--mv-radius) !important; }
```

### Line 132
**Explanation:** Styles `.btn-gradient, .btn-primary`: applies layout, color, typography, or state rules.
```css
.btn-gradient, .btn-primary { --bs-btn-color: var(--mv-on-teal); --bs-btn-bg: var(--mv-teal); --bs-btn-border-color: var(--mv-teal); --bs-btn-hover-color: var(--mv-on-teal); --bs-btn-hover-bg: var(--mv-teal-hover); --bs-btn-hover-border-color: var(--mv-teal-hover); --bs-btn-active-color: var(--mv-on-teal); --bs-btn-active-bg: var(--mv-teal-hover); --bs-btn-active-border-color: var(--mv-teal-hover); --bs-btn-disabled-color: var(--mv-on-teal); --bs-btn-disabled-bg: var(--mv-teal); --bs-btn-disabled-border-color: var(--mv-teal); background: var(--mv-teal); color: var(--mv-on-teal); border: 1px solid var(--mv-teal); box-shadow: var(--mv-shadow-sm); }
```

### Line 133
**Explanation:** Styles `.btn-gradient:hover, .btn-primary:hover, .btn-gradient:focus-visible`: applies layout, color, typography, or state rules.
```css
.btn-gradient:hover, .btn-primary:hover, .btn-gradient:focus-visible { background: var(--mv-teal-hover); border-color: var(--mv-teal-hover); color: var(--mv-on-teal); box-shadow: var(--mv-shadow-md); }
```

### Line 134
**Explanation:** Styles `.btn-surface, .btn-outline-primary, .btn-outline-secondary, .btn-light`: applies layout, color, typography, or state rules.
```css
.btn-surface, .btn-outline-primary, .btn-outline-secondary, .btn-light { --bs-btn-color: var(--mv-heading); --bs-btn-bg: var(--mv-surface); --bs-btn-border-color: var(--mv-border-strong); --bs-btn-hover-color: var(--mv-heading); --bs-btn-hover-bg: var(--mv-teal-soft); --bs-btn-hover-border-color: var(--mv-teal); --bs-btn-active-color: var(--mv-heading); --bs-btn-active-bg: var(--mv-teal-soft); --bs-btn-active-border-color: var(--mv-teal); background: var(--mv-surface); border: 1px solid var(--mv-border-strong); color: var(--mv-heading); }
```

### Line 135
**Explanation:** Styles `.btn-surface:hover, .btn-outline-primary:hover, .btn-outline-secondary:hover, .btn-light:hover`: applies layout, color, typography, or state rules.
```css
.btn-surface:hover, .btn-outline-primary:hover, .btn-outline-secondary:hover, .btn-light:hover { background: var(--mv-teal-soft); color: var(--mv-heading); border-color: var(--mv-teal); }
```

### Line 136
**Explanation:** Styles `.btn-outline-primary`: applies layout, color, typography, or state rules.
```css
.btn-outline-primary { color: var(--mv-teal); border-color: var(--mv-teal-soft-border); }
```

### Line 137
**Explanation:** Styles `.btn-success`: applies layout, color, typography, or state rules.
```css
.btn-success { --bs-btn-bg: var(--mv-emerald); --bs-btn-border-color: var(--mv-emerald); --bs-btn-color: #fff; --bs-btn-hover-bg: var(--mv-success); --bs-btn-hover-border-color: var(--mv-success); --bs-btn-hover-color: #fff; --bs-btn-active-bg: var(--mv-success); --bs-btn-active-border-color: var(--mv-success); }
```

### Line 138
**Explanation:** Styles `.btn-danger`: applies layout, color, typography, or state rules.
```css
.btn-danger { --bs-btn-bg: var(--mv-danger); --bs-btn-border-color: var(--mv-danger); --bs-btn-color: #fff; --bs-btn-hover-bg: #a94444; --bs-btn-hover-border-color: #a94444; --bs-btn-hover-color: #fff; --bs-btn-active-bg: #a94444; --bs-btn-active-border-color: #a94444; }
```

### Line 139
**Explanation:** Styles `[data-bs-theme="dark"] .btn-success, [data-bs-theme="dark"] .btn-danger`: applies layout, color, typography, or state rules.
```css
[data-bs-theme="dark"] .btn-success, [data-bs-theme="dark"] .btn-danger { --bs-btn-color: #0b1a24; --bs-btn-hover-color: #0b1a24; }
```

### Line 140
**Explanation:** Styles `[data-bs-theme="dark"] .btn-danger`: applies layout, color, typography, or state rules.
```css
[data-bs-theme="dark"] .btn-danger { --bs-btn-hover-bg: #ee9393; --bs-btn-hover-border-color: #ee9393; }
```

### Line 141
**Explanation:** Styles `[data-bs-theme="dark"] .btn-success`: applies layout, color, typography, or state rules.
```css
[data-bs-theme="dark"] .btn-success { --bs-btn-hover-bg: #6cc79c; --bs-btn-hover-border-color: #6cc79c; }
```

### Line 142
**Explanation:** Styles `.btn-outline-danger`: applies layout, color, typography, or state rules.
```css
.btn-outline-danger { --bs-btn-color: var(--mv-danger-text); --bs-btn-border-color: var(--bs-danger-border-subtle); --bs-btn-bg: transparent; --bs-btn-hover-color: var(--mv-danger-text); --bs-btn-hover-bg: var(--mv-danger-soft); --bs-btn-hover-border-color: var(--mv-danger); --bs-btn-active-color: var(--mv-danger-text); --bs-btn-active-bg: var(--mv-danger-soft); --bs-btn-active-border-color: var(--mv-danger); }
```

### Line 143
**Explanation:** Styles `.btn-outline-warning`: applies layout, color, typography, or state rules.
```css
.btn-outline-warning { --bs-btn-color: var(--mv-warning-text); --bs-btn-border-color: var(--bs-warning-border-subtle); --bs-btn-bg: transparent; --bs-btn-hover-color: var(--mv-warning-text); --bs-btn-hover-bg: var(--mv-warning-soft); --bs-btn-hover-border-color: var(--mv-warning); --bs-btn-active-color: var(--mv-warning-text); --bs-btn-active-bg: var(--mv-warning-soft); --bs-btn-active-border-color: var(--mv-warning); }
```

### Line 144
**Explanation:** Styles `.btn-link`: applies layout, color, typography, or state rules.
```css
.btn-link { --bs-btn-color: var(--bs-link-color); --bs-btn-hover-color: var(--bs-link-hover-color); --bs-btn-active-color: var(--bs-link-hover-color); }
```

### Line 145
**Explanation:** Styles `.btn-close`: applies layout, color, typography, or state rules.
```css
.btn-close { filter: var(--mv-close-filter); }
```

### Line 146
**Explanation:** Styles `.toast-body .btn-close, .btn-close-white`: applies layout, color, typography, or state rules.
```css
.toast-body .btn-close, .btn-close-white { filter: var(--mv-close-filter) !important; }
```

### Line 147
**Explanation:** Blank separator line for readability.
```css

```

### Line 148
**Explanation:** Section comment: 6. Landing page
```css
/* 6. Landing page */
```

### Line 149
**Explanation:** Styles `.landing`: applies layout, color, typography, or state rules.
```css
.landing { background: var(--mv-surface); }
```

### Line 150
**Explanation:** Styles `.intro`: applies layout, color, typography, or state rules.
```css
.intro { background: linear-gradient(180deg, var(--mv-blue-soft) 0%, var(--mv-teal-soft) 100%); border-bottom: 1px solid var(--mv-border); }
```

### Line 151
**Explanation:** Styles `[data-bs-theme="dark"] .intro`: applies layout, color, typography, or state rules.
```css
[data-bs-theme="dark"] .intro { background: linear-gradient(180deg, #132332 0%, #12232e 100%); }
```

### Line 152
**Explanation:** Styles `.intro-grid`: applies layout, color, typography, or state rules.
```css
.intro-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6.5%; align-items: center; padding-block: clamp(40px, 4.7vw, 76px); }
```

### Line 153
**Explanation:** Styles `.eyebrow`: applies layout, color, typography, or state rules.
```css
.eyebrow { display: inline-flex; align-items: center; gap: 6px; color: var(--mv-teal); font-weight: 750; letter-spacing: 1.6px; font-size: 11px; line-height: 1.5; text-transform: uppercase; }
```

### Line 154
**Explanation:** Styles `.intro .eyebrow`: applies layout, color, typography, or state rules.
```css
.intro .eyebrow { background: var(--mv-surface); border: 1px solid var(--mv-teal-soft-border); padding: 5px 10px; border-radius: 5px; letter-spacing: 1.4px; font-size: 10.5px; }
```

### Line 155
**Explanation:** Styles `.intro h1`: applies layout, color, typography, or state rules.
```css
.intro h1 { font-size: clamp(40px, 4.35vw, 66px); line-height: 1.075; letter-spacing: -.05em; font-weight: 700; margin: 21px 0 18px; }
```

### Line 156
**Explanation:** Styles `.intro h1 em`: applies layout, color, typography, or state rules.
```css
.intro h1 em { color: var(--mv-teal); font-style: normal; }
```

### Line 157
**Explanation:** Styles `.intro-copy > p`: applies layout, color, typography, or state rules.
```css
.intro-copy > p { max-width: 485px; font-size: clamp(16px, 1.22vw, 19px); line-height: 1.65; color: var(--mv-muted); margin: 0; }
```

### Line 158
**Explanation:** Styles `.actions`: applies layout, color, typography, or state rules.
```css
.actions { justify-content: flex-start; gap: 12px; margin: 26px 0 17px; }
```

### Line 159
**Explanation:** Styles `.actions .btn`: applies layout, color, typography, or state rules.
```css
.actions .btn { padding: 12px 19px; }
```

### Line 160
**Explanation:** Styles `.actions .bi-arrow-right, .nav-actions .bi-arrow-right`: applies layout, color, typography, or state rules.
```css
.actions .bi-arrow-right, .nav-actions .bi-arrow-right { margin-left: 9px; }
```

### Line 161
**Explanation:** Styles `.signup-line`: applies layout, color, typography, or state rules.
```css
.signup-line { font-size: 13px; color: var(--mv-muted); }
```

### Line 162
**Explanation:** Styles `.signup-line a, .security a`: applies layout, color, typography, or state rules.
```css
.signup-line a, .security a { font-weight: 600; text-decoration: none; }
```

### Line 163
**Explanation:** Styles `.signup-line i`: applies layout, color, typography, or state rules.
```css
.signup-line i { font-size: 11px; }
```

### Line 164
**Explanation:** Styles `.consult`: applies layout, color, typography, or state rules.
```css
.consult { position: relative; margin: 0; align-self: stretch; min-height: 340px; border-radius: 10px; overflow: hidden; background: var(--mv-surface-3); box-shadow: var(--mv-shadow-md); }
```

### Line 165
**Explanation:** Styles `.consult > img`: applies layout, color, typography, or state rules.
```css
.consult > img { width: 100%; height: 100%; position: absolute; inset: 0; object-fit: cover; object-position: center 40%; }
```

### Line 166
**Explanation:** Styles `.consult figcaption`: applies layout, color, typography, or state rules.
```css
.consult figcaption { position: absolute; left: 20px; bottom: 18px; background: var(--mv-surface); border: 1px solid var(--mv-border); box-shadow: var(--mv-shadow-md); padding: 11px 17px 11px 11px; border-radius: 7px; display: flex; align-items: center; gap: 11px; }
```

### Line 167
**Explanation:** Styles `.tile`: applies layout, color, typography, or state rules.
```css
.tile { display: inline-grid; place-items: center; width: 44px; height: 44px; border-radius: 7px; background: var(--mv-teal-soft); color: var(--mv-teal); font-size: 22px; }
```

### Line 168
**Explanation:** Styles `.consult b, .trust b`: applies layout, color, typography, or state rules.
```css
.consult b, .trust b { display: block; font-size: 14px; color: var(--mv-heading); }
```

### Line 169
**Explanation:** Styles `.consult small, .trust small`: applies layout, color, typography, or state rules.
```css
.consult small, .trust small { display: block; color: var(--mv-muted); font-size: 12px; margin-top: 2px; }
```

### Line 170
**Explanation:** Styles `.trust`: applies layout, color, typography, or state rules.
```css
.trust { background: var(--mv-surface); border-bottom: 1px solid var(--mv-border); }
```

### Line 171
**Explanation:** Styles `.trust-grid`: applies layout, color, typography, or state rules.
```css
.trust-grid { display: grid; grid-template-columns: repeat(3, 1fr); padding-block: 23px; }
```

### Line 172
**Explanation:** Styles `.trust-grid > div`: applies layout, color, typography, or state rules.
```css
.trust-grid > div { display: flex; align-items: center; gap: 15px; justify-content: center; border-right: 1px solid var(--mv-border); }
```

### Line 173
**Explanation:** Styles `.trust-grid > div:first-child`: applies layout, color, typography, or state rules.
```css
.trust-grid > div:first-child { justify-content: flex-start; }
```

### Line 174
**Explanation:** Styles `.trust-grid > div:last-child`: applies layout, color, typography, or state rules.
```css
.trust-grid > div:last-child { border: 0; }
```

### Line 175
**Explanation:** Styles `.trust-grid > div > i`: applies layout, color, typography, or state rules.
```css
.trust-grid > div > i { font-size: 24px; line-height: 1; color: var(--mv-teal); }
```

### Line 176
**Explanation:** Styles `.trust-grid > div:nth-child(2) > i`: applies layout, color, typography, or state rules.
```css
.trust-grid > div:nth-child(2) > i { color: var(--mv-blue); }
```

### Line 177
**Explanation:** Styles `.trust-grid > div:nth-child(3) > i`: applies layout, color, typography, or state rules.
```css
.trust-grid > div:nth-child(3) > i { color: var(--mv-emerald); }
```

### Line 178
**Explanation:** Styles `.features`: applies layout, color, typography, or state rules.
```css
.features { padding-block: 44px 52px; }
```

### Line 179
**Explanation:** Styles `.section-heading`: applies layout, color, typography, or state rules.
```css
.section-heading { align-items: flex-end; margin-bottom: 24px; }
```

### Line 180
**Explanation:** Styles `.features h2, .security h2`: applies layout, color, typography, or state rules.
```css
.features h2, .security h2 { font-size: clamp(28px, 2.5vw, 40px); font-weight: 680; line-height: 1.2; margin: 8px 0 0; }
```

### Line 181
**Explanation:** Styles `.section-heading p, .feature p, .security p`: applies layout, color, typography, or state rules.
```css
.section-heading p, .feature p, .security p { color: var(--mv-muted); font-size: 14px; line-height: 1.6; margin: 0; }
```

### Line 182
**Explanation:** Styles `.feature-grid`: applies layout, color, typography, or state rules.
```css
.feature-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
```

### Line 183
**Explanation:** Styles `.feature`: applies layout, color, typography, or state rules.
```css
.feature { position: relative; border: 1px solid var(--mv-border); border-radius: var(--mv-radius); padding: 22px; color: var(--mv-heading); text-decoration: none; background: var(--mv-surface); transition: border-color .2s ease, box-shadow .2s ease, transform .2s ease; }
```

### Line 184
**Explanation:** Styles `.feature:hover`: applies layout, color, typography, or state rules.
```css
.feature:hover { border-color: var(--mv-teal-soft-border); box-shadow: var(--mv-shadow-md); transform: translateY(-2px); color: var(--mv-heading); }
```

### Line 185
**Explanation:** Styles `.feature:nth-child(2) .tile`: applies layout, color, typography, or state rules.
```css
.feature:nth-child(2) .tile { background: var(--mv-blue-soft); color: var(--mv-blue); }
```

### Line 186
**Explanation:** Styles `.feature:nth-child(3) .tile`: applies layout, color, typography, or state rules.
```css
.feature:nth-child(3) .tile { background: var(--mv-success-soft); color: var(--mv-emerald); }
```

### Line 187
**Explanation:** Styles `.feature:nth-child(4) .tile`: applies layout, color, typography, or state rules.
```css
.feature:nth-child(4) .tile { background: var(--mv-neutral-soft); color: var(--mv-heading); }
```

### Line 188
**Explanation:** Styles `.feature-top`: applies layout, color, typography, or state rules.
```css
.feature-top { display: flex; align-items: center; justify-content: space-between; }
```

### Line 189
**Explanation:** Styles `.feature-top > span`: applies layout, color, typography, or state rules.
```css
.feature-top > span { font: 12px ui-monospace, SFMono-Regular, Menlo, monospace; color: var(--mv-subtle); }
```

### Line 190
**Explanation:** Styles `.feature h3`: applies layout, color, typography, or state rules.
```css
.feature h3 { font-size: 19px; font-weight: 650; margin: 17px 0 8px; }
```

### Line 191
**Explanation:** Styles `.feature-arrow`: applies layout, color, typography, or state rules.
```css
.feature-arrow { display: block; margin-top: 15px; color: var(--mv-teal); transition: transform .2s ease; }
```

### Line 192
**Explanation:** Styles `.feature:hover .feature-arrow`: applies layout, color, typography, or state rules.
```css
.feature:hover .feature-arrow { transform: translate(2px, -2px); }
```

### Line 193
**Explanation:** Styles `.security`: applies layout, color, typography, or state rules.
```css
.security { display: grid; grid-template-columns: 1fr 1fr; gap: 10%; padding-block: 36px 55px; border-top: 1px solid var(--mv-border); align-items: center; }
```

### Line 194
**Explanation:** Styles `.security p`: applies layout, color, typography, or state rules.
```css
.security p { margin: 14px 0; }
```

### Line 195
**Explanation:** Blank separator line for readability.
```css

```

### Line 196
**Explanation:** Section comment: 7. Cards, panels, stats
```css
/* 7. Cards, panels, stats */
```

### Line 197
**Explanation:** Styles `.overview-panel, .mv-card, .stat-card`: applies layout, color, typography, or state rules.
```css
.overview-panel, .mv-card, .stat-card { background: var(--mv-surface); border: 1px solid var(--mv-border); border-radius: var(--mv-radius); min-width: 0; color: var(--mv-text); box-shadow: var(--mv-shadow-sm); }
```

### Line 198
**Explanation:** Styles `.panel-head, .panel-row`: applies layout, color, typography, or state rules.
```css
.panel-head, .panel-row { padding: 12px 20px; }
```

### Line 199
**Explanation:** Styles `.panel-head`: applies layout, color, typography, or state rules.
```css
.panel-head { background: var(--mv-teal-soft); border-radius: var(--mv-radius) var(--mv-radius) 0 0; color: var(--mv-heading); }
```

### Line 200
**Explanation:** Styles `.panel-head small`: applies layout, color, typography, or state rules.
```css
.panel-head small { color: var(--mv-muted); }
```

### Line 201
**Explanation:** Styles `.panel-row`: applies layout, color, typography, or state rules.
```css
.panel-row { border-top: 1px solid var(--mv-border); font-size: 14px; }
```

### Line 202
**Explanation:** Styles `.panel-row strong`: applies layout, color, typography, or state rules.
```css
.panel-row strong { color: var(--mv-heading); }
```

### Line 203
**Explanation:** Styles `.panel-head i`: applies layout, color, typography, or state rules.
```css
.panel-head i { color: var(--mv-teal); margin-right: 6px; }
```

### Line 204
**Explanation:** Styles `.mv-card-header, .rx-row`: applies layout, color, typography, or state rules.
```css
.mv-card-header, .rx-row { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 14px; padding: 18px 22px; border-bottom: 1px solid var(--mv-border); }
```

### Line 205
**Explanation:** Styles `.mv-card-header h2`: applies layout, color, typography, or state rules.
```css
.mv-card-header h2 { font-size: 18px; font-weight: 650; margin: 0; }
```

### Line 206
**Explanation:** Styles `.mv-card-body`: applies layout, color, typography, or state rules.
```css
.mv-card-body { padding: 22px; }
```

### Line 207
**Explanation:** Styles `.rx-row:last-child`: applies layout, color, typography, or state rules.
```css
.rx-row:last-child { border: 0; }
```

### Line 208
**Explanation:** Styles `.mv-card-header a, .rx-row a`: applies layout, color, typography, or state rules.
```css
.mv-card-header a, .rx-row a { font-size: 14px; }
```

### Line 209
**Explanation:** Styles `.stat-card`: applies layout, color, typography, or state rules.
```css
.stat-card { --stat-accent: var(--mv-teal); --stat-soft: var(--mv-teal-soft); position: relative; overflow: hidden; padding: 20px; color: var(--mv-heading); transition: border-color .2s ease, box-shadow .2s ease, transform .2s ease; }
```

### Line 210
**Explanation:** Styles `.stat-card::before`: applies layout, color, typography, or state rules.
```css
.stat-card::before { content: ""; position: absolute; inset: 0 0 auto 0; height: 3px; background: var(--stat-accent); }
```

### Line 211
**Explanation:** Styles `a.stat-card:hover`: applies layout, color, typography, or state rules.
```css
a.stat-card:hover { border-color: var(--mv-teal-soft-border); box-shadow: var(--mv-shadow-md); transform: translateY(-2px); color: var(--mv-heading); }
```

### Line 212
**Explanation:** Styles `.stat-value`: applies layout, color, typography, or state rules.
```css
.stat-value { font-size: 30px; font-weight: 700; color: var(--mv-heading); line-height: 1.15; }
```

### Line 213
**Explanation:** Styles `.stat-label, .rx-row small`: applies layout, color, typography, or state rules.
```css
.stat-label, .rx-row small { font-size: 13px; color: var(--mv-muted); }
```

### Line 214
**Explanation:** Styles `.stat-icon`: applies layout, color, typography, or state rules.
```css
.stat-icon { display: inline-grid; place-items: center; width: 40px; height: 40px; border-radius: var(--mv-radius-sm); font-size: 19px; color: var(--stat-accent, var(--mv-teal)); background: var(--stat-soft, var(--mv-teal-soft)); }
```

### Line 215
**Explanation:** Styles `.stat-cyan`: applies layout, color, typography, or state rules.
```css
.stat-cyan { --stat-accent: var(--mv-teal); --stat-soft: var(--mv-teal-soft); }
```

### Line 216
**Explanation:** Styles `.stat-indigo`: applies layout, color, typography, or state rules.
```css
.stat-indigo { --stat-accent: var(--mv-blue); --stat-soft: var(--mv-blue-soft); }
```

### Line 217
**Explanation:** Styles `.stat-green`: applies layout, color, typography, or state rules.
```css
.stat-green { --stat-accent: var(--mv-emerald); --stat-soft: var(--mv-success-soft); }
```

### Line 218
**Explanation:** Styles `.stat-amber`: applies layout, color, typography, or state rules.
```css
.stat-amber { --stat-accent: var(--mv-warning); --stat-soft: var(--mv-warning-soft); }
```

### Line 219
**Explanation:** Styles `.stat-pink`: applies layout, color, typography, or state rules.
```css
.stat-pink { --stat-accent: var(--mv-danger); --stat-soft: var(--mv-danger-soft); }
```

### Line 220
**Explanation:** Styles `.portal-stats .col-sm-4:nth-child(2) .stat-card`: applies layout, color, typography, or state rules.
```css
.portal-stats .col-sm-4:nth-child(2) .stat-card { --stat-accent: var(--mv-blue); --stat-soft: var(--mv-blue-soft); }
```

### Line 221
**Explanation:** Styles `.portal-stats .col-sm-4:nth-child(3) .stat-card`: applies layout, color, typography, or state rules.
```css
.portal-stats .col-sm-4:nth-child(3) .stat-card { --stat-accent: var(--mv-subtle); --stat-soft: var(--mv-neutral-soft); }
```

### Line 222
**Explanation:** Blank separator line for readability.
```css

```

### Line 223
**Explanation:** Section comment: 8. Tables
```css
/* 8. Tables */
```

### Line 224
**Explanation:** Styles `.table-responsive`: applies layout, color, typography, or state rules.
```css
.table-responsive { max-width: 100%; }
```

### Line 225
**Explanation:** Styles `.table`: applies layout, color, typography, or state rules.
```css
.table { --bs-table-bg: transparent; --bs-table-color: var(--mv-text); --bs-table-border-color: var(--mv-border); --bs-table-striped-bg: var(--mv-surface-2); --bs-table-striped-color: var(--mv-text); --bs-table-hover-bg: var(--mv-row-hover); --bs-table-hover-color: var(--mv-text); --bs-table-active-bg: var(--mv-row-hover); --bs-table-active-color: var(--mv-text); color: var(--mv-text); border-color: var(--mv-border); }
```

### Line 226
**Explanation:** Styles `.mv-table`: applies layout, color, typography, or state rules.
```css
.mv-table { margin: 0; font-size: 14px; }
```

### Line 227
**Explanation:** Styles `.mv-table thead th`: applies layout, color, typography, or state rules.
```css
.mv-table thead th { background: var(--mv-table-head); font-size: 11.5px; color: var(--mv-muted); font-weight: 650; text-transform: uppercase; letter-spacing: .04em; border-bottom: 1px solid var(--mv-border); }
```

### Line 228
**Explanation:** Styles `.mv-table td, .mv-table th`: applies layout, color, typography, or state rules.
```css
.mv-table td, .mv-table th { padding: 12px 16px; vertical-align: middle; }
```

### Line 229
**Explanation:** Styles `.mv-table tbody tr`: applies layout, color, typography, or state rules.
```css
.mv-table tbody tr { transition: background-color .12s ease; }
```

### Line 230
**Explanation:** Styles `.mv-table tbody tr:hover > *`: applies layout, color, typography, or state rules.
```css
.mv-table tbody tr:hover > * { background: var(--mv-row-hover); }
```

### Line 231
**Explanation:** Styles `.mrn, .mono, code`: applies layout, color, typography, or state rules.
```css
.mrn, .mono, code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; color: var(--mv-heading); }
```

### Line 232
**Explanation:** Styles `code`: applies layout, color, typography, or state rules.
```css
code { background: var(--mv-surface-2); padding: 1px 5px; border-radius: 4px; font-size: .875em; }
```

### Line 233
**Explanation:** Blank separator line for readability.
```css

```

### Line 234
**Explanation:** Section comment: 9. Avatars, chips, badges, tabs
```css
/* 9. Avatars, chips, badges, tabs */
```

### Line 235
**Explanation:** Styles `.avatar, .feature-dot, .feature-icon`: applies layout, color, typography, or state rules.
```css
.avatar, .feature-dot, .feature-icon { display: inline-grid; place-items: center; width: 32px; height: 32px; flex-shrink: 0; background: var(--mv-teal-soft); color: var(--mv-teal); border-radius: var(--mv-radius-sm); font-weight: 700; }
```

### Line 236
**Explanation:** Styles `.feature-icon.stat-green`: applies layout, color, typography, or state rules.
```css
.feature-icon.stat-green { background: var(--mv-success-soft); color: var(--mv-emerald); }
```

### Line 237
**Explanation:** Styles `.chip, .filter-chip .count`: applies layout, color, typography, or state rules.
```css
.chip, .filter-chip .count { display: inline-flex; align-items: center; gap: 4px; border-radius: 4px; font-size: 12px; font-weight: 600; padding: 3px 7px; background: var(--mv-teal-soft); color: var(--mv-teal-hover); text-transform: capitalize; }
```

### Line 238
**Explanation:** Styles `.chip-ok, .chip-active, .chip-approved, .chip-success`: applies layout, color, typography, or state rules.
```css
.chip-ok, .chip-active, .chip-approved, .chip-success { background: var(--mv-success-soft); color: var(--mv-success); }
```

### Line 239
**Explanation:** Styles `.chip-failed, .chip-denied, .chip-declined, .chip-deleted, .chip-stopped`: applies layout, color, typography, or state rules.
```css
.chip-failed, .chip-denied, .chip-declined, .chip-deleted, .chip-stopped { background: var(--mv-danger-soft); color: var(--mv-danger-text); }
```

### Line 240
**Explanation:** Styles `.chip-pending, .chip-rejected`: applies layout, color, typography, or state rules.
```css
.chip-pending, .chip-rejected { background: var(--mv-warning-soft); color: var(--mv-warning-text); }
```

### Line 241
**Explanation:** Styles `.chip-blocked, .chip-disabled`: applies layout, color, typography, or state rules.
```css
.chip-blocked, .chip-disabled { background: var(--mv-neutral-soft); color: var(--mv-neutral-text); }
```

### Line 242
**Explanation:** Styles `.chip-version, .chip-type`: applies layout, color, typography, or state rules.
```css
.chip-version, .chip-type { background: var(--mv-blue-soft); color: var(--mv-info-text); text-transform: none; }
```

### Line 243
**Explanation:** Styles `.chip-you`: applies layout, color, typography, or state rules.
```css
.chip-you { background: var(--mv-neutral-soft); color: var(--mv-heading); }
```

### Line 244
**Explanation:** Styles `.badge`: applies layout, color, typography, or state rules.
```css
.badge { --bs-badge-color: var(--mv-heading); }
```

### Line 245
**Explanation:** Styles `.text-bg-light`: applies layout, color, typography, or state rules.
```css
.text-bg-light { background-color: var(--mv-surface) !important; color: var(--mv-heading) !important; border: 1px solid var(--mv-border); }
```

### Line 246
**Explanation:** Styles `.hero .text-bg-light, .auth-side .text-bg-light, .auth-side .text-bg-light.text-primary`: applies layout, color, typography, or state rules.
```css
.hero .text-bg-light, .auth-side .text-bg-light, .auth-side .text-bg-light.text-primary { background-color: rgba(255, 255, 255, .12) !important; color: #fff !important; border-color: rgba(255, 255, 255, .22); }
```

### Line 247
**Explanation:** Styles `.filter-chip, .mv-tabs .nav-link, .portal-tabs a`: applies layout, color, typography, or state rules.
```css
.filter-chip, .mv-tabs .nav-link, .portal-tabs a { background: var(--mv-surface); border: 1px solid var(--mv-border); border-radius: var(--mv-radius-sm); padding: 7px 12px; color: var(--mv-heading); text-decoration: none; font-weight: 550; font-size: 14px; transition: background-color .15s ease, border-color .15s ease, color .15s ease; }
```

### Line 248
**Explanation:** Styles `.filter-chip:hover, .mv-tabs .nav-link:hover, .portal-tabs a:hover`: applies layout, color, typography, or state rules.
```css
.filter-chip:hover, .mv-tabs .nav-link:hover, .portal-tabs a:hover { border-color: var(--mv-teal-soft-border); background: var(--mv-teal-soft); color: var(--mv-heading); }
```

### Line 249
**Explanation:** Styles `.filter-chip.active, .mv-tabs .nav-link.active, .portal-tabs .selected`: applies layout, color, typography, or state rules.
```css
.filter-chip.active, .mv-tabs .nav-link.active, .portal-tabs .selected { background: var(--mv-teal); border-color: var(--mv-teal); color: var(--mv-on-teal); }
```

### Line 250
**Explanation:** Styles `.filter-chip.active .count`: applies layout, color, typography, or state rules.
```css
.filter-chip.active .count { background: rgba(255, 255, 255, .2); color: inherit; }
```

### Line 251
**Explanation:** Styles `.mv-tabs .nav-link .badge`: applies layout, color, typography, or state rules.
```css
.mv-tabs .nav-link .badge { background: var(--mv-surface-3); color: var(--mv-heading); }
```

### Line 252
**Explanation:** Styles `.mv-tabs .nav-link.active .badge`: applies layout, color, typography, or state rules.
```css
.mv-tabs .nav-link.active .badge { background: rgba(255, 255, 255, .22); color: inherit; }
```

### Line 253
**Explanation:** Styles `[data-bs-theme="dark"] .mv-tabs .nav-link.active .badge, [data-bs-theme="dark"] .filter-chip.active .count`: applies layout, color, typography, or state rules.
```css
[data-bs-theme="dark"] .mv-tabs .nav-link.active .badge, [data-bs-theme="dark"] .filter-chip.active .count { background: rgba(11, 26, 36, .18); }
```

### Line 254
**Explanation:** Styles `.mv-tabs, .portal-tabs`: applies layout, color, typography, or state rules.
```css
.mv-tabs, .portal-tabs { gap: 8px; }
```

### Line 255
**Explanation:** Styles `.portal-tabs`: applies layout, color, typography, or state rules.
```css
.portal-tabs { display: flex; flex-wrap: wrap; margin: 22px 0; font-size: 14px; }
```

### Line 256
**Explanation:** Blank separator line for readability.
```css

```

### Line 257
**Explanation:** Section comment: 10. Forms
```css
/* 10. Forms */
```

### Line 258
**Explanation:** Styles `.form-label`: applies layout, color, typography, or state rules.
```css
.form-label { font-weight: 600; font-size: 14px; color: var(--mv-heading); margin-bottom: 6px; }
```

### Line 259
**Explanation:** Styles `.form-text`: applies layout, color, typography, or state rules.
```css
.form-text { color: var(--mv-muted); font-size: 12.5px; }
```

### Line 260
**Explanation:** Styles `.form-control, .form-select`: applies layout, color, typography, or state rules.
```css
.form-control, .form-select { background-color: var(--mv-input-bg); color: var(--mv-text); border-color: var(--mv-input-border); min-height: 40px; border-radius: var(--mv-radius-sm); transition: border-color .15s ease, box-shadow .15s ease, background-color .15s ease; }
```

### Line 261
**Explanation:** Styles `.form-control-sm, .form-select-sm`: applies layout, color, typography, or state rules.
```css
.form-control-sm, .form-select-sm { min-height: 32px; }
```

### Line 262
**Explanation:** Styles `.form-control:hover:not(:focus):not(:disabled), .form-select:hover:not(:focus):not(:disabled)`: applies layout, color, typography, or state rules.
```css
.form-control:hover:not(:focus):not(:disabled), .form-select:hover:not(:focus):not(:disabled) { border-color: var(--mv-border-strong); }
```

### Line 263
**Explanation:** Styles `[data-bs-theme="dark"] .form-control:hover:not(:focus):not(:disabled), [data-bs-theme="dark"] .form-select:hover:not(:focus):not(:disabled)`: applies layout, color, typography, or state rules.
```css
[data-bs-theme="dark"] .form-control:hover:not(:focus):not(:disabled), [data-bs-theme="dark"] .form-select:hover:not(:focus):not(:disabled) { border-color: #4f677c; }
```

### Line 264
**Explanation:** Styles `.form-control:focus, .form-select:focus`: applies layout, color, typography, or state rules.
```css
.form-control:focus, .form-select:focus { background-color: var(--mv-input-bg); color: var(--mv-text); border-color: var(--mv-teal); box-shadow: var(--mv-focus); }
```

### Line 265
**Explanation:** Styles `.form-control::placeholder`: applies layout, color, typography, or state rules.
```css
.form-control::placeholder { color: var(--mv-placeholder); opacity: 1; }
```

### Line 266
**Explanation:** Styles `.form-control:disabled, .form-control[readonly], .form-select:disabled`: applies layout, color, typography, or state rules.
```css
.form-control:disabled, .form-control[readonly], .form-select:disabled { background-color: var(--mv-surface-2); color: var(--mv-muted); }
```

### Line 267
**Explanation:** Styles `[data-bs-theme="dark"] .form-select`: applies layout, color, typography, or state rules.
```css
[data-bs-theme="dark"] .form-select { --bs-form-select-bg-img: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3e%3cpath fill='none' stroke='%23a7b5c3' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='m2 5 6 6 6-6'/%3e%3c/svg%3e"); }
```

### Line 268
**Explanation:** Styles `.form-select option`: applies layout, color, typography, or state rules.
```css
.form-select option { background: var(--mv-surface); color: var(--mv-text); }
```

### Line 269
**Explanation:** Styles `.form-check-input`: applies layout, color, typography, or state rules.
```css
.form-check-input { background-color: var(--mv-input-bg); border-color: var(--mv-input-border); }
```

### Line 270
**Explanation:** Styles `.form-check-input:checked`: applies layout, color, typography, or state rules.
```css
.form-check-input:checked { background-color: var(--mv-teal); border-color: var(--mv-teal); }
```

### Line 271
**Explanation:** Styles `.form-check-input:focus`: applies layout, color, typography, or state rules.
```css
.form-check-input:focus { border-color: var(--mv-teal); box-shadow: var(--mv-focus); }
```

### Line 272
**Explanation:** Styles `.input-group-text`: applies layout, color, typography, or state rules.
```css
.input-group-text { background: var(--mv-surface-2); color: var(--mv-muted); border-color: var(--mv-input-border); }
```

### Line 273
**Explanation:** Styles `.input-group:focus-within .input-group-text`: applies layout, color, typography, or state rules.
```css
.input-group:focus-within .input-group-text { border-color: var(--mv-teal); color: var(--mv-teal); }
```

### Line 274
**Explanation:** Styles `.form-control.is-invalid, .form-select.is-invalid`: applies layout, color, typography, or state rules.
```css
.form-control.is-invalid, .form-select.is-invalid { border-color: var(--mv-danger); }
```

### Line 275
**Explanation:** Styles `.form-control.is-invalid:focus, .form-select.is-invalid:focus`: applies layout, color, typography, or state rules.
```css
.form-control.is-invalid:focus, .form-select.is-invalid:focus { box-shadow: 0 0 0 3px rgba(198, 83, 83, .22); }
```

### Line 276
**Explanation:** Styles `.invalid-feedback`: applies layout, color, typography, or state rules.
```css
.invalid-feedback { color: var(--mv-danger-text); font-size: 12.5px; font-weight: 500; }
```

### Line 277
**Explanation:** Styles `.invalid-feedback::before`: applies layout, color, typography, or state rules.
```css
.invalid-feedback::before { content: "\F33A"; font-family: "bootstrap-icons"; margin-right: 5px; vertical-align: -1px; }
```

### Line 278
**Explanation:** Styles `.strength-bar`: applies layout, color, typography, or state rules.
```css
.strength-bar { height: 5px; background: var(--mv-border); border-radius: 3px; overflow: hidden; }
```

### Line 279
**Explanation:** Styles `.strength-bar span`: applies layout, color, typography, or state rules.
```css
.strength-bar span { display: block; height: 100%; transition: width .25s ease, background-color .25s ease; }
```

### Line 280
**Explanation:** Styles `.type-option`: applies layout, color, typography, or state rules.
```css
.type-option { cursor: pointer; height: 100%; }
```

### Line 281
**Explanation:** Styles `.type-card`: applies layout, color, typography, or state rules.
```css
.type-card { display: block; border: 1px solid var(--mv-border); padding: 16px; border-radius: var(--mv-radius); background: var(--mv-surface); transition: border-color .15s ease, background-color .15s ease; }
```

### Line 282
**Explanation:** Styles `.type-option:hover .type-card`: applies layout, color, typography, or state rules.
```css
.type-option:hover .type-card { border-color: var(--mv-teal-soft-border); }
```

### Line 283
**Explanation:** Styles `.type-option input:checked + .type-card`: applies layout, color, typography, or state rules.
```css
.type-option input:checked + .type-card { background: var(--mv-teal-soft); border-color: var(--mv-teal); }
```

### Line 284
**Explanation:** Styles `.type-option input:focus-visible + .type-card`: applies layout, color, typography, or state rules.
```css
.type-option input:focus-visible + .type-card { outline: 2px solid var(--mv-teal); outline-offset: 2px; }
```

### Line 285
**Explanation:** Styles `.type-icon`: applies layout, color, typography, or state rules.
```css
.type-icon { font-size: 22px; }
```

### Line 286
**Explanation:** Styles `.dropzone`: applies layout, color, typography, or state rules.
```css
.dropzone { position: relative; border: 1.5px dashed var(--mv-teal-soft-border); padding: 24px; background: var(--mv-teal-soft); text-align: center; border-radius: var(--mv-radius); color: var(--mv-text); transition: border-color .15s ease, background-color .15s ease; }
```

### Line 287
**Explanation:** Styles `.dropzone:hover, .is-dragover`: applies layout, color, typography, or state rules.
```css
.dropzone:hover, .is-dragover { border-color: var(--mv-teal); }
```

### Line 288
**Explanation:** Styles `.dropzone input[type=file]`: applies layout, color, typography, or state rules.
```css
.dropzone input[type=file] { position: absolute; inset: 0; width: 100%; opacity: 0; cursor: pointer; }
```

### Line 289
**Explanation:** Styles `.dropzone:focus-within`: applies layout, color, typography, or state rules.
```css
.dropzone:focus-within { outline: 2px solid var(--mv-teal); outline-offset: 2px; }
```

### Line 290
**Explanation:** Styles `.dropzone-preview:not(.is-visible)`: applies layout, color, typography, or state rules.
```css
.dropzone-preview:not(.is-visible) { display: none; }
```

### Line 291
**Explanation:** Styles `.dz-icon`: applies layout, color, typography, or state rules.
```css
.dz-icon { font-size: 28px; color: var(--mv-teal); display: block; margin-bottom: 6px; }
```

### Line 292
**Explanation:** Styles `.form-section + .form-section`: applies layout, color, typography, or state rules.
```css
.form-section + .form-section { margin-top: 22px; padding-top: 20px; box-shadow: inset 0 1px 0 var(--mv-border); }
```

### Line 293
**Explanation:** Styles `.form-section-title`: applies layout, color, typography, or state rules.
```css
.form-section-title { display: flex; align-items: center; gap: 8px; font-size: 12px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: var(--mv-muted); margin: 0 0 14px; }
```

### Line 294
**Explanation:** Styles `legend.form-section-title`: applies layout, color, typography, or state rules.
```css
legend.form-section-title { float: left; width: 100%; padding: 0; line-height: 1.4; }
```

### Line 295
**Explanation:** Styles `legend.form-section-title + *`: applies layout, color, typography, or state rules.
```css
legend.form-section-title + * { clear: left; }
```

### Line 296
**Explanation:** Styles `.form-section-title i`: applies layout, color, typography, or state rules.
```css
.form-section-title i { display: inline-grid; place-items: center; width: 24px; height: 24px; border-radius: 5px; background: var(--mv-teal-soft); color: var(--mv-teal); font-size: 13px; }
```

### Line 297
**Explanation:** Styles `.form-section-title.is-blue i`: applies layout, color, typography, or state rules.
```css
.form-section-title.is-blue i { background: var(--mv-blue-soft); color: var(--mv-blue); }
```

### Line 298
**Explanation:** Styles `.header-icon`: applies layout, color, typography, or state rules.
```css
.header-icon { display: inline-grid; place-items: center; width: 42px; height: 42px; border-radius: var(--mv-radius); background: var(--mv-teal-soft); color: var(--mv-teal); font-size: 20px; flex-shrink: 0; }
```

### Line 299
**Explanation:** Styles `.form-note`: applies layout, color, typography, or state rules.
```css
.form-note { display: flex; gap: 10px; align-items: flex-start; padding: 10px 12px; border-radius: var(--mv-radius-sm); background: var(--mv-blue-soft); color: var(--mv-info-text); font-size: 13px; border: 1px solid var(--mv-blue-soft-border); }
```

### Line 300
**Explanation:** Styles `.form-actions`: applies layout, color, typography, or state rules.
```css
.form-actions { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; justify-content: flex-end; margin-top: 24px; padding-top: 18px; border-top: 1px solid var(--mv-border); }
```

### Line 301
**Explanation:** Blank separator line for readability.
```css

```

### Line 302
**Explanation:** Section comment: 11. Alerts, toasts, modals
```css
/* 11. Alerts, toasts, modals */
```

### Line 303
**Explanation:** Styles `.alert`: applies layout, color, typography, or state rules.
```css
.alert { border-radius: var(--mv-radius) !important; border: 1px solid transparent; }
```

### Line 304
**Explanation:** Styles `.alert-success`: applies layout, color, typography, or state rules.
```css
.alert-success { background: var(--mv-success-soft); color: var(--mv-success); border-color: var(--bs-success-border-subtle) !important; }
```

### Line 305
**Explanation:** Styles `.alert-warning`: applies layout, color, typography, or state rules.
```css
.alert-warning { background: var(--mv-warning-soft); color: var(--mv-warning-text); border-color: var(--bs-warning-border-subtle) !important; }
```

### Line 306
**Explanation:** Styles `.alert-danger`: applies layout, color, typography, or state rules.
```css
.alert-danger { background: var(--mv-danger-soft); color: var(--mv-danger-text); border-color: var(--bs-danger-border-subtle) !important; }
```

### Line 307
**Explanation:** Styles `.alert-info`: applies layout, color, typography, or state rules.
```css
.alert-info { background: var(--mv-info-soft); color: var(--mv-info-text); border-color: var(--bs-info-border-subtle) !important; }
```

### Line 308
**Explanation:** Styles `.alert strong, .alert b`: applies layout, color, typography, or state rules.
```css
.alert strong, .alert b { color: inherit; }
```

### Line 309
**Explanation:** Styles `.toast-container`: applies layout, color, typography, or state rules.
```css
.toast-container { z-index: 1090; }
```

### Line 310
**Explanation:** Styles `.mv-toast`: applies layout, color, typography, or state rules.
```css
.mv-toast { background: var(--mv-surface); color: var(--mv-text); border: 1px solid var(--mv-border); border-left: 4px solid var(--mv-teal); border-radius: var(--mv-radius); box-shadow: var(--mv-shadow-lg); }
```

### Line 311
**Explanation:** Styles `.toast-body`: applies layout, color, typography, or state rules.
```css
.toast-body { display: flex; align-items: center; gap: 10px; padding: 12px 14px; font-size: 14px; font-weight: 500; }
```

### Line 312
**Explanation:** Styles `.toast-success`: applies layout, color, typography, or state rules.
```css
.toast-success { border-left-color: var(--mv-emerald); }
```

### Line 313
**Explanation:** Styles `.toast-success .toast-body > .bi`: applies layout, color, typography, or state rules.
```css
.toast-success .toast-body > .bi { color: var(--mv-emerald); }
```

### Line 314
**Explanation:** Styles `.toast-error`: applies layout, color, typography, or state rules.
```css
.toast-error { border-left-color: var(--mv-danger); }
```

### Line 315
**Explanation:** Styles `.toast-error .toast-body > .bi`: applies layout, color, typography, or state rules.
```css
.toast-error .toast-body > .bi { color: var(--mv-danger); }
```

### Line 316
**Explanation:** Styles `.toast-info`: applies layout, color, typography, or state rules.
```css
.toast-info { border-left-color: var(--mv-info); }
```

### Line 317
**Explanation:** Styles `.toast-info .toast-body > .bi`: applies layout, color, typography, or state rules.
```css
.toast-info .toast-body > .bi { color: var(--mv-info); }
```

### Line 318
**Explanation:** Styles `.modal-content`: applies layout, color, typography, or state rules.
```css
.modal-content { background: var(--mv-surface); color: var(--mv-text); border: 1px solid var(--mv-border) !important; box-shadow: var(--mv-shadow-lg) !important; }
```

### Line 319
**Explanation:** Styles `.modal-backdrop`: applies layout, color, typography, or state rules.
```css
.modal-backdrop { --bs-backdrop-bg: #0b1520; --bs-backdrop-opacity: .55; }
```

### Line 320
**Explanation:** Styles `.modal-title`: applies layout, color, typography, or state rules.
```css
.modal-title { color: var(--mv-heading); }
```

### Line 321
**Explanation:** Blank separator line for readability.
```css

```

### Line 322
**Explanation:** Section comment: 12. Auth, hero, misc
```css
/* 12. Auth, hero, misc */
```

### Line 323
**Explanation:** Styles `.auth-wrap`: applies layout, color, typography, or state rules.
```css
.auth-wrap { max-width: 980px; margin: auto; }
```

### Line 324
**Explanation:** Styles `.auth-side, .hero`: applies layout, color, typography, or state rules.
```css
.auth-side, .hero { background: var(--mv-structure-bg); color: var(--mv-structure-text); }
```

### Line 325
**Explanation:** Styles `.auth-side`: applies layout, color, typography, or state rules.
```css
.auth-side { background: linear-gradient(160deg, #17324d 0%, #12425a 100%); color: #fff; }
```

### Line 326
**Explanation:** Styles `[data-bs-theme="dark"] .auth-side`: applies layout, color, typography, or state rules.
```css
[data-bs-theme="dark"] .auth-side { background: linear-gradient(160deg, #152536 0%, #143340 100%); border-right: 1px solid var(--mv-border); }
```

### Line 327
**Explanation:** Styles `.auth-side h1, .hero h1, .auth-side .h1, .auth-side .h2, .hero .h3`: applies layout, color, typography, or state rules.
```css
.auth-side h1, .hero h1, .auth-side .h1, .auth-side .h2, .hero .h3 { color: #fff; }
```

### Line 328
**Explanation:** Styles `[data-bs-theme="dark"] .hero h1`: applies layout, color, typography, or state rules.
```css
[data-bs-theme="dark"] .hero h1 { color: var(--mv-heading); }
```

### Line 329
**Explanation:** Styles `.auth-side .feature-dot`: applies layout, color, typography, or state rules.
```css
.auth-side .feature-dot { background: rgba(255, 255, 255, .1); color: #8fdcd2; }
```

### Line 330
**Explanation:** Styles `.auth-side .mono`: applies layout, color, typography, or state rules.
```css
.auth-side .mono { color: #fff; }
```

### Line 331
**Explanation:** Styles `.hero`: applies layout, color, typography, or state rules.
```css
.hero { border-radius: var(--mv-radius); border: 1px solid transparent; }
```

### Line 332
**Explanation:** Styles `[data-bs-theme="dark"] .hero`: applies layout, color, typography, or state rules.
```css
[data-bs-theme="dark"] .hero { border-color: var(--mv-border); }
```

### Line 333
**Explanation:** Styles `.hero .mono`: applies layout, color, typography, or state rules.
```css
.hero .mono { color: inherit; }
```

### Line 334
**Explanation:** Styles `.hero .avatar`: applies layout, color, typography, or state rules.
```css
.hero .avatar { background: rgba(255, 255, 255, .14); color: #fff; }
```

### Line 335
**Explanation:** Styles `[data-bs-theme="dark"] .hero .avatar`: applies layout, color, typography, or state rules.
```css
[data-bs-theme="dark"] .hero .avatar { background: var(--mv-teal-soft); color: var(--mv-teal); }
```

### Line 336
**Explanation:** Styles `.empty-state`: applies layout, color, typography, or state rules.
```css
.empty-state { padding: 24px; color: var(--mv-muted); text-align: center; }
```

### Line 337
**Explanation:** Styles `.empty-state i`: applies layout, color, typography, or state rules.
```css
.empty-state i { display: block; font-size: 24px; color: var(--mv-teal); margin-bottom: 4px; }
```

### Line 338
**Explanation:** Styles `.secret-box`: applies layout, color, typography, or state rules.
```css
.secret-box { padding: 12px; background: var(--mv-teal-soft); border: 1px solid var(--mv-teal-soft-border); border-radius: var(--mv-radius-sm); overflow-wrap: anywhere; color: var(--mv-heading); }
```

### Line 339
**Explanation:** Styles `.profile-strip`: applies layout, color, typography, or state rules.
```css
.profile-strip { background: linear-gradient(90deg, var(--mv-teal-soft), var(--mv-blue-soft)); border: 1px solid var(--mv-teal-soft-border); border-radius: var(--mv-radius); padding: 24px; gap: 12px; flex-wrap: wrap; margin-bottom: 16px; color: var(--mv-text); }
```

### Line 340
**Explanation:** Styles `.profile-strip h2`: applies layout, color, typography, or state rules.
```css
.profile-strip h2 { font-size: 22px; margin: 7px 0; }
```

### Line 341
**Explanation:** Styles `.profile-strip b`: applies layout, color, typography, or state rules.
```css
.profile-strip b { color: var(--mv-heading); }
```

### Line 342
**Explanation:** Styles `.timeline-dot`: applies layout, color, typography, or state rules.
```css
.timeline-dot { display: inline-block; background: var(--mv-teal); width: 8px; height: 8px; border-radius: 50%; }
```

### Line 343
**Explanation:** Blank separator line for readability.
```css

```

### Line 344
**Explanation:** Section comment: 13. Footer
```css
/* 13. Footer */
```

### Line 345
**Explanation:** Styles `.mv-footer`: applies layout, color, typography, or state rules.
```css
.mv-footer { background: var(--mv-footer-bg); color: var(--mv-footer-text); padding: 24px 0; margin-top: auto; border-top: 1px solid var(--mv-border); }
```

### Line 346
**Explanation:** Styles `[data-bs-theme="light"] .mv-footer`: applies layout, color, typography, or state rules.
```css
[data-bs-theme="light"] .mv-footer { border-top-color: transparent; }
```

### Line 347
**Explanation:** Styles `.mv-footer small`: applies layout, color, typography, or state rules.
```css
.mv-footer small { display: block; color: var(--mv-footer-muted); font-size: 12px; margin-top: 3px; }
```

### Line 348
**Explanation:** Styles `.mv-footer a`: applies layout, color, typography, or state rules.
```css
.mv-footer a { color: #9fd8d1; font-size: 13px; }
```

### Line 349
**Explanation:** Styles `.mv-footer a:hover`: applies layout, color, typography, or state rules.
```css
.mv-footer a:hover { color: #fff; }
```

### Line 350
**Explanation:** Blank separator line for readability.
```css

```

### Line 351
**Explanation:** Section comment: 14. Responsive
```css
/* 14. Responsive */
```

### Line 352
**Explanation:** Tablet responsive breakpoint: adjusts navbar, headings, and 2-column feature grid below 992px.
```css
@media (max-width: 991.98px) {
```

### Line 353
**Explanation:** Styles `.mv-navbar`: applies layout, color, typography, or state rules.
```css
  .mv-navbar { padding: 14px 0; min-height: 64px; }
```

### Line 354
**Explanation:** Styles `.mv-navbar .theme-toggle`: applies layout, color, typography, or state rules.
```css
  .mv-navbar .theme-toggle { margin-left: auto; }
```

### Line 355
**Explanation:** Styles `.mv-navbar .navbar-collapse`: applies layout, color, typography, or state rules.
```css
  .mv-navbar .navbar-collapse { order: 4; }
```

### Line 356
**Explanation:** Styles `.nav-links, .nav-actions`: applies layout, color, typography, or state rules.
```css
  .nav-links, .nav-actions { align-items: flex-start; margin: 14px 0 0; gap: 10px; flex-wrap: wrap; }
```

### Line 357
**Explanation:** Styles `.nav-links`: applies layout, color, typography, or state rules.
```css
  .nav-links { flex-direction: column; gap: 2px; width: 100%; }
```

### Line 358
**Explanation:** Styles `.nav-links a`: applies layout, color, typography, or state rules.
```css
  .nav-links a { width: 100%; }
```

### Line 359
**Explanation:** Styles `.nav-links a.current::after`: applies layout, color, typography, or state rules.
```css
  .nav-links a.current::after { display: none; }
```

### Line 360
**Explanation:** Styles `.nav-actions`: applies layout, color, typography, or state rules.
```css
  .nav-actions { justify-content: flex-start; align-items: center; }
```

### Line 361
**Explanation:** Styles `.intro-grid`: applies layout, color, typography, or state rules.
```css
  .intro-grid { gap: 4%; }
```

### Line 362
**Explanation:** Styles `.intro h1`: applies layout, color, typography, or state rules.
```css
  .intro h1 { font-size: clamp(35px, 4.7vw, 50px); }
```

### Line 363
**Explanation:** Styles `.trust-grid > div`: applies layout, color, typography, or state rules.
```css
  .trust-grid > div { padding: 0 10px; gap: 8px; }
```

### Line 364
**Explanation:** Styles `.feature-grid`: applies layout, color, typography, or state rules.
```css
  .feature-grid { grid-template-columns: repeat(2, 1fr); }
```

### Line 365
**Explanation:** Closes the current CSS rule or media query block.
```css
}
```

### Line 366
**Explanation:** Mobile responsive breakpoint: stacks grids into 1 column and adjusts card/form spacing below 700px.
```css
@media (max-width: 700px) {
```

### Line 367
**Explanation:** Styles `.wrap`: applies layout, color, typography, or state rules.
```css
  .wrap { width: 90%; }
```

### Line 368
**Explanation:** Styles `.intro-grid, .security`: applies layout, color, typography, or state rules.
```css
  .intro-grid, .security { grid-template-columns: 1fr; gap: 28px; }
```

### Line 369
**Explanation:** Styles `.intro-grid`: applies layout, color, typography, or state rules.
```css
  .intro-grid { padding-block: 32px; }
```

### Line 370
**Explanation:** Styles `.intro h1`: applies layout, color, typography, or state rules.
```css
  .intro h1 { font-size: clamp(36px, 8.6vw, 50px); }
```

### Line 371
**Explanation:** Styles `.consult`: applies layout, color, typography, or state rules.
```css
  .consult { aspect-ratio: 1.65; min-height: 0; }
```

### Line 372
**Explanation:** Styles `.consult figcaption`: applies layout, color, typography, or state rules.
```css
  .consult figcaption { bottom: 12px; left: 12px; padding: 7px 10px; }
```

### Line 373
**Explanation:** Styles `.consult .tile`: applies layout, color, typography, or state rules.
```css
  .consult .tile { width: 34px; height: 34px; }
```

### Line 374
**Explanation:** Styles `.trust-grid`: applies layout, color, typography, or state rules.
```css
  .trust-grid { grid-template-columns: 1fr; padding: 8px 0; }
```

### Line 375
**Explanation:** Styles `.trust-grid > div, .trust-grid > div:first-child`: applies layout, color, typography, or state rules.
```css
  .trust-grid > div, .trust-grid > div:first-child { justify-content: flex-start; border: 0; padding: 9px 0; gap: 16px; }
```

### Line 376
**Explanation:** Styles `.trust small`: applies layout, color, typography, or state rules.
```css
  .trust small { display: inline; }
```

### Line 377
**Explanation:** Styles `.features`: applies layout, color, typography, or state rules.
```css
  .features { padding-block: 30px; }
```

### Line 378
**Explanation:** Styles `.section-heading`: applies layout, color, typography, or state rules.
```css
  .section-heading { align-items: start; gap: 10px; flex-direction: column; }
```

### Line 379
**Explanation:** Styles `.feature`: applies layout, color, typography, or state rules.
```css
  .feature { padding: 16px; }
```

### Line 380
**Explanation:** Styles `.feature h3`: applies layout, color, typography, or state rules.
```css
  .feature h3 { font-size: 17px; }
```

### Line 381
**Explanation:** Styles `.utility-end`: applies layout, color, typography, or state rules.
```css
  .utility-end { display: none; }
```

### Line 382
**Explanation:** Styles `.mv-card-body, .mv-card-header`: applies layout, color, typography, or state rules.
```css
  .mv-card-body, .mv-card-header { padding: 16px; }
```

### Line 383
**Explanation:** Styles `.mv-footer .wrap`: applies layout, color, typography, or state rules.
```css
  .mv-footer .wrap { gap: 16px; }
```

### Line 384
**Explanation:** Styles `.portal-tabs`: applies layout, color, typography, or state rules.
```css
  .portal-tabs { gap: 5px; }
```

### Line 385
**Explanation:** Styles `.actions`: applies layout, color, typography, or state rules.
```css
  .actions { gap: 8px; }
```

### Line 386
**Explanation:** Styles `.mv-card-header form`: applies layout, color, typography, or state rules.
```css
  .mv-card-header form { min-width: 0; flex-wrap: wrap; }
```

### Line 387
**Explanation:** Styles `.feature-grid`: applies layout, color, typography, or state rules.
```css
  .feature-grid { gap: 10px; }
```

### Line 388
**Explanation:** Styles `.rx-row`: applies layout, color, typography, or state rules.
```css
  .rx-row { align-items: flex-start; }
```

### Line 389
**Explanation:** Styles `.intro-copy > p`: applies layout, color, typography, or state rules.
```css
  .intro-copy > p { font-size: 16px; }
```

### Line 390
**Explanation:** Styles `.form-actions`: applies layout, color, typography, or state rules.
```css
  .form-actions { justify-content: stretch; }
```

### Line 391
**Explanation:** Styles `.form-actions .btn`: applies layout, color, typography, or state rules.
```css
  .form-actions .btn { flex: 1; }
```

### Line 392
**Explanation:** Closes the current CSS rule or media query block.
```css
}
```

### Line 393
**Explanation:** Small phone breakpoint: collapses feature cards to 1 column and wraps hero buttons.
```css
@media (max-width: 390px) { .feature-grid { grid-template-columns: 1fr; } .actions { flex-wrap: wrap; } }
```

### Line 394
**Explanation:** Blank separator line for readability.
```css

```

### Line 395
**Explanation:** Section comment: 15. Print: always light
```css
/* 15. Print: always light */
```

### Line 396
**Explanation:** Print stylesheet: forces light-mode colors and hides navbar, footer, toasts, and buttons when printing Rx.
```css
@media print {
```

### Line 397
**Explanation:** Styles `[data-bs-theme]`: applies layout, color, typography, or state rules.
```css
  [data-bs-theme] { --mv-bg: #fff; --mv-surface: #fff; --mv-surface-2: #f7f9fc; --mv-heading: #17324d; --mv-text: #263746; --mv-muted: #5f7184; --mv-border: #e0e7ee; --mv-teal: #138a83; --mv-teal-soft: #e7f3f2; color-scheme: light; }
```

### Line 398
**Explanation:** Styles `.no-print, .mv-navbar, .mv-footer, .toast-container, .portal-tabs, .theme-toggle`: applies layout, color, typography, or state rules.
```css
  .no-print, .mv-navbar, .mv-footer, .toast-container, .portal-tabs, .theme-toggle { display: none !important; }
```

### Line 399
**Explanation:** Styles `body, .mv-card`: applies layout, color, typography, or state rules.
```css
  body, .mv-card { background: #fff !important; color: #263746 !important; box-shadow: none !important; }
```

### Line 400
**Explanation:** Styles `.rx-print *`: applies layout, color, typography, or state rules.
```css
  .rx-print * { color: #000 !important; background: transparent !important; }
```

### Line 401
**Explanation:** Closes the current CSS rule or media query block.
```css
}
```

