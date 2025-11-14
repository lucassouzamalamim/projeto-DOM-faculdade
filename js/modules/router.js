const routes = {
    '/home': './pages/home.html',
    '/contato': './pages/contato.html'
};

const defaultRoute = '/home';

const getRouteFromHash = () => {
    const hash = window.location.hash || `#${defaultRoute}`;
    let route = hash.replace('#', '');

    if (!routes[route]) {
        route = defaultRoute;
        const desiredHash = `#${defaultRoute}`;
        if (window.location.hash !== desiredHash) {
            window.location.hash = desiredHash;
        }
    }

    return route;
};

export const loadPage = async () => {
    const route = getRouteFromHash();
    const templatePath = routes[route];

    try {
        const response = await fetch(templatePath);

        if (!response.ok) {
            throw new Error(`Não foi possível carregar o recurso: ${response.status}`);
        }

        const template = await response.text();
        return template;
    } catch (error) {
        console.error('Erro ao carregar a página:', error);
        return `<section class="error-state">
            <h1>Ops! Algo deu errado.</h1>
            <p>Não foi possível carregar o conteúdo solicitado. Tente novamente mais tarde.</p>
        </section>`;
    }
};

export const initRouter = (renderCallback) => {
    const renderRoute = async () => {
        const template = await loadPage();
        renderCallback(template);
    };

    window.addEventListener('hashchange', renderRoute);
    
    // Carregar a rota inicial
    if (!window.location.hash) {
        window.location.hash = `#${defaultRoute}`;
    }
    
    renderRoute();
};
