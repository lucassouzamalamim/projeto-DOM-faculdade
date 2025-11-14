let appContainer = null;

function resolveAppContainer() {
  if (appContainer && appContainer.isConnected) {
    return appContainer;
  }

  appContainer = document.querySelector('#app-container');
  return appContainer;
}

export function renderTemplate(template) {
  const container = resolveAppContainer();

  if (!container) {
    console.warn('App container not found');
    return;
  }

  container.innerHTML = template;
}