let currentFile = null;
let wrapEnabled = true;

function updateStatus() {
  const editor = document.getElementById('editor');
  const text = editor.value;

  document.getElementById('length').textContent = `${text.length} chars`;

  const pos = editor.selectionStart;
  const lines = text.substr(0, pos).split("\n");
  const line = lines.length;
  const col = lines[lines.length - 1].length + 1;

  document.getElementById('cursor').textContent = `Ln ${line}, Col ${col}`;
}

function newFile() {
  if (!confirm("Discard current changes?")) return;
  document.getElementById('editor').value = "";
  currentFile = null;
  updateStatus();
}

function openFile() {
  const picker = document.createElement('input');
  picker.type = 'file';
  picker.accept = '.txt,.md,.json,.js,.css,.html';

  picker.onchange = () => {
    const file = picker.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = e => {
      document.getElementById('editor').value = e.target.result;
      currentFile = file.name;
      updateStatus();
    };
    reader.readAsText(file);
  };

  picker.click();
}

function saveFile() {
  if (!currentFile) return saveAsFile();
  downloadFile(currentFile);
}

function saveAsFile() {
  const name = prompt("Save file as:", currentFile || "untitled.txt");
  if (!name) return;
  currentFile = name;
  downloadFile(name);
}

function downloadFile(filename) {
  const text = document.getElementById('editor').value;
  const blob = new Blob([text], { type: 'text/plain' });
  const a = document.createElement('a');

  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
}

function changeTheme() {
  const theme = document.getElementById('themeSelect').value;
  document.body.className = '';

  if (theme === 'light') document.body.classList.add('light-theme');
  if (theme === 'dracula') document.body.classList.add('dracula-theme');
  if (theme === 'monokai') document.body.classList.add('monokai-theme');
}

function toggleWrap() {
  wrapEnabled = !wrapEnabled;
  document.getElementById('editor').style.whiteSpace = wrapEnabled ? 'pre-wrap' : 'pre';
}

function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  sidebar.style.display = sidebar.style.display === 'none' ? 'block' : 'none';
}
