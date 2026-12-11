const boxes = {
  favicon: document.getElementById('favicon'),
  logos: document.getElementById('logos')
};

const SITE_NAMES = [
  ['claude.ai', 'Claude'],
  ['chatgpt.com', 'ChatGPT'],
  ['openai.com', 'ChatGPT'],
  ['antigravity', 'Antigravity']
];

chrome.tabs.query({ active: true, currentWindow: true }, ([tab]) => {
  const url = tab?.url || '';
  const match = SITE_NAMES.find(([key]) => url.includes(key));
  document.getElementById('site').textContent = match
    ? `正在奶龙化 ${match[1]}`
    : '打开 ChatGPT / Claude / Antigravity 试试';
});

chrome.storage.sync.get({ favicon: true, logos: true }, (stored) => {
  boxes.favicon.checked = stored.favicon;
  boxes.logos.checked = stored.logos;
});

for (const [key, box] of Object.entries(boxes)) {
  box.addEventListener('change', () => {
    chrome.storage.sync.set({ [key]: box.checked }, () => {
      chrome.tabs.query({ active: true, currentWindow: true }, ([tab]) => {
        if (tab?.id) {
          chrome.tabs.sendMessage(tab.id, {
            type: 'nailong:settings',
            settings: { favicon: boxes.favicon.checked, logos: boxes.logos.checked }
          });
        }
      });
    });
  });
}
