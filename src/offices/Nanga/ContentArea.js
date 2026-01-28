// ContentArea.js
// Renders modules for each department
// Department modules come from Barakoa data in departments/*/*.data.js

import { OPS_MODULES } from '../../departments/ops/ops.data.js';
import { CULTURE_MODULES } from '../../departments/culture/culture.data.js';
import { TECH_MODULES } from '../../departments/tech/tech.data.js';
import { CREATIVE_MODULES } from '../../departments/creative/creative.data.js';

// Map department id to its data
const DEPARTMENT_MAP = {
  ops: OPS_MODULES,
  culture: CULTURE_MODULES,
  tech: TECH_MODULES,
  creative: CREATIVE_MODULES,
};

export function ContentArea(profile) {
  // This function will be global so buttons in AsideNav can call it
  window.showDepartment = function(deptId) {
    const content = document.getElementById('content');
    const modules = DEPARTMENT_MAP[deptId];

    if (!modules) {
      content.innerHTML = `<p>Department not found</p>`;
      return;
    }

    // Render department landing page with clickable module cards
    let html = `
      <h1 class="text-2xl font-bold mb-4">${deptId.toUpperCase()} Department</h1>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
    `;

    modules.forEach((mod) => {
      html += `
        <div class="border rounded p-4 bg-gray-50 cursor-pointer hover:shadow-lg transition" 
             onclick="showModule('${deptId}', '${mod.id}')">
          <h2 class="font-semibold mb-2">${mod.title}</h2>
          <p class="text-gray-600">${mod.preview}</p>
        </div>
      `;
    });

    html += `</div>`;
    content.innerHTML = html;
  };

  // Function to show module details
  window.showModule = function(deptId, moduleId) {
    const content = document.getElementById('content');
    const modules = DEPARTMENT_MAP[deptId];
    const mod = modules.find((m) => m.id === moduleId);

    if (!mod) {
      content.innerHTML = `<p>Module not found</p>`;
      return;
    }

    let html = `
      <button onclick="showDepartment('${deptId}')" class="mb-4 text-blue-500 hover:underline">&larr; Back to ${deptId} Department</button>
      <h1 class="text-2xl font-bold mb-4">${mod.title}</h1>
    `;

    mod.sections.forEach((sec) => {
      html += `<h2 class="text-xl font-semibold mt-4 mb-2">${sec.heading}</h2>`;
      if (sec.body) {
        html += `<p class="text-gray-700 mb-2">${sec.body}</p>`;
      }
      if (sec.list) {
        html += '<ul class="list-disc ml-6 mb-2">';
        sec.list.forEach((item) => {
          html += `<li class="text-gray-700">${item}</li>`;
        });
        html += '</ul>';
      }
    });

    content.innerHTML = html;
  };

  // Initial content when dashboard loads
  return `
    <main id="content" class="flex-1 p-8">
      <h1 class="text-2xl font-bold mb-2">Welcome, ${profile.name}</h1>
      <p class="text-gray-600">
        Select a department from the sidebar to view its overview.
      </p>
    </main>
  `;
}
