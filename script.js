// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initExcelToTuple();
    initDateDiff();
    initBase64();
    initJsonFormatter();
    initSqlFormatter();
    initFullscreenModal();
});

// Navigation
function initNavigation() {
    const navLinks = document.querySelectorAll('[data-page]');
    const pages = document.querySelectorAll('.page');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.getAttribute('data-page');
            
            // Hide all pages
            pages.forEach(page => page.classList.remove('active'));
            
            // Show selected page
            const selectedPage = document.getElementById(pageId);
            if (selectedPage) {
                selectedPage.classList.add('active');
            }
            
            // Update active nav link
            document.querySelectorAll('.nav-link').forEach(navLink => {
                navLink.classList.remove('active');
            });
            this.classList.add('active');
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });
}

// Excel to Tuple Converter
function initExcelToTuple() {
    const convertBtn = document.getElementById('convert-tuple');
    const copyBtn = document.getElementById('copy-tuple');
    const input = document.getElementById('excel-input');
    const output = document.getElementById('tuple-output');
    
    if (convertBtn) {
        convertBtn.addEventListener('click', function() {
            const inputText = input.value.trim();
            if (!inputText) {
                output.value = 'Please enter some data';
                return;
            }
            
            // Split by newlines and filter empty lines
            const values = inputText.split('\n')
                .map(line => line.trim())
                .filter(line => line !== '');
            
            if (values.length === 0) {
                output.value = 'No valid data found';
                return;
            }
            
            // Convert to tuple format
            // Check if values are numbers or strings
            const formattedValues = values.map(val => {
                // Try to parse as number
                const num = Number(val);
                if (!isNaN(num) && val !== '') {
                    return num;
                } else {
                    // Escape single quotes and wrap in quotes
                    return `'${val.replace(/'/g, "''")}'`;
                }
            });
            
            const tupleStr = `(${formattedValues.join(', ')})`;
            output.value = tupleStr;
        });
    }
    
    if (copyBtn) {
        copyBtn.addEventListener('click', function() {
            if (output.value) {
                navigator.clipboard.writeText(output.value).then(() => {
                    showToast('Copied to clipboard!');
                });
            }
        });
    }
}

// Date Difference Calculator
function initDateDiff() {
    const calcBtn = document.getElementById('calc-diff');
    const startDate = document.getElementById('start-date');
    const endDate = document.getElementById('end-date');
    const resultBox = document.getElementById('date-result');
    
    // Set today's date as default
    if (startDate && endDate) {
        const today = new Date().toISOString().split('T')[0];
        startDate.value = today;
        endDate.value = today;
    }
    
    if (calcBtn) {
        calcBtn.addEventListener('click', function() {
            const start = new Date(startDate.value);
            const end = new Date(endDate.value);
            
            if (!startDate.value || !endDate.value) {
                resultBox.innerHTML = '<p>Please select both dates</p>';
                return;
            }
            
            // Calculate difference
            const diffTime = Math.abs(end - start);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            const diffWeeks = Math.floor(diffDays / 7);
            const diffMonths = Math.floor(diffDays / 30.44);
            const diffYears = Math.floor(diffDays / 365.25);
            
            // Calculate detailed breakdown
            const years = Math.floor(diffDays / 365.25);
            const remainingDaysAfterYears = diffDays - (years * 365.25);
            const months = Math.floor(remainingDaysAfterYears / 30.44);
            const days = Math.floor(remainingDaysAfterYears - (months * 30.44));
            
            const direction = end >= start ? 'later' : 'earlier';
            
            resultBox.innerHTML = `
                <div class="result-value">${diffDays} Days</div>
                <p>${end.toDateString()} is ${diffDays} days ${direction} than ${start.toDateString()}</p>
                <div class="result-details">
                    <div class="result-detail">
                        <div class="result-detail-value">${years}</div>
                        <div class="result-detail-label">Years</div>
                    </div>
                    <div class="result-detail">
                        <div class="result-detail-value">${diffMonths}</div>
                        <div class="result-detail-label">Months</div>
                    </div>
                    <div class="result-detail">
                        <div class="result-detail-value">${diffWeeks}</div>
                        <div class="result-detail-label">Weeks</div>
                    </div>
                    <div class="result-detail">
                        <div class="result-detail-value">${diffDays}</div>
                        <div class="result-detail-label">Days</div>
                    </div>
                </div>
                <p style="margin-top: 1rem; font-size: 0.95rem;">Approximately: ${years} years, ${months} months, ${days} days</p>
            `;
        });
    }
}

