import { initRouter } from './modules/router.js';
import { renderTemplate } from './modules/templates.js';
import { handleFormSubmit } from './modules/validation.js';

document.addEventListener('DOMContentLoaded', () => {
    const appContainer = document.getElementById('app-container');

    if (!appContainer) {
        console.error('Elemento #app-container não encontrado.');
        return;
    }

    initRouter(renderTemplate);

    appContainer.addEventListener('submit', (event) => {
        if (event.target && event.target.matches('#contact-form')) {
            handleFormSubmit(event);
        }
    });
});
