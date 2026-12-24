# Email Signature Generator

A modern, professional email signature generator that creates consistent email signatures with export options for common email clients.

## Live Demo
Try it out: [https://mlaplante.github.io/EmailSignature/](https://mlaplante.github.io/EmailSignature/)

## Overview

The Email Signature Generator is a web-based application that helps you create beautiful, professional email signatures with a clean and intuitive interface. It generates consistent signatures that can be easily exported and imported into various email clients including Gmail, macOS Mail, and iOS Mail.

## Features

- **Clean, Modern Interface**: Beautiful user interface with a professional design aesthetic
- **Brand Selector**: Choose from 10 professionally curated color schemes to match your brand identity
- **Live Preview**: See your email signature update in real-time as you type
- **Flexible Layouts**: Choose between vertical or horizontal signature layouts to suit your preferences
- **Email Client Preview Modes**: Switch between Standard, Gmail, Outlook, and Plain Text preview modes to see how your signature will appear in different email clients
- **Device Preview**: Toggle between desktop and mobile preview sizes to ensure your signature looks great on all devices
- **Dark/Light Theme**: Follows your system setting, and remembers your choice if you switch
- **Multiple Fields**: Include your name, job title, company name (optional), email address, phone number, office address, an optional company website (linked from your logo), and an optional booking link
- **Legal Disclaimer Support**: Add legal disclaimer text for regulated industries (appears at the bottom of your signature in italics)
- **Logos That Show Everywhere**: Link to a hosted logo, or use an initials badge that needs no image
- **Icon Toggle**: Choose whether to show or hide phone/email icons (📧 and 📞) in your signature
- **Font Size Control**: Adjust the font size of your signature (10px to 18px) to make it more or less prominent
- **Field Validation**: Real-time validation for email format, phone format, and URL format with helpful error messages
- **Auto-Format Phone Numbers**: Phone numbers are automatically formatted as you type (e.g., (555) 123-4567)
- **Keyboard Shortcuts**: 
  - **Ctrl/Cmd+S** to save your signature
  - **Ctrl/Cmd+C** to copy your signature to clipboard
  - **Ctrl/Cmd+Z** to undo changes
  - **Ctrl/Cmd+Shift+Z** to redo changes
- **Undo/Redo Functionality**: Full undo/redo support for all changes (up to 50 history states)
- **Send Test Email**: Copies your signature and opens a draft to yourself, ready to paste into
- **Plain Text Fallback**: View and copy a plain text version of your signature for text-only email clients
- **Save/Load Functionality**: Automatically saves your signature data to your browser's local storage so you can return later and continue where you left off
- **One-Click Copy**: Copy your signature to clipboard with a single click
- **Export HTML**: Export your signature as a standalone HTML file
- **Export Guides**: Built-in instructions for importing signatures into common email clients:
  - Gmail
  - Outlook
  - macOS Mail
  - iOS Mail
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **No Dependencies**: Plain HTML, CSS and JavaScript with no libraries or build step, and no third-party requests unless you link a logo
- **Privacy-Focused**: All processing happens in your browser - nothing you enter is sent to a server. If you link a logo, your browser loads it from that address

## Usage

### Getting Started

1. Open `index.html` in your web browser or visit the [live demo](https://mlaplante.github.io/EmailSignature/)
2. **Select your brand colors**: Choose a color scheme by clicking one of the color swatches that matches your company's brand identity
3. **Choose your signature layout**: Select between vertical or horizontal layout to suit your preferences
4. Fill in your information in the form fields:
   - **Brand / Color Theme**: Select from 10 curated color schemes (Default Warm Terra, Professional Blue, Corporate Navy, Creative Purple, Eco Green, Energetic Orange, Modern Teal, Elegant Burgundy, Tech Cyan, Minimalist Gray)
   - **Name**: Your full name
   - **Job Title**: Your professional title or role
   - **Company Name (Optional)**: Optional company name to display in your signature
   - **Email Address**: Your email address for contact (validated in real-time)
   - **Phone Number**: Your contact number (auto-formatted as you type)
   - **Company Website (Optional)**: Your logo links here when set (validated in real-time)
   - **Booking Link (Optional)**: Optional link to your booking/scheduling page (e.g., Calendly, validated in real-time)
   - **Logo Image Link (Optional)**: Direct https link to a PNG, JPG or GIF. Without a logo, your initials are used
   - **Upload a Logo (Optional)**: Resizes an image to an email-ready PNG for you to host (see [Logos and Email Clients](#logos-and-email-clients))
   - **Office Address (Optional)**: Your office address or location
   - **Legal Disclaimer (Optional)**: Legal disclaimer text for regulated industries
5. Customize your signature appearance:
   - **Font Size**: Adjust the font size from 10px to 18px using the slider
   - **Show Icons**: Toggle phone/email icons on or off
6. Use the preview mode tabs to see how your signature will look:
   - **Standard**: Default professional appearance with your selected brand colors
   - **Gmail**: How your signature will appear in Gmail with Arial font and Gmail-specific styling
   - **Outlook**: How your signature will appear in Outlook with Segoe UI font and Outlook-specific styling
   - **Plain Text**: Plain text version for text-only email clients
7. Toggle between **Desktop View** and **Mobile View** to see how your signature looks on different device sizes
8. Watch your signature preview update in real-time with your selected brand colors
9. Your signature data is automatically saved to your browser's local storage as you type
10. Use keyboard shortcuts for quick actions:
    - **Ctrl/Cmd+S**: Save your signature
    - **Ctrl/Cmd+C**: Copy your signature to clipboard
    - **Ctrl/Cmd+Z**: Undo changes
    - **Ctrl/Cmd+Shift+Z**: Redo changes
11. Click "Copy signature" to copy the formatted signature to your clipboard in your selected layout
12. Click "Send test email" to copy your signature and open a draft to yourself, then paste it in and send
13. Click "Export HTML" to download your signature as an HTML file
14. Click "How to import" to see instructions for your email client
15. When you return to the page, your saved signature data will be automatically loaded

### Keyboard Shortcuts

The application supports the following keyboard shortcuts for quick actions:

- **Ctrl/Cmd+S**: Save your signature to local storage
- **Ctrl/Cmd+C**: Copy your signature to clipboard (when not focused on an input field)
- **Ctrl/Cmd+Z**: Undo your last change
- **Ctrl/Cmd+Shift+Z**: Redo your last undone change

### Field Validation

The application includes real-time field validation to ensure your signature data is correct:

- **Email Address**: Validates email format (e.g., user@domain.com)
- **Phone Number**: Validates phone format and auto-formats as you type (e.g., (555) 123-4567)
- **Booking Link**: Validates URL format (must start with http:// or https://)

Invalid inputs are highlighted with a red border and an error message below the field.

### Save/Load Features

The application includes automatic and manual save/load functionality:

- **Auto-save**: Your signature data is automatically saved to browser local storage as you type
- **Auto-load**: When you return to the page, your saved signature data is automatically loaded
- **Manual Save**: Click "Save now" to manually save your current signature data
- **Load Saved**: Click "Load saved" to manually load your previously saved signature data
- **Clear All**: Click "Clear all" to empty the form and remove the saved signature from local storage

All saved data is stored locally in your browser and is never sent to any server, ensuring your privacy.

### Importing to Email Clients

The application includes detailed step-by-step instructions for importing your signature into:

- **Gmail**: Web-based email client instructions
- **Outlook**: Desktop email client for Windows and Mac users
- **macOS Mail**: Desktop email client for Mac users
- **iOS Mail**: Mobile email client for iPhone and iPad

Simply click the "How to import" button to access platform-specific instructions. The copied signature works in all email clients, and the preview tabs help you understand how it will appear in different environments.

## Technical Details

### Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS variables for theming
- **Vanilla JavaScript**: No frameworks or libraries required
- **Self-hosted fonts**: DM Sans (SIL Open Font License, see `fonts/`)

### Logos and Email Clients

| Logo | Gmail | Outlook (Windows) | Outlook (web, Mac, mobile) | Apple Mail | Yahoo |
| --- | --- | --- | --- | --- | --- |
| Image link (PNG, JPG, GIF) | Yes | Yes | Yes | Yes | Yes |
| Initials badge (default) | Yes | Yes, square corners | Yes | Yes | Yes |
| Uploaded file (embedded) | No | Unreliable | Yes | Yes | Yes |

Support data from [Can I email](https://www.caniemail.com/). To use your own logo everywhere, host the file somewhere public, such as your website, and paste its direct link. The app has no server, so it cannot host images for you.

### Project Structure

- `index.html`: page markup and Content Security Policy
- `styles.css`: styles and theme variables
- `app.js`: application logic
- `fonts/`: self-hosted fonts and their licenses

Keep these files together when you copy or host the app; `index.html` does not work on its own.

### Security

- A strict Content Security Policy blocks inline scripts and third-party requests other than https images (for linked logos), so keep JavaScript in `app.js`
- GitHub Actions are pinned to commit SHAs, and Dependabot proposes updates weekly

### Browser Compatibility

Works on all modern browsers including:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

### Customization

The signature generator uses CSS variables for easy theming customization. You can modify the color scheme by adjusting the variables in the `:root` and `[data-theme="dark"]` selectors in `styles.css`.

#### Brand Color Schemes

The generator includes 10 professionally curated brand color schemes:

1. **Default (Warm Terra)** - Warm, earthy tones with coral accent (#d97757)
2. **Professional Blue** - Classic professional blue (#2563eb)
3. **Corporate Navy** - Deep, trustworthy navy blue (#1e40af)
4. **Creative Purple** - Bold, creative purple (#9333ea)
5. **Eco Green** - Natural, eco-friendly green (#059669)
6. **Energetic Orange** - Vibrant, energetic orange (#ea580c)
7. **Modern Teal** - Contemporary teal (#0891b2)
8. **Elegant Burgundy** - Sophisticated burgundy red (#9f1239)
9. **Tech Cyan** - Modern tech cyan (#06b6d4)
10. **Minimalist Gray** - Clean, minimalist gray (#4b5563)

Each brand preset includes coordinated colors for:
- Accent color (for links and logo)
- Primary text color (for name)
- Muted text color (for title, company, and contact info)

## Installation

No installation required! Simply download or clone the repository and open `index.html` in your web browser, or visit the [live demo](https://mlaplante.github.io/EmailSignature/).

```bash
git clone https://github.com/mlaplante/EmailSignature.git
cd EmailSignature
open index.html
```

Or you can host it on any web server or GitHub Pages for easy access.

## License

This project is open source and available for personal and commercial use.

## Contributing

Contributions are welcome! Feel free to submit issues or pull requests to improve the email signature generator.

### Pull Request Previews

When you submit a pull request, a preview of your changes will be automatically deployed to GitHub Pages. The preview URL will be posted as a comment on your PR and will be available at:

```
https://mlaplante.github.io/EmailSignature/pr-preview/pr-<number>/
```

Where `<number>` is your PR number. This allows reviewers to see and test your changes before merging.

#### Preview Cleanup

Stale PR preview folders are automatically cleaned up using a GitHub Actions workflow that:
- Runs daily at 2 AM UTC
- Runs automatically when PRs are closed
- Can be triggered manually from the Actions tab

The cleanup workflow compares all folders in `pr-preview/` against open PRs and removes folders for closed/merged PRs. This ensures the main branch stays clean and the repository size stays manageable.
