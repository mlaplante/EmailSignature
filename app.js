/**
 * Brand presets with color schemes.
 * Each preset includes a set of coordinated colors for email signatures:
 * @property {string} name - Display name of the brand color scheme
 * @property {string} accentColor - Primary accent color used for logo background and links
 * @property {string} textColor - Primary text color used for the name
 * @property {string} mutedColor - Muted text color used for title, company, and contact info
 */
const brandPresets = {
    'default': {
        name: 'Warm Terra',
        accentColor: '#d97757',
        textColor: '#2a2520',
        mutedColor: '#7a6f65'
    },
    'professional-blue': {
        name: 'Professional Blue',
        accentColor: '#2563eb',
        textColor: '#1e293b',
        mutedColor: '#64748b'
    },
    'corporate-navy': {
        name: 'Corporate Navy',
        accentColor: '#1e40af',
        textColor: '#0f172a',
        mutedColor: '#475569'
    },
    'creative-purple': {
        name: 'Creative Purple',
        accentColor: '#9333ea',
        textColor: '#1f2937',
        mutedColor: '#6b7280'
    },
    'eco-green': {
        name: 'Eco Green',
        accentColor: '#059669',
        textColor: '#064e3b',
        mutedColor: '#6b7280'
    },
    'energetic-orange': {
        name: 'Energetic Orange',
        accentColor: '#ea580c',
        textColor: '#1c1917',
        mutedColor: '#78716c'
    },
    'modern-teal': {
        name: 'Modern Teal',
        accentColor: '#0891b2',
        textColor: '#0f172a',
        mutedColor: '#64748b'
    },
    'elegant-burgundy': {
        name: 'Elegant Burgundy',
        accentColor: '#9f1239',
        textColor: '#1c1917',
        mutedColor: '#78716c'
    },
    'tech-cyan': {
        name: 'Tech Cyan',
        accentColor: '#06b6d4',
        textColor: '#0c4a6e',
        mutedColor: '#64748b'
    },
    'minimalist-gray': {
        name: 'Minimalist Gray',
        accentColor: '#4b5563',
        textColor: '#111827',
        mutedColor: '#6b7280'
    }
};

const inputs = {
    name: document.getElementById('name'),
    title: document.getElementById('title'),
    company: document.getElementById('company'),
    email: document.getElementById('email'),
    phone: document.getElementById('phone'),
    website: document.getElementById('website'),
    logoUrl: document.getElementById('logoUrl'),
    bookMe: document.getElementById('bookMe'),
    address: document.getElementById('address'),
    disclaimer: document.getElementById('disclaimer')
};

const brandSwatches = document.getElementById('brandSwatches');
const brandColorName = document.getElementById('brandColorName');
let currentBrandKey = 'default';
let currentBrand = brandPresets[currentBrandKey];

const logoInput = document.getElementById('logo');
const uploadBtn = document.getElementById('uploadBtn');
const logoPreview = document.getElementById('logoPreview');
const logoImage = document.getElementById('logoImage');
const removeLogo = document.getElementById('removeLogo');
const uploadNote = document.getElementById('uploadNote');
const downloadLogo = document.getElementById('downloadLogo');
let logoDataUrl = null;

// New controls
const fontSizeInput = document.getElementById('fontSize');
const fontSizeValue = document.getElementById('fontSizeValue');
const showIconsCheckbox = document.getElementById('showIcons');
let currentFontSize = 14;
let showIcons = true;
let currentDeviceView = 'desktop';

const preview = document.getElementById('signaturePreview');
const previewContent = document.getElementById('previewContent');
const copyBtn = document.getElementById('copyBtn');
const howToBtn = document.getElementById('howToBtn');
const sendTestBtn = document.getElementById('sendTestBtn');
const modal = document.getElementById('howToModal');
const modalClose = document.getElementById('modalClose');
const toast = document.getElementById('toast');
const themeToggle = document.getElementById('themeToggle');
const undoBtn = document.getElementById('undoBtn');
const redoBtn = document.getElementById('redoBtn');
const mailFrom = document.getElementById('mailFrom');
const clearBtns = document.querySelectorAll('.clear-btn');
const previewTabs = document.querySelectorAll('.preview-tab');
let currentPreviewMode = 'standard';

// Undo/Redo state management
let history = [];
let historyIndex = -1;
const MAX_HISTORY = 50;

// Initialize layout from the checked radio button
const layoutRadios = document.querySelectorAll('input[name="layout"]');
let currentLayout = document.querySelector('input[name="layout"]:checked')?.value || 'vertical';

// Layout selection
layoutRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
        currentLayout = e.target.value;
        saveToHistory();
        updatePreview();
    });
});

// Font size control
fontSizeInput.addEventListener('input', (e) => {
    currentFontSize = parseInt(e.target.value);
    fontSizeValue.textContent = `${currentFontSize}px`;
    updatePreview();
    scheduleHistory();
    autoSave();
});

// Show icons checkbox
showIconsCheckbox.addEventListener('change', (e) => {
    showIcons = e.target.checked;
    updatePreview();
    saveToHistory();
    autoSave();
});

// Validation functions
function validateEmail(email) {
    if (!email) return { valid: true, message: '' };
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const valid = emailRegex.test(email);
    return { 
        valid, 
        message: valid ? '' : 'Invalid email format' 
    };
}

function validatePhone(phone) {
    if (!phone) return { valid: true, message: '' };
    // Accept various phone formats: +1 (555) 123-4567, 555-123-4567, etc.
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    const hasEnoughDigits = phone.replace(/\D/g, '').length >= 10;
    const valid = phoneRegex.test(phone) && hasEnoughDigits;
    return { 
        valid, 
        message: valid ? '' : 'Invalid phone format (need at least 10 digits)' 
    };
}

function validateUrl(url) {
    if (!url) return { valid: true, message: '' };
    try {
        const parsedUrl = new URL(url);
        const valid = (parsedUrl.protocol === 'http:' || parsedUrl.protocol === 'https:') && parsedUrl.hostname;
        return { 
            valid, 
            message: valid ? '' : 'Invalid URL format (must start with http:// or https://)' 
        };
    } catch (e) {
        return { valid: false, message: 'Invalid URL format' };
    }
}

function validateLogoUrl(url) {
    if (!url) return { valid: true, message: '' };
    let parsedUrl;
    try {
        parsedUrl = new URL(url);
    } catch (e) {
        return { valid: false, message: 'Enter a full link, starting with https://' };
    }
    if (parsedUrl.protocol !== 'https:') {
        return { valid: false, message: 'Use a link that starts with https://' };
    }
    if (/\.(svgz?|webp|avif)$/i.test(parsedUrl.pathname)) {
        return { valid: false, message: 'Use a PNG, JPG or GIF. Some email clients cannot show this format.' };
    }
    if (failedLogos.has(parsedUrl.href)) {
        return { valid: false, message: 'No image found at that link. Share pages (Google Drive, Dropbox) don’t work; link to the image file itself.' };
    }
    return { valid: true, message: '' };
}

