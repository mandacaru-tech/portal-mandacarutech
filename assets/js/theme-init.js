(() => {
    let theme;
    try {
        theme = localStorage.getItem('theme');
    } catch {
        // Usa a preferência do sistema quando o armazenamento está bloqueado.
    }

    if (theme !== 'light' && theme !== 'dark') {
        theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    document.documentElement.dataset.theme = theme;
})();
