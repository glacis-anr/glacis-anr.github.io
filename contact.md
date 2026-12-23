---
title: contact
permalink: /contact/
---

For questions about GLACIS or to discuss a collaboration, contact the project coordinator, [Theophanis Tsandilas](https://perso.lisn.upsaclay.fr/fanis/) at Inria Saclay.

<div id="coordinator-email"></div>

<script>
  const reveal = document.createElement('button');
  reveal.type = 'button';
  reveal.className = 'btn btn--primary';
  reveal.textContent = 'show email address';
  reveal.addEventListener('click', () => {
    const address = ['theophanis', 'tsandilas'].join('.') + '@' + ['inria', 'fr'].join('.');
    const link = document.createElement('a');
    link.href = 'mailto:' + address;
    link.textContent = address;
    reveal.replaceWith(link);
    link.focus();
  });
  document.getElementById('coordinator-email').append(reveal);
</script>