function formatPhoneNumber(phone) {
    // Remove all non-digit characters
    const digits = phone.replace(/\D/g, '');
    
    // Format based on number of digits
    if (digits.length === 10) {
        // US format: (555) 123-4567
        return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
    } else if (digits.length === 11 && digits[0] === '1') {
        // US format with country code: +1 (555) 123-4567
        return `+1 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7)}`;
    } else if (digits.length > 10) {
        // International format: +XX (XXX) XXX-XXXX
        return `+${digits.slice(0, digits.length - 10)} (${digits.slice(-10, -7)}) ${digits.slice(-7, -4)}-${digits.slice(-4)}`;
    }
    
    return phone; // Return original if doesn't match expected patterns
}

// Auto-format phone number as user types
let phoneFormatTimeout;
inputs.phone.addEventListener('input', (e) => {
    clearTimeout(phoneFormatTimeout);
    phoneFormatTimeout = setTimeout(() => {
        const cursorPos = e.target.selectionStart;
        const originalLength = e.target.value.length;
        const formatted = formatPhoneNumber(e.target.value);
        e.target.value = formatted;
        
        // Adjust cursor position after formatting
        const lengthDiff = formatted.length - originalLength;
        e.target.setSelectionRange(cursorPos + lengthDiff, cursorPos + lengthDiff);
        updatePreview();
        autoSave();
    }, 500);
});

// Input validation handlers
const validators = {
    email: validateEmail,
    phone: validatePhone,
    website: validateUrl,
    logoUrl: validateLogoUrl,
    bookMe: validateUrl
};

function showValidation(key) {
    const input = inputs[key];
    const result = validators[key](input.value.trim());
    input.classList.toggle('input-error', !result.valid);
    input.setAttribute('aria-invalid', String(!result.valid));
    document.getElementById(`${key}Error`).textContent = result.message;
}

Object.keys(validators).forEach(key => {
    const input = inputs[key];
    input.addEventListener('blur', () => showValidation(key));
    input.addEventListener('focus', () => {
        input.classList.remove('input-error');
        input.removeAttribute('aria-invalid');
        document.getElementById(`${key}Error`).textContent = '';
    });
});

// Undo/Redo functionality
function saveToHistory() {
    clearTimeout(historyTimeout);
    historyTimeout = null;
    const state = getCurrentSignatureData();
    
    // Remove any states after current index
    history = history.slice(0, historyIndex + 1);
    
    // Add new state
    history.push(JSON.stringify(state));
    
    // Limit history size
    if (history.length > MAX_HISTORY) {
        history.shift();
    } else {
        historyIndex++;
    }
    syncHistoryButtons();
}

function syncHistoryButtons() {
    undoBtn.disabled = historyIndex <= 0 && !historyTimeout;
    redoBtn.disabled = historyIndex >= history.length - 1;
}

function undo() {
    flushHistory();
    if (historyIndex > 0) {
        historyIndex--;
        const state = JSON.parse(history[historyIndex]);
        restoreState(state);
        syncHistoryButtons();
        showToast('Undo');
    }
}

function redo() {
    flushHistory();
    if (historyIndex < history.length - 1) {
        historyIndex++;
        const state = JSON.parse(history[historyIndex]);
        restoreState(state);
        syncHistoryButtons();
        showToast('Redo');
    }
}

function restoreState(state) {
    // Restore all inputs
    if (state.brand) setBrand(state.brand);
    if (state.name !== undefined) inputs.name.value = state.name;
    if (state.title !== undefined) inputs.title.value = state.title;
    if (state.company !== undefined) inputs.company.value = state.company;
    if (state.email !== undefined) inputs.email.value = state.email;
    if (state.phone !== undefined) inputs.phone.value = state.phone;
    if (state.website !== undefined) inputs.website.value = state.website;
    if (state.logoUrl !== undefined) inputs.logoUrl.value = state.logoUrl;
    if (state.bookMe !== undefined) inputs.bookMe.value = state.bookMe;
    if (state.address !== undefined) inputs.address.value = state.address;
    if (state.disclaimer !== undefined) inputs.disclaimer.value = state.disclaimer;
    
    if (state.layout) {
        currentLayout = state.layout;
        const layoutRadio = document.getElementById(`layout${state.layout.charAt(0).toUpperCase() + state.layout.slice(1)}`);
        if (layoutRadio) layoutRadio.checked = true;
    }
    
    if (state.fontSize !== undefined) {
        currentFontSize = state.fontSize;
        fontSizeInput.value = currentFontSize;
        fontSizeValue.textContent = `${currentFontSize}px`;
    }
    
    if (state.showIcons !== undefined) {
        showIcons = state.showIcons;
        showIconsCheckbox.checked = showIcons;
    }
    
    setUploadedLogo(state.logoDataUrl || null);
    refreshLogos();
    
    syncClearButtons();
    updatePreview();
    autoSave();
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
    const modKey = isMac ? e.metaKey : e.ctrlKey;
    
    if (modKey && e.key === 's') {
        e.preventDefault();
        saveSignatureData();
    } else if (modKey && e.key === 'c' && !e.shiftKey && !e.target.matches('input, textarea') &&
               window.getSelection().isCollapsed) {
        e.preventDefault();
        copySignature();
    } else if (modKey && e.shiftKey && (e.key === 'z' || e.key === 'Z')) {
        e.preventDefault();
        redo();
    } else if (modKey && (e.key === 'z' || e.key === 'Z')) {
        e.preventDefault();
        undo();
    }
});

// Theme toggle
const sunIcon = document.querySelector('.sun-icon');
const moonIcon = document.querySelector('.moon-icon');

const THEME_KEY = 'emailSignatureTheme';

function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    themeToggle.setAttribute('aria-pressed', String(isDark));
    sunIcon.style.display = isDark ? 'none' : 'block';
    moonIcon.style.display = isDark ? 'block' : 'none';
}

// Use the visitor's saved choice, otherwise follow the system setting
let savedTheme = null;
try {
    savedTheme = localStorage.getItem(THEME_KEY);
} catch (e) {
    // Storage is unavailable; follow the system setting
}
applyTheme(savedTheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));

themeToggle.addEventListener('click', () => {
    const theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(theme);
    try {
        localStorage.setItem(THEME_KEY, theme);
    } catch (e) {
        // The theme still applies for this visit
    }
});

// Brand color swatches
Object.entries(brandPresets).forEach(([key, preset]) => {
    const swatch = document.createElement('label');
    swatch.className = 'swatch';
    swatch.title = preset.name;

    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'brand';
    radio.value = key;
    radio.setAttribute('aria-label', preset.name);
    radio.addEventListener('change', () => {
        setBrand(key);
        saveToHistory();
        autoSave();
    });

    const dot = document.createElement('span');
    dot.style.setProperty('--swatch', sanitizeCSSColor(preset.accentColor));

    swatch.append(radio, dot);
    brandSwatches.append(swatch);
});

