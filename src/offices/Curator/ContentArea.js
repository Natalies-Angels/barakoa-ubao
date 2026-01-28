// offices/Curator/ContentArea.js
import { CREATIVE_MODULES } from '../../departments/creative/creative.data.js';
import { CULTURE_MODULES } from '../../departments/culture/culture.data.js';

export function ContentArea(profile) {
  // global function used by buttons in AsideNav
  window.showCuratorSection = function(section) {
    const content = document.getElementById('curator-content');
    content.innerHTML = getCuratorContent(section, profile);
  };

  return `
    <main id="curator-content" class="flex-1 p-8">
      <h1 class="text-2xl font-bold mb-2">Welcome, ${profile.name}</h1>
      <p class="text-gray-600">
        Select a module to view details.
      </p>
    </main>
  `;
}

function getCuratorContent(section, profile) {
  // placeholder content logic
  if (section === 'fashion') {
    return `
      <h2 class="text-2xl font-bold mb-4">Fashion Module</h2>
      <p class="text-gray-700 mb-4">
        This is the fashion sub-department. Tracks silhouettes, materials, and movement considerations.
      </p>
      <ul class="list-disc pl-6 text-gray-700">
        ${CREATIVE_MODULES.fashion
          .map((item) => `<li>${item.name}: ${item.description}</li>`)
          .join('')}
      </ul>
    `;
  }

  if (section === 'culture') {
    return `
      <h2 class="text-2xl font-bold mb-4">Culture Context</h2>
      <p class="text-gray-700 mb-4">
        Overview of the cultural experience, emotional arc, and Pre/Peri/Post flow relevant to the curator.
      </p>
      <ul class="list-disc pl-6 text-gray-700">
        ${CULTURE_MODULES.map(
          (mod) =>
            `<li>${mod.title}: ${mod.description}</li>`
        ).join('')}
      </ul>
    `;
  }

  return `
    <h2 class="text-2xl font-bold mb-4">Unknown Module</h2>
    <p class="text-gray-700">No content available for "${section}".</p>
  `;
}
