function toggleMenu() {
    document.querySelector('.menu').classList.toggle('active');
}

const pageLoader = document.getElementById('site-loader');

if (pageLoader) {
    const hidePageLoader = () => pageLoader.classList.add('is-hidden');

    window.addEventListener('load', hidePageLoader, { once: true });
    window.addEventListener('pageshow', event => {
        if (event.persisted) hidePageLoader();
    });

    document.addEventListener('click', event => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
            return;
        }

        const link = event.target.closest('a');
        if (!link || link.target || link.hasAttribute('download')) return;

        const destination = new URL(link.href, window.location.href);
        if (
            destination.origin !== window.location.origin ||
            (destination.pathname === window.location.pathname && destination.search === window.location.search)
        ) {
            return;
        }

        pageLoader.classList.remove('is-hidden');
    });
}