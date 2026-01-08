document.addEventListener('keydown', function(e) {
  // Only handle Home and End keys
  if (e.key !== 'Home' && e.key !== 'End') return;
  
  // Check if we're in a text input element
  const target = e.target;
  const isTextInput = target.matches('input[type="text"], input[type="search"], input[type="url"], input[type="email"], input[type="password"], input:not([type]), textarea, [contenteditable="true"]');
  
  if (!isTextInput) return;
  
  e.preventDefault();
  e.stopPropagation();
  
  if (target.isContentEditable) {
    // Handle contenteditable elements
    const selection = window.getSelection();
    const range = selection.getRangeAt(0);
    const node = range.startContainer;
    
    if (e.key === 'Home') {
      range.setStart(node, 0);
      range.collapse(true);
    } else {
      range.setStart(node, node.textContent.length);
      range.collapse(true);
    }
    selection.removeAllRanges();
    selection.addRange(range);
  } else {
    // Handle input/textarea elements
    if (e.key === 'Home') {
      const pos = target.value.lastIndexOf('\n', target.selectionStart - 1);
      target.selectionStart = target.selectionEnd = pos + 1;
    } else {
      const pos = target.value.indexOf('\n', target.selectionStart);
      target.selectionStart = target.selectionEnd = pos === -1 ? target.value.length : pos;
    }
  }
}, true);