// Base64 Encoder/Decoder
function initBase64() {
    const encodeBtn = document.getElementById('encode-base64');
    const decodeBtn = document.getElementById('decode-base64');
    const copyBtn = document.getElementById('copy-base64');
    const input = document.getElementById('base64-input');
    const output = document.getElementById('base64-output');
    
    if (encodeBtn) {
        encodeBtn.addEventListener('click', function() {
            try {
                const text = input.value;
                if (!text) {
                    output.value = 'Please enter some text to encode';
                    return;
                }
                const encoded = btoa(unescape(encodeURIComponent(text)));
                output.value = encoded;
            } catch (e) {
                output.value = 'Error encoding: ' + e.message;
            }
        });
    }
    
    if (decodeBtn) {
        decodeBtn.addEventListener('click', function() {
            try {
                const text = input.value;
                if (!text) {
                    output.value = 'Please enter Base64 text to decode';
                    return;
                }
                const decoded = decodeURIComponent(escape(atob(text)));
                output.value = decoded;
            } catch (e) {
                output.value = 'Error decoding: Invalid Base64 string';
            }
        });
    }
    
    if (copyBtn) {
        copyBtn.addEventListener('click', function() {
            if (output.value) {
                navigator.clipboard.writeText(output.value).then(() => {
                    showToast('Copied to clipboard!');
                });
            }
        });
    }
}

// JSON Formatter
function initJsonFormatter() {
    const formatBtn = document.getElementById('format-json');
    const minifyBtn = document.getElementById('minify-json');
    const copyBtn = document.getElementById('copy-json');
    const fullscreenBtn = document.getElementById('fullscreen-json');
    const input = document.getElementById('json-input');
    const output = document.getElementById('json-output');
    
    if (formatBtn) {
        formatBtn.addEventListener('click', function() {
            try {
                const text = input.value.trim();
                if (!text) {
                    output.value = 'Please enter JSON to format';
                    return;
                }
                const json = JSON.parse(text);
                const formatted = JSON.stringify(json, null, 2);
                output.value = formatted;
            } catch (e) {
                output.value = 'Error: Invalid JSON\n\n' + e.message;
            }
        });
    }
    
    if (minifyBtn) {
        minifyBtn.addEventListener('click', function() {
            try {
                const text = input.value.trim();
                if (!text) {
                    output.value = 'Please enter JSON to minify';
                    return;
                }
                const json = JSON.parse(text);
                const minified = JSON.stringify(json);
                output.value = minified;
            } catch (e) {
                output.value = 'Error: Invalid JSON\n\n' + e.message;
            }
        });
    }
    
    if (copyBtn) {
        copyBtn.addEventListener('click', function() {
            if (output.value) {
                navigator.clipboard.writeText(output.value).then(() => {
                    showToast('Copied to clipboard!');
                });
            }
        });
    }
    
    if (fullscreenBtn) {
        fullscreenBtn.addEventListener('click', function() {
            if (output.value) {
                openFullscreen('JSON Formatter', output.value);
            } else {
                showToast('Please format JSON first');
            }
        });
    }
}

// SQL Formatter
function initSqlFormatter() {
    const formatBtn = document.getElementById('format-sql');
    const minifyBtn = document.getElementById('minify-sql');
    const copyBtn = document.getElementById('copy-sql');
    const fullscreenBtn = document.getElementById('fullscreen-sql');
    const input = document.getElementById('sql-input');
    const output = document.getElementById('sql-output');
    
    if (formatBtn) {
        formatBtn.addEventListener('click', function() {
            const text = input.value.trim();
            if (!text) {
                output.value = 'Please enter SQL to format';
                return;
            }
            const formatted = formatSQL(text);
            output.value = formatted;
        });
    }
    
    if (minifyBtn) {
        minifyBtn.addEventListener('click', function() {
            const text = input.value.trim();
            if (!text) {
                output.value = 'Please enter SQL to minify';
                return;
            }
            const minified = text.replace(/\s+/g, ' ').trim();
            output.value = minified;
        });
    }
    
    if (copyBtn) {
        copyBtn.addEventListener('click', function() {
            if (output.value) {
                navigator.clipboard.writeText(output.value).then(() => {
                    showToast('Copied to clipboard!');
                });
            }
        });
    }
    
    if (fullscreenBtn) {
        fullscreenBtn.addEventListener('click', function() {
            if (output.value) {
                openFullscreen('SQL Formatter', output.value);
            } else {
                showToast('Please format SQL first');
            }
        });
    }
}

// Simple SQL Formatter
function formatSQL(sql) {
    const keywords = ['SELECT', 'FROM', 'WHERE', 'JOIN', 'LEFT JOIN', 'RIGHT JOIN', 
                     'INNER JOIN', 'OUTER JOIN', 'ON', 'AND', 'OR', 'ORDER BY', 
                     'GROUP BY', 'HAVING', 'LIMIT', 'OFFSET', 'INSERT INTO', 
                     'VALUES', 'UPDATE', 'SET', 'DELETE', 'CREATE TABLE', 
                     'ALTER TABLE', 'DROP TABLE', 'AS', 'DISTINCT', 'UNION', 
                     'CASE', 'WHEN', 'THEN', 'ELSE', 'END'];
    
    let formatted = sql;
    
    // Replace keywords with newline + keyword
    keywords.forEach(keyword => {
        const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
        formatted = formatted.replace(regex, `\n${keyword.toUpperCase()}`);
    });
    
    // Clean up extra whitespace
    formatted = formatted.replace(/\s+/g, ' ');
    
    // Add proper indentation
    const lines = formatted.split('\n');
    let indentLevel = 0;
    const indentedLines = lines.map(line => {
        line = line.trim();
        if (!line) return '';
        
        // Decrease indent for these keywords
        if (line.match(/^(FROM|WHERE|GROUP BY|ORDER BY|HAVING|LIMIT)/i)) {
            indentLevel = 1;
        } else if (line.match(/^(AND|OR)/i)) {
            indentLevel = 2;
        } else if (line.match(/^SELECT/i)) {
            indentLevel = 0;
        }
        
        return '  '.repeat(indentLevel) + line;
    });
    
    return indentedLines.join('\n').trim();
}

