---
title: partnership
permalink: /team/
classes: team-page
---

GLACIS brings together researchers in human-computer interaction, information visualization, and computer graphics. The project is coordinated by Inria Saclay in collaboration with other Inria centers (Université Côte d’Azur and Bordeaux), the École Centrale de Lyon, the Université Paris-Saclay, and the University of Toronto.

<div class="team">
{% for group in site.data.team %}
  <section>
    <h2>{{ group.affiliation | escape }}</h2>
    <ul>
    {% for member in group.members %}
      <li>
        <a href="{{ member.url }}">
          <img src="{{ member.photo | prepend: '/assets/img/team/' | relative_url }}" alt="">
          {{ member.name }}
        </a>
        {% if member.role %}<span>{{ member.role }}</span>{% endif %}
      </li>
    {% endfor %}
    </ul>
  </section>
{% endfor %}
</div>
