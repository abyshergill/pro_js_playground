
        lucide.createIcons();

        let editorInstance; 
        const preview = document.getElementById('preview');
        
        // --- Tab & File Management ---
        let fileCounter = 2;
        let activeTabId = 'file1';
        let fileOrder = ['file1', 'file2']; // Keeps track of left-to-right execution order
        const files = {}; 

        const codeFile1 = `// utils.js (This file runs first)
// Anything defined here can be used in tabs to the right!

function calculateTax(price) {
    return price * 0.05;
}

const storeName = "My Tech Shop";`;

        const codeFile2 = `// main.js (This file runs second)

// I can call the function and variable from utils.js directly!
const itemPrice = 100;
const totalTax = calculateTax(itemPrice);

console.log("Welcome to " + storeName);
console.log("Your tax is: $" + totalTax);`;

        // --- Layout Resizing Logic ---
        const resizer = document.getElementById('resizer');
        const leftPane = document.getElementById('left-pane');
        let isResizing = false;

        resizer.addEventListener('mousedown', () => {
            isResizing = true;
            document.body.style.cursor = 'col-resize';
            preview.style.pointerEvents = 'none'; 
        });

        document.addEventListener('mousemove', (e) => {
            if (!isResizing) return;
            let newWidth = (e.clientX / window.innerWidth) * 100;
            if (newWidth < 10) newWidth = 10;
            if (newWidth > 90) newWidth = 90;
            leftPane.style.width = newWidth + '%';
        });

        document.addEventListener('mouseup', () => {
            if (isResizing) {
                isResizing = false;
                document.body.style.cursor = 'default';
                preview.style.pointerEvents = 'auto'; 
            }
        });

        // 1. Load Monaco Editor
        require.config({ paths: { 'vs': 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.45.0/min/vs' }});
        require(['vs/editor/editor.main'], function() {
            document.getElementById('loading').style.display = 'none';

            // Create models
            files['file1'] = { name: 'utils.js', model: monaco.editor.createModel(codeFile1, 'javascript') };
            files['file2'] = { name: 'main.js', model: monaco.editor.createModel(codeFile2, 'javascript') };

            editorInstance = monaco.editor.create(document.getElementById('editor-container'), {
                model: files[activeTabId].model,
                language: 'javascript',
                theme: 'vs-dark', 
                automaticLayout: true, 
                fontSize: 14,
                fontFamily: 'Consolas, monospace',
                minimap: { enabled: false }
            });

            const resizeObserver = new ResizeObserver(() => editorInstance.layout());
            resizeObserver.observe(document.getElementById('editor-container'));

            renderTabs();
            runCode();
            
            editorInstance.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, function() {
                runCode();
            });
        });

        // 2. Tab Functions
        function renderTabs() {
            const container = document.getElementById('tabs-container');
            container.innerHTML = '';
            
            fileOrder.forEach(id => {
                const tab = document.createElement('div');
                tab.className = `tab ${id === activeTabId ? 'active' : ''}`;
                
                // Tab Name Area (Click to switch, Double-click to rename)
                const nameArea = document.createElement('div');
                nameArea.className = 'tab-name';
                nameArea.innerHTML = `<i data-lucide="file-code-2" size="14"></i> <span>${files[id].name}</span>`;
                nameArea.onclick = () => switchTab(id);
                nameArea.ondblclick = () => renameTab(id);
                tab.appendChild(nameArea);

                // Tab Close Area (Hide if it's the only tab left)
                if (fileOrder.length > 1) {
                    const closeBtn = document.createElement('div');
                    closeBtn.className = 'tab-close';
                    closeBtn.innerHTML = `<i data-lucide="x" size="14"></i>`;
                    closeBtn.onclick = (e) => {
                        e.stopPropagation(); // Prevents triggering the tab switch
                        closeTab(id);
                    };
                    tab.appendChild(closeBtn);
                }

                container.appendChild(tab);
            });
            lucide.createIcons();
        }

        function switchTab(id) {
            activeTabId = id;
            editorInstance.setModel(files[id].model);
            renderTabs();
        }

        function addNewTab() {
            fileCounter++;
            const newId = `file${fileCounter}`;
            files[newId] = {
                name: `script${fileCounter}.js`,
                model: monaco.editor.createModel('// New File\n\n', 'javascript')
            };
            fileOrder.push(newId);
            switchTab(newId);
        }

        function renameTab(id) {
            const currentName = files[id].name;
            const newName = prompt("Rename file:", currentName);
            if (newName && newName.trim() !== "") {
                files[id].name = newName.trim();
                renderTabs();
            }
        }

        function closeTab(id) {
            if (fileOrder.length <= 1) return; // Prevent deleting the last tab

            // Clean up memory
            files[id].model.dispose();
            delete files[id];

            // Remove from execution order
            fileOrder = fileOrder.filter(f => f !== id);

            // If we closed the active tab, switch to the first available one
            if (activeTabId === id) {
                switchTab(fileOrder[0]);
            } else {
                renderTabs();
            }
        }

        // 3. Font Controls
        function changeFontSize() {
            if (!editorInstance) return;
            const newSize = parseInt(document.getElementById('fontSizeSelector').value);
            editorInstance.updateOptions({ fontSize: newSize });
        }

        function changeFontFamily() {
            if (!editorInstance) return;
            const newFont = document.getElementById('fontFamilySelector').value;
            editorInstance.updateOptions({ fontFamily: newFont });
        }

        // 4. Run Code Function (Executes left-to-right)
        function runCode() {
            if (!editorInstance) return; 
            
            let combinedCode = '';
            // It reads fileOrder, ensuring left-to-right execution
            fileOrder.forEach(id => {
                combinedCode += `\n/* --- ${files[id].name} --- */\n`;
                combinedCode += files[id].model.getValue() + '\n';
            });

            const currentTheme = document.documentElement.getAttribute('data-theme');
            const bgColor = currentTheme === 'dark' ? '#111827' : '#ffffff';
            const textColor = currentTheme === 'dark' ? '#f9fafb' : '#1f2937';
            const logBorder = currentTheme === 'dark' ? '#374151' : '#eee';

            const html = `
                <!DOCTYPE html>
                <html>
                    <head>
                        <style>
                            body { 
                                font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; 
                                padding: 20px; 
                                margin: 0;
                                background-color: ${bgColor};
                                color: ${textColor};
                                transition: background-color 0.3s, color 0.3s;
                            }
                            .console-log {
                                border-top: 1px solid ${logBorder};
                                padding: 8px 5px;
                                font-family: Consolas, monospace;
                                font-size: 13px;
                                white-space: pre-wrap;
                            }
                            .console-error {
                                color: #ef4444; 
                                padding: 10px; 
                                background: ${currentTheme === 'dark' ? '#450a0a' : '#fff1f1'}; 
                                border: 1px solid #ef4444; 
                                font-family: monospace;
                                margin-top: 10px;
                                border-radius: 4px;
                                white-space: pre-wrap;
                            }
                        </style>
                    </head>
                    <body>
                        <script>
                            window.addEventListener('message', (event) => {
                                if (event.data.theme === 'dark') {
                                    document.body.style.backgroundColor = '#111827';
                                    document.body.style.color = '#f9fafb';
                                } else if (event.data.theme === 'light') {
                                    document.body.style.backgroundColor = '#ffffff';
                                    document.body.style.color = '#1f2937';
                                }
                            });

                            const originalLog = console.log;
                            console.log = function(...args) {
                                originalLog(...args);
                                const logDiv = document.createElement('div');
                                logDiv.className = 'console-log';
                                logDiv.textContent = '> ' + args.join(' ');
                                document.body.appendChild(logDiv);
                            };
                            try {
                                ${combinedCode}
                            } catch (err) {
                                document.body.innerHTML += '<div class="console-error">' + err + '</div>';
                            }
                        <\/script>
                    </body>
                </html>
            `;

            const blob = new Blob([html], { type: 'text/html' });
            const url = URL.createObjectURL(blob);
            
            if (preview.src) URL.revokeObjectURL(preview.src);
            preview.src = url;
        }

        // 5. Theme Toggle
        function toggleTheme() {
            const html = document.documentElement;
            const themeBtn = document.getElementById('themeBtn');
            const currentTheme = html.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            html.setAttribute('data-theme', newTheme);
            themeBtn.innerHTML = newTheme === 'dark' ? '<i data-lucide="sun"></i>' : '<i data-lucide="moon"></i>';
            lucide.createIcons();

            if (editorInstance) {
                monaco.editor.setTheme(newTheme === 'dark' ? 'vs-dark' : 'vs-light');
            }

            if (preview.contentWindow) {
                preview.contentWindow.postMessage({ theme: newTheme }, '*');
            }
        }