// Preview tab switching
previewTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const previewType = tab.getAttribute('data-preview');
        const deviceType = tab.getAttribute('data-device');
        
        if (previewType) {
            // Remove active from preview mode tabs only
            document.querySelectorAll('[data-preview]').forEach(t => {
                t.classList.toggle('active', t === tab);
                t.setAttribute('aria-pressed', String(t === tab));
            });
            currentPreviewMode = previewType;
            updatePreviewMode();
            updatePreview();
        } else if (deviceType) {
            // Remove active from device tabs only
            document.querySelectorAll('[data-device]').forEach(t => {
                t.classList.toggle('active', t === tab);
                t.setAttribute('aria-pressed', String(t === tab));
            });
            currentDeviceView = deviceType;
            updateDeviceView();
        }
    });
});

function updatePreviewMode() {
    previewContent.classList.remove('gmail-preview', 'outlook-preview', 'plaintext-preview');
    if (currentPreviewMode === 'gmail') {
        previewContent.classList.add('gmail-preview');
    } else if (currentPreviewMode === 'outlook') {
        previewContent.classList.add('outlook-preview');
    } else if (currentPreviewMode === 'plaintext') {
        previewContent.classList.add('plaintext-preview');
    }
}

function updateDeviceView() {
    previewContent.classList.remove('mobile-view');
    if (currentDeviceView === 'mobile') {
        previewContent.classList.add('mobile-view');
    }
}

// Clear button functionality
clearBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const inputId = e.currentTarget.getAttribute('data-input');
        const input = inputs[inputId];
        if (!input) return;
        
        input.value = '';
        input.focus();
        syncClearButtons();
        updatePreview();
        saveToHistory();
        autoSave();
    });
});

// Show a clear button only for fields that have a value
function syncClearButtons() {
    clearBtns.forEach(btn => {
        btn.classList.toggle('visible', Boolean(inputs[btn.dataset.input].value));
    });
}

// Save to history once typing pauses
let historyTimeout;
function scheduleHistory() {
    clearTimeout(historyTimeout);
    historyTimeout = setTimeout(flushHistory, 1000);
    syncHistoryButtons();
}

// Record a change that is still waiting on the debounce, so undo/redo act on it
function flushHistory() {
    if (!historyTimeout) return;
    clearTimeout(historyTimeout);
    historyTimeout = null;
    saveToHistory();
}

Object.values(inputs).forEach(input => {
    input.addEventListener('input', () => {
        syncClearButtons();
        updatePreview();
        scheduleHistory();
    });
});

// Logo upload functionality
uploadBtn.addEventListener('click', () => {
    logoInput.click();
});

logoInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        // Validate file type
        const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
        const validExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];
        const fileName = file.name.toLowerCase();
        const hasValidExtension = validExtensions.some(ext => fileName.endsWith(ext));
        
        // Security: Disable SVG upload to prevent XSS via SVG scripts
        // SVG files can contain <script> tags and event handlers
        if (!validTypes.includes(file.type) || !hasValidExtension) {
            showToast('Please upload a valid image file (JPEG, PNG, GIF, or WebP). SVG files are not supported for security reasons.');
            logoInput.value = '';
            return;
        }
        
        // Validate file size (max 2MB for better security)
        const maxSize = 2 * 1024 * 1024; // 2MB in bytes
        if (file.size > maxSize) {
            showToast('Image file is too large. Please upload an image smaller than 2MB.');
            logoInput.value = '';
            return;
        }
        
        const reader = new FileReader();
        reader.onload = async (event) => {
            try {
                setUploadedLogo(await toEmailPng(event.target.result));
                refreshLogos();
                updatePreview();
                saveToHistory();
                autoSave();
            } catch (err) {
                showToast('Failed to process the image. Please try a different file.');
            }
            logoInput.value = '';
        };
        reader.onerror = () => {
            showToast('Failed to read the image file. Please try again.');
            logoInput.value = '';
        };
        reader.readAsDataURL(file);
    }
});

removeLogo.addEventListener('click', () => {
    setUploadedLogo(null);
    updatePreview();
    saveToHistory();
    autoSave();
});

/*
 * Logos
 *
 * Hosted PNG, JPG and GIF images are the only kind every major email client shows. Gmail
 * drops inline SVG and embedded (data:) images, and Outlook for Windows handles neither
 * reliably. So a linked image wins over an uploaded one, and with neither we draw the
 * sender's initials in plain HTML, which needs no image at all.
 */
const LOGO_MAX_WIDTH = 160;
const LOGO_MAX_HEIGHT = 40;
const LOGO_TIMEOUT = 10000;

// Pixel size by image source. A source is only used once its size is known, because
// Outlook for Windows needs explicit width and height attributes.
const logoSizes = new Map();
const failedLogos = new Set();
const pendingLogos = new Set();

function loadImage(src) {
    return new Promise((resolve, reject) => {
        const image = new Image();
        const timeout = setTimeout(() => reject(new Error('Image timed out')), LOGO_TIMEOUT);
        image.onload = () => {
            clearTimeout(timeout);
            if (image.naturalWidth && image.naturalHeight) resolve(image);
            else reject(new Error('Image has no size'));
        };
        image.onerror = () => {
            clearTimeout(timeout);
            reject(new Error('Image failed to load'));
        };
        image.src = src;
    });
}

function fitLogo(width, height, scale = 1) {
    const ratio = Math.min(1, LOGO_MAX_WIDTH * scale / width, LOGO_MAX_HEIGHT * scale / height);
    return { width: Math.max(1, Math.round(width * ratio)), height: Math.max(1, Math.round(height * ratio)) };
}

/** Converts an uploaded image to a PNG at twice the display size, sharp on high-density screens. */
async function toEmailPng(dataUrl) {
    const image = await loadImage(dataUrl);
    const canvas = document.createElement('canvas');
    Object.assign(canvas, fitLogo(image.naturalWidth, image.naturalHeight, 2));
    const context = canvas.getContext('2d');
    context.imageSmoothingQuality = 'high';
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/png');
}

function setUploadedLogo(dataUrl) {
    logoDataUrl = dataUrl;
    logoPreview.style.display = dataUrl ? 'block' : 'none';
    uploadBtn.style.display = dataUrl ? 'none' : 'inline-flex';
    uploadNote.hidden = !dataUrl;
    if (dataUrl) {
        logoImage.src = dataUrl;
        downloadLogo.href = dataUrl;
    } else {
        logoImage.removeAttribute('src');
        downloadLogo.removeAttribute('href');
    }
}

/** The linked logo's normalized URL, or '' when the field is empty or invalid. */
function getLinkedLogoUrl() {
    const url = inputs.logoUrl.value.trim();
    return url && validateLogoUrl(url).valid ? new URL(url).href : '';
}

/** The logo to show, or null to fall back to initials. */
function getLogo() {
    const linked = getLinkedLogoUrl();
    const src = logoSizes.has(linked) ? linked : logoDataUrl;
    return src && logoSizes.has(src) ? { src, embedded: src !== linked, ...logoSizes.get(src) } : null;
}

