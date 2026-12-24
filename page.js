// 1. A Copy button on every install line.
for (const box of document.querySelectorAll('.install')) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'Copy';
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(box.querySelector('code').textContent);
      button.textContent = 'Copied';
    } catch {
      button.textContent = 'Select it';
      getSelection().selectAllChildren(box.querySelector('code'));
    }
    setTimeout(() => { button.textContent = 'Copy'; }, 1500);
  });
  box.append(button);
}

// 2. The current version of each tool, read from the first line of its ado-file
//    on GitHub (the same line that Stata's -which- shows). If that fails, the
//    number typed in index.html stays.
for (const label of document.querySelectorAll('.version')) {
  fetch('https://raw.githubusercontent.com/arehman10/' + label.dataset.ado, { headers: { Range: 'bytes=0-199' } })
    .then(reply => reply.ok ? reply.text() : '')
    .then(text => {
      const found = text.split('\n')[0].match(/\d+\.\d+(\.\d+)?/);
      if (found) label.textContent = found[0];
    })
    .catch(() => {});
}