// Fullscreen Modal
let currentMatches = [];
let currentMatchIndex = -1;

function initFullscreenModal() {
    const modal = document.getElementById('fullscreen-modal');
    const closeBtn = document.getElementById('close-fullscreen');
    const searchInput = document.getElementById('fullscreen-search');
    const searchPrev = document.getElementById('search-prev');
    const searchNext = document.getElementById('search-next');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', closeFullscreen);
    }
    
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            performSearch(this.value);
        });
        
        searchInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                if (e.shiftKey) {
                    navigateSearch(-1);
                } else {
                    navigateSearch(1);
                }
            }
        });
    }
    
    if (searchPrev) {
        searchPrev.addEventListener('click', () => navigateSearch(-1));
    }
    
    if (searchNext) {
        searchNext.addEventListener('click', () => navigateSearch(1));
    }
    
    // Close on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeFullscreen();
        }
    });
}

function openFullscreen(title, content) {
    const modal = document.getElementById('fullscreen-modal');
    const titleElement = document.getElementById('fullscreen-mode-title');
    const textElement = document.getElementById('fullscreen-text');
    const searchInput = document.getElementById('fullscreen-search');
    
    titleElement.textContent = title;
    textElement.textContent = content;
    searchInput.value = '';
    currentMatches = [];
    currentMatchIndex = -1;
    updateSearchCount();
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeFullscreen() {
    const modal = document.getElementById('fullscreen-modal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

function performSearch(query) {
    const textElement = document.getElementById('fullscreen-text');
    const originalText = textElement.textContent;
    
    // Reset
    currentMatches = [];
    currentMatchIndex = -1;
    
    if (!query) {
        textElement.innerHTML = escapeHtml(originalText);
        updateSearchCount();
        return;
    }
    
    // Find all matches
    const regex = new RegExp(escapeRegExp(query), 'gi');
    let match;
    while ((match = regex.exec(originalText)) !== null) {
        currentMatches.push({
            index: match.index,
            length: query.length
        });
    }
    
    if (currentMatches.length > 0) {
        currentMatchIndex = 0;
        highlightMatches(originalText, query);
    } else {
        textElement.innerHTML = escapeHtml(originalText);
    }
    
    updateSearchCount();
}

function highlightMatches(text, query) {
    const textElement = document.getElementById('fullscreen-text');
    const regex = new RegExp(escapeRegExp(query), 'gi');
    let lastIndex = 0;
    let html = '';
    let matchIndex = 0;
    
    text.replace(regex, function(match, offset) {
        html += escapeHtml(text.substring(lastIndex, offset));
        const isCurrent = matchIndex === currentMatchIndex;
        html += `<mark class="${isCurrent ? 'current' : ''}">${escapeHtml(match)}</mark>`;
        lastIndex = offset + match.length;
        matchIndex++;
        return match;
    });
    
    html += escapeHtml(text.substring(lastIndex));
    textElement.innerHTML = html;
    
    // Scroll to current match
    if (currentMatchIndex >= 0) {
        const currentMark = textElement.querySelectorAll('mark')[currentMatchIndex];
        if (currentMark) {
            currentMark.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
}

function navigateSearch(direction) {
    if (currentMatches.length === 0) return;
    
    currentMatchIndex += direction;
    
    if (currentMatchIndex < 0) {
        currentMatchIndex = currentMatches.length - 1;
    } else if (currentMatchIndex >= currentMatches.length) {
        currentMatchIndex = 0;
    }
    
    const searchInput = document.getElementById('fullscreen-search');
    highlightMatches(document.getElementById('fullscreen-text').textContent, searchInput.value);
    updateSearchCount();
}

function updateSearchCount() {
    const countElement = document.getElementById('search-count');
    if (currentMatches.length > 0) {
        countElement.textContent = `${currentMatchIndex + 1} / ${currentMatches.length}`;
    } else {
        countElement.textContent = '';
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Toast notification
function showToast(message) {
    // Remove existing toast
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    // Create toast
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        background: var(--accent-primary);
        color: #000000;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 0 20px var(--accent-glow);
        z-index: 10001;
        animation: slideIn 0.3s ease-out;
        font-weight: 700;
    `;
    
    document.body.appendChild(toast);
    
    // Remove after 2 seconds
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => toast.remove(), 300);
    }, 2000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
