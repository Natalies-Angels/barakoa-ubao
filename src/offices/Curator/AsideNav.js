// offices/Curator/AsideNav.js
export function AsideNav(profile) {
  // profile.role can control which buttons appear
  const buttons = [];

  if (profile.role === 'fashion-curator') {
    buttons.push({ key: 'fashion', label: 'Fashion' });
    buttons.push({ key: 'culture', label: 'Culture Context' });
  } else {
    // fallback: all departments
    buttons.push({ key: 'ops', label: 'Ops' });
    buttons.push({ key: 'culture', label: 'Culture' });
    buttons.push({ key: 'tech', label: 'Tech' });
    buttons.push({ key: 'creative', label: 'Creative' });
  }

  const buttonHTML = buttons
    .map(
      (btn) => `
      <button onclick="showCuratorSection('${btn.key}')" 
              class="block w-full text-left p-2 hover:bg-gray-100 rounded">
        ${btn.label}
      </button>
    `
    )
    .join('');

  return `
    <aside class="w-64 bg-white border-r p-4">
      <h2 class="text-xl font-bold mb-6">Curator Dashboard</h2>
      <nav class="space-y-2">
        ${buttonHTML}
      </nav>
    </aside>
  `;
}