/** Measures any logo whose size is not known yet, then redraws the preview. */
function refreshLogos() {
    [getLinkedLogoUrl(), logoDataUrl].forEach(async src => {
        if (!src || logoSizes.has(src) || pendingLogos.has(src)) return;
        pendingLogos.add(src);
        try {
            const image = await loadImage(src);
            logoSizes.set(src, { width: image.naturalWidth, height: image.naturalHeight });
        } catch (err) {
            failedLogos.add(src);
        }
        pendingLogos.delete(src);
        if (inputs.logoUrl.value.trim() && !validateLogoUrl(inputs.logoUrl.value.trim()).valid) {
            showValidation('logoUrl');
        }
        updatePreview();
        autoSave();
    });
}

let logoUrlTimeout;
inputs.logoUrl.addEventListener('input', () => {
    clearTimeout(logoUrlTimeout);
    failedLogos.clear(); // allow another try once the file has been uploaded
    logoUrlTimeout = setTimeout(refreshLogos, 400);
});

/** Up to two initials from the name, or one from the company. */
function getInitials(name, company) {
    const words = (name || company).split(',')[0].match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}'’.-]*/gu) || [];
    const letters = words.map(word => Array.from(word)[0].toUpperCase());
    return name && letters.length > 1 ? letters[0] + letters[letters.length - 1] : letters[0] || '';
}

/** White, or the brand's dark text color where white would be too faint. */
function getBadgeTextColor(background, darkColor) {
    const hex = background.length === 4 ? background.replace(/[0-9a-f]/gi, '$&$&') : background;
    const [red, green, blue] = [1, 3, 5].map(i => {
        const channel = parseInt(hex.slice(i, i + 2), 16) / 255;
        return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    });
    const luminance = 0.2126 * red + 0.7152 * green + 0.0722 * blue;
    return 1.05 / (luminance + 0.05) >= 3 ? '#ffffff' : darkColor;
}

function generateLogoHTML({ name, company, website }, accentColor, darkColor, hideEmbedded) {
    const logo = getLogo();
    const websiteUrl = escapeAttribute(sanitizeUrl(website));

    if (logo && logo.embedded && hideEmbedded) {
        return '<span style="display: inline-block; padding: 10px; border: 1px dashed #5f6368; color: #5f6368; font-size: 12px;">Gmail blocks uploaded logos</span>';
    }
    if (logo) {
        const { width, height } = fitLogo(logo.width, logo.height);
        const image = `<img src="${escapeAttribute(logo.src)}" alt="${escapeAttribute(company || 'Logo')}" width="${width}" height="${height}" border="0" style="display: block; width: ${width}px; height: ${height}px; border: 0;">`;
        return websiteUrl ? `<a href="${websiteUrl}" style="text-decoration: none;">${image}</a>` : image;
    }

    const initials = escapeHtml(getInitials(name, company));
    if (!initials) return '';
    const textColor = getBadgeTextColor(accentColor, darkColor);
    const label = websiteUrl
        ? `<a href="${websiteUrl}" style="color: ${textColor}; text-decoration: none;">${initials}</a>`
        : initials;
    return `<table cellpadding="0" cellspacing="0" border="0"><tr><td width="40" height="40" align="center" valign="middle" bgcolor="${accentColor}" style="width: 40px; height: 40px; background-color: ${accentColor}; border-radius: 8px; color: ${textColor}; font-family: Arial, sans-serif; font-size: 16px; font-weight: bold; line-height: 40px; text-align: center;">${label}</td></tr></table>`;
}

