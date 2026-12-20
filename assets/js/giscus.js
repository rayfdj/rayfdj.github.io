---
layout: none
sitemap: false
---
{% assign giscus = site.comments.giscus %}
(function () {
  const container = document.getElementById('giscus-comments');
  if (!container) return;

  const script = document.createElement('script');
  script.src = 'https://giscus.app/client.js';
  script.crossOrigin = 'anonymous';
  Object.assign(script.dataset, {
    repo: {{ site.repository | downcase | jsonify }},
    repoId: {{ giscus.repo_id | jsonify }},
    category: {{ giscus.category_name | jsonify }},
    categoryId: {{ giscus.category_id | jsonify }},
    mapping: {{ giscus.discussion_term | default: 'pathname' | jsonify }},
    strict: {{ giscus.strict | default: 0 | jsonify }},
    reactionsEnabled: {{ giscus.reactions_enabled | default: 1 | jsonify }},
    emitMetadata: {{ giscus.emit_metadata | default: 0 | jsonify }},
    inputPosition: {{ giscus.input_position | default: 'top' | jsonify }},
    theme: {{ giscus.theme | default: 'light' | jsonify }},
    lang: {{ giscus.lang | default: 'en' | jsonify }}
  });
  {% if giscus.lazy %}script.dataset.loading = 'lazy';{% endif %}
  container.appendChild(script);
})();
