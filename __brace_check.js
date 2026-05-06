// Brace balance checker - ignores strings, comments, regex
const fs = require('fs');
const src = fs.readFileSync('server.js', 'utf8');
const lines = src.split(/\r?\n/);

let depth = 0;
let inSingleLineComment = false;
let inMultiLineComment = false;
let inString = false;
let stringChar = '';
let inTemplate = false;

const issues = [];

for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const prevDepth = depth;
    
    for (let j = 0; j < line.length; j++) {
        const ch = line[j];
        const next = line[j + 1] || '';
        const prev = j > 0 ? line[j - 1] : '';
        
        // Handle multi-line comment
        if (inMultiLineComment) {
            if (ch === '*' && next === '/') {
                inMultiLineComment = false;
                j++; // skip /
            }
            continue;
        }
        
        // Handle string
        if (inString) {
            if (ch === '\\') {
                j++; // skip escaped char
                continue;
            }
            if (ch === stringChar) {
                inString = false;
            }
            continue;
        }
        
        // Handle template literal
        if (inTemplate) {
            if (ch === '\\') {
                j++;
                continue;
            }
            if (ch === '`') {
                inTemplate = false;
            }
            // Note: we skip ${} inside templates for simplicity
            continue;
        }
        
        // Start of single-line comment
        if (ch === '/' && next === '/') {
            break; // rest of line is comment
        }
        
        // Start of multi-line comment
        if (ch === '/' && next === '*') {
            inMultiLineComment = true;
            j++; // skip *
            continue;
        }
        
        // Start of string
        if (ch === '"' || ch === "'") {
            inString = true;
            stringChar = ch;
            continue;
        }
        
        // Start of template literal
        if (ch === '`') {
            inTemplate = true;
            continue;
        }
        
        // Count braces
        if (ch === '{') depth++;
        if (ch === '}') depth--;
        
        if (depth < 0) {
            issues.push({ line: i + 1, msg: 'Depth went negative!', depth });
        }
    }
    
    // Report significant changes
    if (depth !== prevDepth && (i + 1) % 1000 === 0) {
        // periodic report
    }
}

console.log('Final depth:', depth);
if (depth !== 0) {
    console.log('PROBLEM: Expected depth 0, got', depth);
    
    // Now find where the imbalance occurs by scanning backwards
    // Re-scan to find the last line where depth > 0 at end
    let d2 = 0;
    let lastPositive = 0;
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        let inStr2 = false, strCh2 = '', inML2 = false, inTpl2 = false;
        // simplified re-scan
        for (let j = 0; j < line.length; j++) {
            const ch = line[j];
            const next2 = line[j+1] || '';
            if (inML2) { if (ch==='*' && next2==='/') { inML2=false; j++; } continue; }
            if (inStr2) { if (ch==='\\') { j++; continue; } if (ch===strCh2) inStr2=false; continue; }
            if (inTpl2) { if (ch==='\\') { j++; continue; } if (ch==='`') inTpl2=false; continue; }
            if (ch==='/' && next2==='/') break;
            if (ch==='/' && next2==='*') { inML2=true; j++; continue; }
            if (ch==='"' || ch==="'") { inStr2=true; strCh2=ch; continue; }
            if (ch==='`') { inTpl2=true; continue; }
            if (ch==='{') d2++;
            if (ch==='}') d2--;
        }
        if (d2 > 0) lastPositive = i + 1;
    }
    console.log('Last line where depth > 0:', lastPositive);
    
    // Also find the line where depth first becomes final value (not returning to 0)
    d2 = 0;
    let lastZero = 0;
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        let inStr2 = false, strCh2 = '', inML2 = false, inTpl2 = false;
        for (let j = 0; j < line.length; j++) {
            const ch = line[j];
            const next2 = line[j+1] || '';
            if (inML2) { if (ch==='*' && next2==='/') { inML2=false; j++; } continue; }
            if (inStr2) { if (ch==='\\') { j++; continue; } if (ch===strCh2) inStr2=false; continue; }
            if (inTpl2) { if (ch==='\\') { j++; continue; } if (ch==='`') inTpl2=false; continue; }
            if (ch==='/' && next2==='/') break;
            if (ch==='/' && next2==='*') { inML2=true; j++; continue; }
            if (ch==='"' || ch==="'") { inStr2=true; strCh2=ch; continue; }
            if (ch==='`') { inTpl2=true; continue; }
            if (ch==='{') d2++;
            if (ch==='}') d2--;
        }
        if (d2 === 0) lastZero = i + 1;
    }
    console.log('Last line where depth returns to 0:', lastZero);
}

if (issues.length > 0) {
    console.log('\nIssues found:');
    issues.forEach(iss => console.log(`  Line ${iss.line}: ${iss.msg} (depth=${iss.depth})`));
}