function escapeHtml(text) {
    if (!text) return '';
    return text.replace(/&/g, '&amp;')
               .replace(/</g, '&lt;')
               .replace(/>/g, '&gt;')
               .replace(/"/g, '&quot;')
               .replace(/'/g, '&#39;');
}

function escapeAttribute(text) {
    if (!text) return '';
    return text.replace(/&/g, '&amp;')
               .replace(/"/g, '&quot;')
               .replace(/'/g, '&#39;')
               .replace(/</g, '&lt;')
               .replace(/>/g, '&gt;');
}

function sanitizeUrl(url) {
    if (!url) return '';
    
    // Parse and validate the URL using the URL constructor
    try {
        const tempUrl = new URL(url.trim());
        // Only allow http and https protocols
        // Also ensure the URL is absolute (has a hostname)
        if ((tempUrl.protocol === 'http:' || tempUrl.protocol === 'https:') && tempUrl.hostname) {
            return tempUrl.href;
        }
    } catch (e) {
        // Invalid URL
        return '';
    }
    return '';
}

/**
 * Sanitizes color values to prevent CSS injection attacks.
 * Only allows valid hex color format (#RGB or #RRGGBB).
 * @param {string} color - The color value to sanitize
 * @returns {string} - The sanitized color or #000000 if invalid
 */
function sanitizeCSSColor(color) {
    if (!color || typeof color !== 'string') return '#000000';
    
    // Remove any whitespace
    color = color.trim();
    
    // Only allow valid hex color format: #RGB (3 digits) or #RRGGBB (6 digits)
    // This prevents CSS injection via color values
    if (/^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/.test(color)) {
        return color;
    }
    
    // Fallback to black if invalid
    return '#000000';
}

function prepareSignatureData(data, { hideEmbeddedLogo = false } = {}) {
    const { name, title, company, email, phone, website, bookMe, address, disclaimer } = data;
    
    // Sanitize all brand colors to prevent injection attacks
    const safeAccentColor = sanitizeCSSColor(currentBrand.accentColor);
    const safeTextColor = sanitizeCSSColor(currentBrand.textColor);
    const safeMutedColor = sanitizeCSSColor(currentBrand.mutedColor);
    
    const logoHTML = generateLogoHTML(data, safeAccentColor, safeTextColor, hideEmbeddedLogo);

    const escapedName = escapeHtml(name);
    const escapedTitle = escapeHtml(title);
    const escapedCompany = escapeHtml(company);
    const escapedEmail = escapeHtml(email);
    const escapedPhone = escapeHtml(phone);
    const escapedAddress = escapeHtml(address);
    const escapedDisclaimer = escapeHtml(disclaimer);

    // Email/Phone icons (optional)
    const emailIcon = showIcons ? '📧 ' : '';
    const phoneIcon = showIcons ? '📞 ' : '';

    const contactParts = [];
    if (email) {
        const escapedEmailHref = escapeAttribute(email);
        contactParts.push(`<a href="mailto:${escapedEmailHref}" style="color: ${safeAccentColor}; text-decoration: none;">${emailIcon}${escapedEmail}</a>`);
    }
    if (escapedPhone) contactParts.push(`${phoneIcon}${escapedPhone}`);
    if (bookMe) {
        const sanitizedUrl = sanitizeUrl(bookMe);
        if (sanitizedUrl) {
            const escapedUrl = escapeAttribute(sanitizedUrl);
            contactParts.push(`<a href="${escapedUrl}" style="color: ${safeAccentColor}; text-decoration: none;">Book a Meeting</a>`);
        }
    }
    const contactLine = contactParts.join(' • ');

    return { 
        escapedName, escapedTitle, escapedCompany, contactLine, logoHTML, escapedAddress, escapedDisclaimer,
        safeAccentColor, safeTextColor, safeMutedColor
    };
}

function getInputData() {
    return {
        name: inputs.name.value.trim(),
        title: inputs.title.value.trim(),
        company: inputs.company.value.trim(),
        email: inputs.email.value.trim(),
        phone: inputs.phone.value.trim(),
        website: inputs.website.value.trim(),
        bookMe: inputs.bookMe.value.trim(),
        address: inputs.address.value.trim(),
        disclaimer: inputs.disclaimer.value.trim()
    };
}

function hasSignatureData(data) {
    return Object.values(data).some(Boolean);
}

function generateSignatureHTML(data) {
    if (!hasSignatureData(data)) {
        const safeMutedColor = sanitizeCSSColor(currentBrand.mutedColor);
        return `<p style="color: ${safeMutedColor}; font-style: italic;">Enter your details to see a preview</p>`;
    }

    if (currentPreviewMode === 'plaintext') {
        // The preview is set with innerHTML, so escape the raw text.
        return escapeHtml(generatePlainTextSignature(data));
    }

    const signatureData = prepareSignatureData(data, { hideEmbeddedLogo: currentPreviewMode === 'gmail' });

    // Generate HTML based on current preview mode
    if (currentPreviewMode === 'gmail') {
        return generateGmailSignature(signatureData);
    } else if (currentPreviewMode === 'outlook') {
        return generateOutlookSignature(signatureData);
    } else {
        return generateStandardSignature(signatureData);
    }
}

function generatePlainTextSignature(data) {
    const { name, title, company, email, phone, website, bookMe, address, disclaimer } = data;
    let text = '';
    
    if (name) text += name + '\n';
    if (title) text += title + '\n';
    if (company) text += company + '\n';
    if (address) text += address + '\n';
    
    text += '\n';
    
    if (email) text += 'Email: ' + email + '\n';
    if (phone) text += 'Phone: ' + phone + '\n';
    if (website) text += 'Website: ' + website + '\n';
    if (bookMe) text += 'Book a Meeting: ' + bookMe + '\n';
    
    if (disclaimer) {
        text += '\n' + disclaimer;
    }
    
    return text || 'Enter your details to see a preview';
}

function generateStandardSignature({ escapedName, escapedTitle, escapedCompany, contactLine, logoHTML, escapedAddress, escapedDisclaimer, safeTextColor, safeMutedColor }) {
    if (currentLayout === 'horizontal') {
        return generateStandardSignatureHorizontal({ escapedName, escapedTitle, escapedCompany, contactLine, logoHTML, escapedAddress, escapedDisclaimer, safeTextColor, safeMutedColor });
    }
    return `
        <table cellpadding="0" cellspacing="0" border="0" style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: ${currentFontSize}px; line-height: 1.5; color: ${safeTextColor};">
            ${logoHTML ? `
            <tr>
                <td style="padding-bottom: 12px;">
                    ${logoHTML}
                </td>
            </tr>
            ` : ''}
            ${escapedName ? `
            <tr>
                <td style="font-weight: 600; font-size: ${currentFontSize + 2}px; padding-bottom: 2px; color: ${safeTextColor};">
                    ${escapedName}
                </td>
            </tr>
            ` : ''}
            ${escapedTitle ? `
            <tr>
                <td style="color: ${safeMutedColor}; padding-bottom: 2px;">
                    ${escapedTitle}
                </td>
            </tr>
            ` : ''}
            ${escapedCompany ? `
            <tr>
                <td style="color: ${safeMutedColor}; padding-bottom: 2px;">
                    ${escapedCompany}
                </td>
            </tr>
            ` : ''}
            ${escapedAddress ? `
            <tr>
                <td style="color: ${safeMutedColor}; padding-bottom: 2px;">
                    ${escapedAddress}
                </td>
            </tr>
            ` : ''}
            ${contactLine ? `
            <tr>
                <td style="color: ${safeMutedColor}; padding-top: 8px;">
                    ${contactLine}
                </td>
            </tr>
            ` : ''}
            ${escapedDisclaimer ? `
            <tr>
                <td style="color: ${safeMutedColor}; padding-top: 12px; font-size: ${currentFontSize - 2}px; font-style: italic; border-top: 1px solid ${safeMutedColor}; padding-top: 8px; margin-top: 8px;">
                    ${escapedDisclaimer}
                </td>
            </tr>
            ` : ''}
        </table>
    `;
}

function generateStandardSignatureHorizontal({ escapedName, escapedTitle, escapedCompany, contactLine, logoHTML, escapedAddress, escapedDisclaimer, safeTextColor, safeMutedColor }) {
    return `
        <table cellpadding="0" cellspacing="0" border="0" style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: ${currentFontSize}px; line-height: 1.5; color: ${safeTextColor};">
            <tr>
                ${logoHTML ? `
                <td style="padding-right: 16px; vertical-align: top;">
                    ${logoHTML}
                </td>
                ` : ''}
                <td style="vertical-align: top;">
                    <table cellpadding="0" cellspacing="0" border="0">
                        ${escapedName ? `
                        <tr>
                            <td style="font-weight: 600; font-size: ${currentFontSize + 2}px; padding-bottom: 2px; color: ${safeTextColor};">
                                ${escapedName}
                            </td>
                        </tr>
                        ` : ''}
                        ${escapedTitle ? `
                        <tr>
                            <td style="color: ${safeMutedColor}; padding-bottom: 2px;">
                                ${escapedTitle}
                            </td>
                        </tr>
                        ` : ''}
                        ${escapedCompany ? `
                        <tr>
                            <td style="color: ${safeMutedColor}; padding-bottom: 2px;">
                                ${escapedCompany}
                            </td>
                        </tr>
                        ` : ''}
                        ${escapedAddress ? `
                        <tr>
                            <td style="color: ${safeMutedColor}; padding-bottom: 2px;">
                                ${escapedAddress}
                            </td>
                        </tr>
                        ` : ''}
                        ${contactLine ? `
                        <tr>
                            <td style="color: ${safeMutedColor}; padding-top: 8px;">
                                ${contactLine}
                            </td>
                        </tr>
                        ` : ''}
                        ${escapedDisclaimer ? `
                        <tr>
                            <td style="color: ${safeMutedColor}; padding-top: 12px; font-size: ${currentFontSize - 2}px; font-style: italic;">
                                ${escapedDisclaimer}
                            </td>
                        </tr>
                        ` : ''}
                    </table>
                </td>
            </tr>
        </table>
    `;
}

function generateGmailSignature({ escapedName, escapedTitle, escapedCompany, contactLine, logoHTML, escapedAddress, escapedDisclaimer, safeTextColor, safeMutedColor }) {
    if (currentLayout === 'horizontal') {
        return generateGmailSignatureHorizontal({ escapedName, escapedTitle, escapedCompany, contactLine, logoHTML, escapedAddress, escapedDisclaimer, safeTextColor, safeMutedColor });
    }
    // Gmail uses Arial and has specific rendering characteristics
    const baseFontSize = Math.max(11, currentFontSize - 1);
    return `
        <table cellpadding="0" cellspacing="0" border="0" style="font-family: Arial, sans-serif; font-size: ${baseFontSize}px; line-height: 1.4; color: #000000;">
            ${logoHTML ? `
            <tr>
                <td style="padding-bottom: 10px;">
                    ${logoHTML}
                </td>
            </tr>
            ` : ''}
            ${escapedName ? `
            <tr>
                <td style="font-weight: bold; font-size: ${baseFontSize + 1}px; padding-bottom: 4px; color: #000000;">
                    ${escapedName}
                </td>
            </tr>
            ` : ''}
            ${escapedTitle ? `
            <tr>
                <td style="color: #5f6368; padding-bottom: 4px; font-size: ${baseFontSize}px;">
                    ${escapedTitle}
                </td>
            </tr>
            ` : ''}
            ${escapedCompany ? `
            <tr>
                <td style="color: #5f6368; padding-bottom: 4px; font-size: ${baseFontSize}px;">
                    ${escapedCompany}
                </td>
            </tr>
            ` : ''}
            ${escapedAddress ? `
            <tr>
                <td style="color: #5f6368; padding-bottom: 4px; font-size: ${baseFontSize}px;">
                    ${escapedAddress}
                </td>
            </tr>
            ` : ''}
            ${contactLine ? `
            <tr>
                <td style="color: #5f6368; padding-top: 6px; font-size: ${baseFontSize}px;">
                    ${contactLine}
                </td>
            </tr>
            ` : ''}
            ${escapedDisclaimer ? `
            <tr>
                <td style="color: #5f6368; padding-top: 10px; font-size: ${baseFontSize - 1}px; font-style: italic;">
                    ${escapedDisclaimer}
                </td>
            </tr>
            ` : ''}
        </table>
    `;
}

function generateGmailSignatureHorizontal({ escapedName, escapedTitle, escapedCompany, contactLine, logoHTML, escapedAddress, escapedDisclaimer, safeTextColor, safeMutedColor }) {
    const baseFontSize = Math.max(11, currentFontSize - 1);
    return `
        <table cellpadding="0" cellspacing="0" border="0" style="font-family: Arial, sans-serif; font-size: ${baseFontSize}px; line-height: 1.4; color: #000000;">
            <tr>
                ${logoHTML ? `
                <td style="padding-right: 14px; vertical-align: top;">
                    ${logoHTML}
                </td>
                ` : ''}
                <td style="vertical-align: top;">
                    <table cellpadding="0" cellspacing="0" border="0">
                        ${escapedName ? `
                        <tr>
                            <td style="font-weight: bold; font-size: ${baseFontSize + 1}px; padding-bottom: 4px; color: #000000;">
                                ${escapedName}
                            </td>
                        </tr>
                        ` : ''}
                        ${escapedTitle ? `
                        <tr>
                            <td style="color: #5f6368; padding-bottom: 4px; font-size: ${baseFontSize}px;">
                                ${escapedTitle}
                            </td>
                        </tr>
                        ` : ''}
                        ${escapedCompany ? `
                        <tr>
                            <td style="color: #5f6368; padding-bottom: 4px; font-size: ${baseFontSize}px;">
                                ${escapedCompany}
                            </td>
                        </tr>
                        ` : ''}
                        ${escapedAddress ? `
                        <tr>
                            <td style="color: #5f6368; padding-bottom: 4px; font-size: ${baseFontSize}px;">
                                ${escapedAddress}
                            </td>
                        </tr>
                        ` : ''}
                        ${contactLine ? `
                        <tr>
                            <td style="color: #5f6368; padding-top: 6px; font-size: ${baseFontSize}px;">
                                ${contactLine}
                            </td>
                        </tr>
                        ` : ''}
                        ${escapedDisclaimer ? `
                        <tr>
                            <td style="color: #5f6368; padding-top: 10px; font-size: ${baseFontSize - 1}px; font-style: italic;">
                                ${escapedDisclaimer}
                            </td>
                        </tr>
                        ` : ''}
                    </table>
                </td>
            </tr>
        </table>
    `;
}

function generateOutlookSignature({ escapedName, escapedTitle, escapedCompany, contactLine, logoHTML, escapedAddress, escapedDisclaimer, safeTextColor, safeMutedColor }) {
    if (currentLayout === 'horizontal') {
        return generateOutlookSignatureHorizontal({ escapedName, escapedTitle, escapedCompany, contactLine, logoHTML, escapedAddress, escapedDisclaimer, safeTextColor, safeMutedColor });
    }
    // Outlook uses Calibri/Segoe UI and has different rendering
    const baseFontSize = Math.max(10, currentFontSize - 3);
    return `
        <table cellpadding="0" cellspacing="0" border="0" style="font-family: 'Segoe UI', Tahoma, sans-serif; font-size: ${baseFontSize}pt; line-height: 1.35; color: #000000;">
            ${logoHTML ? `
            <tr>
                <td style="padding-bottom: 10px;">
                    ${logoHTML}
                </td>
            </tr>
            ` : ''}
            ${escapedName ? `
            <tr>
                <td style="font-weight: 600; font-size: ${baseFontSize + 1}pt; padding-bottom: 3px; color: #0078d4;">
                    ${escapedName}
                </td>
            </tr>
            ` : ''}
            ${escapedTitle ? `
            <tr>
                <td style="color: #666666; padding-bottom: 3px; font-size: ${baseFontSize}pt;">
                    ${escapedTitle}
                </td>
            </tr>
            ` : ''}
            ${escapedCompany ? `
            <tr>
                <td style="color: #666666; padding-bottom: 3px; font-size: ${baseFontSize}pt;">
                    ${escapedCompany}
                </td>
            </tr>
            ` : ''}
            ${escapedAddress ? `
            <tr>
                <td style="color: #666666; padding-bottom: 3px; font-size: ${baseFontSize}pt;">
                    ${escapedAddress}
                </td>
            </tr>
            ` : ''}
            ${contactLine ? `
            <tr>
                <td style="color: #666666; padding-top: 6px; font-size: ${baseFontSize}pt;">
                    ${contactLine}
                </td>
            </tr>
            ` : ''}
            ${escapedDisclaimer ? `
            <tr>
                <td style="color: #666666; padding-top: 10px; font-size: ${baseFontSize - 1}pt; font-style: italic;">
                    ${escapedDisclaimer}
                </td>
            </tr>
            ` : ''}
        </table>
    `;
}

function generateOutlookSignatureHorizontal({ escapedName, escapedTitle, escapedCompany, contactLine, logoHTML, escapedAddress, escapedDisclaimer, safeTextColor, safeMutedColor }) {
    const baseFontSize = Math.max(10, currentFontSize - 3);
    return `
        <table cellpadding="0" cellspacing="0" border="0" style="font-family: 'Segoe UI', Tahoma, sans-serif; font-size: ${baseFontSize}pt; line-height: 1.35; color: #000000;">
            <tr>
                ${logoHTML ? `
                <td style="padding-right: 14px; vertical-align: top;">
                    ${logoHTML}
                </td>
                ` : ''}
                <td style="vertical-align: top;">
                    <table cellpadding="0" cellspacing="0" border="0">
                        ${escapedName ? `
                        <tr>
                            <td style="font-weight: 600; font-size: ${baseFontSize + 1}pt; padding-bottom: 3px; color: #0078d4;">
                                ${escapedName}
                            </td>
                        </tr>
                        ` : ''}
                        ${escapedTitle ? `
                        <tr>
                            <td style="color: #666666; padding-bottom: 3px; font-size: ${baseFontSize}pt;">
                                ${escapedTitle}
                            </td>
                        </tr>
                        ` : ''}
                        ${escapedCompany ? `
                        <tr>
                            <td style="color: #666666; padding-bottom: 3px; font-size: ${baseFontSize}pt;">
                                ${escapedCompany}
                            </td>
                        </tr>
                        ` : ''}
                        ${escapedAddress ? `
                        <tr>
                            <td style="color: #666666; padding-bottom: 3px; font-size: ${baseFontSize}pt;">
                                ${escapedAddress}
                            </td>
                        </tr>
                        ` : ''}
                        ${contactLine ? `
                        <tr>
                            <td style="color: #666666; padding-top: 6px; font-size: ${baseFontSize}pt;">
                                ${contactLine}
                            </td>
                        </tr>
                        ` : ''}
                        ${escapedDisclaimer ? `
                        <tr>
                            <td style="color: #666666; padding-top: 10px; font-size: ${baseFontSize - 1}pt; font-style: italic;">
                                ${escapedDisclaimer}
                            </td>
                        </tr>
                        ` : ''}
                    </table>
                </td>
            </tr>
        </table>
    `;
}

/**
 * The signature as it goes into an email, in the selected layout. Whitespace from the
 * templates is removed: Gmail limits signatures to 10,000 characters.
 */
function buildSignature(data) {
    return generateStandardSignature(prepareSignatureData(data))
        .replace(/\s*\n\s*/g, ' ')
        .replace(/> </g, '><')
        .trim();
}

function updatePreview() {
    const data = getInputData();
    preview.innerHTML = generateSignatureHTML(data);
    mailFrom.textContent = [data.name, data.email && `<${data.email}>`].filter(Boolean).join(' ') || 'You';
}

// Fallback for browsers without ClipboardItem: copy a rendered, off-screen signature
// so the clipboard gets rich content rather than HTML source.
function copyRenderedHTML(html) {
    const holder = document.createElement('div');
    holder.innerHTML = html;
    holder.style.cssText = 'position: fixed; left: -9999px; background: #ffffff;';
    document.body.appendChild(holder);
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(holder);
    selection.removeAllRanges();
    selection.addRange(range);
    const copied = document.execCommand('copy');
    selection.removeAllRanges();
    holder.remove();
    return copied;
}

/** Copies the signature; resolves to whether it reached the clipboard. */
async function copySignature() {
    const data = getInputData();
    if (!hasSignatureData(data)) {
        showToast('Please enter your signature details before copying.');
        return false;
    }

    const linkedLogo = getLinkedLogoUrl();
    if (linkedLogo && !logoSizes.has(linkedLogo)) {
        showToast('Still checking your logo link. Try again in a moment.');
        return false;
    }

    const html = buildSignature(data);
    let copied;
    try {
        await navigator.clipboard.write([new ClipboardItem({
            'text/html': new Blob([html], { type: 'text/html' }),
            'text/plain': new Blob([generatePlainTextSignature(data)], { type: 'text/plain' })
        })]);
        copied = true;
    } catch (err) {
        copied = copyRenderedHTML(html);
    }
    if (!copied) {
        showToast('Could not copy. Please use Export HTML instead.');
    } else if (getLogo()?.embedded) {
        showToast('Copied, but Gmail will not show an uploaded logo. Use an image link instead.');
    } else {
        showToast('Signature copied to clipboard!');
    }
    return copied;
}

function exportSignatureHTML() {
    const data = getInputData();
    
    // Validate that there's some data to export
    if (!hasSignatureData(data)) {
        showToast('Please enter your signature details before exporting.');
        return;
    }
    

    // Generate HTML using the currently selected layout
    const signatureHTML = buildSignature(data);

    // Create a complete HTML document that will work in email clients
    const fullHTML = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Email Signature</title>
</head>
<body style="margin: 0; padding: 20px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
${signatureHTML}
</body>
</html>`;

    // Create a blob and download it
    const blob = new Blob([fullHTML], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'email-signature.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showToast('Signature HTML exported successfully!');
}

let toastTimeout;
function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

copyBtn.addEventListener('click', copySignature);
document.getElementById('mobileCopyBtn').addEventListener('click', copySignature);
undoBtn.addEventListener('click', undo);
redoBtn.addEventListener('click', redo);
const exportBtn = document.getElementById('exportBtn');
exportBtn.addEventListener('click', exportSignatureHTML);
howToBtn.addEventListener('click', () => modal.showModal());
sendTestBtn.addEventListener('click', sendTestEmail);
modalClose.addEventListener('click', () => modal.close());
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.close();
    }
});

async function sendTestEmail() {
    const data = getInputData();
    
    if (!data.email) {
        showToast('Please enter your email address to send a test email.');
        return;
    }

    const emailValidation = validateEmail(data.email);
    if (!emailValidation.valid) {
        showToast('Please enter a valid email address.');
        return;
    }

    // mailto: links only support plain text, so put the formatted signature on the
    // clipboard for the user to paste.
    if (!await copySignature()) return;

    const subject = 'Email Signature Test';
    const body = 'Paste your signature below this line (Ctrl/Cmd+V), then send:\n\n';
    
    // Create mailto link with properly encoded parameters to prevent injection
    const mailtoLink = `mailto:${encodeURIComponent(data.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    try {
        window.location.href = mailtoLink;
        showToast('Signature copied. Paste it into the email that opens.');
    } catch (e) {
        showToast('Could not open email client. Please copy your signature manually.');
    }
}


// Save/Load functionality
const STORAGE_KEY = 'emailSignatureData';
const saveBtn = document.getElementById('saveBtn');
const loadBtn = document.getElementById('loadBtn');
const clearBtn = document.getElementById('clearBtn');

function getCurrentSignatureData() {
    return {
        brand: currentBrandKey,
        name: inputs.name.value,
        title: inputs.title.value,
        company: inputs.company.value,
        email: inputs.email.value,
        phone: inputs.phone.value,
        website: inputs.website.value,
        logoUrl: inputs.logoUrl.value,
        logoSize: logoSizes.get(getLinkedLogoUrl()),
        bookMe: inputs.bookMe.value,
        address: inputs.address.value,
        disclaimer: inputs.disclaimer.value,
        layout: currentLayout,
        logoDataUrl: logoDataUrl,
        fontSize: currentFontSize,
        showIcons: showIcons
    };
}

function isFormEmpty() {
    const isDefaultBrand = currentBrandKey === 'default';
    return isDefaultBrand &&
           !inputs.name.value && 
           !inputs.title.value && 
           !inputs.company.value && 
           !inputs.email.value && 
           !inputs.phone.value && 
           !inputs.website.value &&
           !inputs.bookMe.value &&
           !inputs.address.value &&
           !inputs.disclaimer.value &&
           !inputs.logoUrl.value &&
           !logoDataUrl &&
           currentFontSize === 14 &&
           showIcons === true;
}

function setBrand(brandKey) {
    if (!Object.hasOwn(brandPresets, brandKey)) {
        brandKey = 'default';
    }
    currentBrandKey = brandKey;
    currentBrand = brandPresets[brandKey];
    brandSwatches.querySelector(`input[value="${brandKey}"]`).checked = true;
    brandColorName.textContent = currentBrand.name;
    updatePreview();
}

function saveSignatureData() {
    const data = getCurrentSignatureData();
    
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        showToast('Signature saved successfully!');
    } catch (e) {
        showToast('Failed to save signature. Storage may be full.');
        console.error('Save error:', e);
    }
}

function loadSignatureData(silent = false) {
    try {
        const savedData = localStorage.getItem(STORAGE_KEY);
        if (!savedData) {
            if (!silent) {
                showToast('No saved signature found.');
            }
            return false;
        }
        
        const data = JSON.parse(savedData);
        
        // Load brand
        if (data.brand) {
            setBrand(data.brand);
        }
        
        // Load form values with basic sanitization
        if (data.name !== undefined && typeof data.name === 'string') {
            inputs.name.value = data.name.substring(0, 100); // Limit length
        }
        if (data.title !== undefined && typeof data.title === 'string') {
            inputs.title.value = data.title.substring(0, 100);
        }
        if (data.company !== undefined && typeof data.company === 'string') {
            inputs.company.value = data.company.substring(0, 100);
        }
        if (data.email !== undefined && typeof data.email === 'string') {
            inputs.email.value = data.email.substring(0, 100);
        }
        if (data.phone !== undefined && typeof data.phone === 'string') {
            inputs.phone.value = data.phone.substring(0, 50);
        }
        if (data.website !== undefined && typeof data.website === 'string') {
            inputs.website.value = data.website.substring(0, 200);
        }
        if (typeof data.logoUrl === 'string') {
            inputs.logoUrl.value = data.logoUrl.substring(0, 2000);
            // Reuse the saved size so the logo is ready at once, even offline
            const linked = getLinkedLogoUrl();
            if (linked && data.logoSize?.width > 0 && data.logoSize?.height > 0) {
                logoSizes.set(linked, { width: Number(data.logoSize.width), height: Number(data.logoSize.height) });
            }
        }
        if (data.bookMe !== undefined && typeof data.bookMe === 'string') {
            inputs.bookMe.value = data.bookMe.substring(0, 200);
        }
        if (data.address !== undefined && typeof data.address === 'string') {
            inputs.address.value = data.address.substring(0, 200);
        }
        if (data.disclaimer !== undefined && typeof data.disclaimer === 'string') {
            inputs.disclaimer.value = data.disclaimer.substring(0, 500);
        }
        
        // Load layout with validation
        if (data.layout && (data.layout === 'vertical' || data.layout === 'horizontal')) {
            currentLayout = data.layout;
            const layoutRadio = document.getElementById(`layout${data.layout.charAt(0).toUpperCase() + data.layout.slice(1)}`);
            if (layoutRadio) {
                layoutRadio.checked = true;
            }
        }

        // Load font size
        if (data.fontSize !== undefined && typeof data.fontSize === 'number' && data.fontSize >= 10 && data.fontSize <= 18) {
            currentFontSize = data.fontSize;
            fontSizeInput.value = currentFontSize;
            fontSizeValue.textContent = `${currentFontSize}px`;
        }

        // Load show icons
        if (data.showIcons !== undefined && typeof data.showIcons === 'boolean') {
            showIcons = data.showIcons;
            showIconsCheckbox.checked = showIcons;
        }
        
        // Load logo with enhanced validation
        // Block all SVG variants (data:image/svg and data:image/svg+xml) for security
        if (data.logoDataUrl && typeof data.logoDataUrl === 'string' && 
            data.logoDataUrl.startsWith('data:image/') && 
            !data.logoDataUrl.startsWith('data:image/svg+xml') &&
            !data.logoDataUrl.startsWith('data:image/svg') &&
            data.logoDataUrl.length < 3 * 1024 * 1024) { // A 2MB upload grows by a third as base64
            setUploadedLogo(data.logoDataUrl);
        }
        
        refreshLogos();
        syncClearButtons();
        updatePreview();
        if (!silent) {
            showToast('Signature loaded successfully!');
        }
        return true;
    } catch (e) {
        if (!silent) {
            showToast('Failed to load signature data.');
        }
        console.error('Load error:', e);
        return false;
    }
}

function clearSignatureData() {
    try {
        localStorage.removeItem(STORAGE_KEY);
        
        // Clear brand
        setBrand('default');
        
        // Clear all text fields
        Object.values(inputs).forEach(input => {
            input.value = '';
            input.classList.remove('input-error');
            input.removeAttribute('aria-invalid');
        });
        document.querySelectorAll('.error').forEach(el => { el.textContent = ''; });
        syncClearButtons();

        // Reset font size and icons
        currentFontSize = 14;
        fontSizeInput.value = currentFontSize;
        fontSizeValue.textContent = `${currentFontSize}px`;
        showIcons = true;
        showIconsCheckbox.checked = true;
        
        // Reset layout
        currentLayout = 'vertical';
        const verticalRadio = document.getElementById('layoutVertical');
        if (verticalRadio) {
            verticalRadio.checked = true;
        }
        
        // Clear logo
        setUploadedLogo(null);
        
        updatePreview();
        saveToHistory();
        showToast('Saved signature cleared!');
    } catch (e) {
        showToast('Failed to clear signature data.');
        console.error('Clear error:', e);
    }
}

function autoSave() {
    try {
        const data = getCurrentSignatureData();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
        console.error('Auto-save error:', e);
    }
}

// Add event listeners for save/load/clear buttons
saveBtn.addEventListener('click', saveSignatureData);
loadBtn.addEventListener('click', () => {
    if (loadSignatureData()) saveToHistory();
});
clearBtn.addEventListener('click', clearSignatureData);

// Add auto-save on input changes
Object.entries(inputs).forEach(([key, input]) => {
    input.addEventListener('input', autoSave);
    input.addEventListener('change', autoSave);
});

// Auto-save when layout changes
layoutRadios.forEach(radio => {
    radio.addEventListener('change', autoSave);
});

// Initialize
setBrand(currentBrandKey);

// Auto-load saved data on page load only if form is empty
if (isFormEmpty()) {
    loadSignatureData(true); // silent = true to not show toast on initial load
}

// Start history from the loaded state so undo cannot go back to a blank form
saveToHistory();
