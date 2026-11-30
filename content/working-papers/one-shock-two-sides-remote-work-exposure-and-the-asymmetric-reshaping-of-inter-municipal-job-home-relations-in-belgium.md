---
title: "The Other Side of the Donut: How Remote Work Reshapes Belgium’s Job-Home Network"
authors:
  - He, J.
  - Venhorst, V.
  - Ballas, D.
  - Pan, X.
  - Yang, C.
authorship: lead-authored
year-month: 2026-11
publication-type: Working paper
status: Ready for submission
research-line: Hybrid work, job–home networks, and regional restructuring
show-in-tag-network: true
description: How remote work reshapes the residential origins of workers and the employment destinations of residents in Belgium, with different consequences across places and worker groups.
tags:
  - remote-work
  - network
  - donut-effect
  - job-home relation
  - causal inference
---
**Status:** Ready for submission
**Manuscript version:** 29 November 2026

## Abstract

The expansion of remote work has brought renewed attention to people moving away from city centers. A residential move can, however, leave a worker's employment link to a city intact. We examine how remote work changes the connections between the places where people live and where their jobs are registered, and how these adjustments involve cities, towns and suburbs, and rural areas.

We combine Belgian municipal employment registers from 2016 to 2024 with national industry rates of working from home. Each municipality is examined in two roles: as a workplace drawing workers from other places, and as a place of residence whose inhabitants work elsewhere. Pre-pandemic industry composition provides separate measures of exposure for these two roles. We estimate continuous difference-in-differences and event-study models with municipality and province-by-year fixed effects, jointly accounting for spatial and network spillovers through exposure in neighboring municipalities and established employment partners.

The responses differ between the two sides. Greater workplace teleworkability reduces the share of the nonlocal workforce residing in cities and increases the share residing in towns and suburbs. The rural share shows no statistically significant change. Greater residential teleworkability reduces the number of residents linked to workplaces in other rural municipalities. Worker-group estimates also reveal uneven adjustments, including opposite age patterns in employment links with towns and suburbs. These findings extend the discussion of the suburban donut to the employment relationships connecting places. They suggest that greater spatial flexibility can coexist with weaker connections to rural workplaces and unequal opportunities across worker groups.

## Following both ends of an employment connection

A municipality can attract residents who retain jobs elsewhere while its own workplaces continue to draw workers from a different set of places. We follow both roles within the same directed network. Links run from the municipality of residence to the registered workplace, and their weights count employed people. The registers therefore describe employment relationships; they do not measure the frequency of travel to work. We distinguish links with cities, towns and suburbs, and rural areas using a fixed urbanization classification. The main place-type comparisons use a balanced panel of 370 municipalities with the required data on both sides throughout 2016–2024.

<figure class="research-figure" data-research-figure>
<button type="button" class="research-figure-open" data-research-figure-open aria-label="Enlarge figure: Registered links between municipalities of residence and work in Belgium in 2019 and 2024">
<span class="research-figure-canvas">
<img src="../assets/belgium-job-home/network-2019-2024.png" alt="Registered links between municipalities of residence and work in Belgium in 2019 and 2024" width="4317" height="2039" loading="lazy" decoding="async">
<span class="research-figure-watermark" aria-hidden="true">© Junyao He et al. · Unpublished working paper</span>
</span>
</button>
<figcaption>Registered employment links before and after the pandemic. Both maps display the same 2,153 connections, selected from the strongest 5% of positive cross-municipal links in 2019. Colors identify the residential municipality&#x27;s place type, and line widths use a common scale. This is a descriptive view of the published network, which has broader coverage than the estimation sample.</figcaption>
</figure>

The maps show the continuing importance of large employment centers and the many connections extending beyond their municipal boundaries. Across all published cross-municipal links in 2019, 45.40% of employed people worked in cities, while 23.94% resided there. Towns and suburbs accommodated most of these workers as residents. Comparing both ends of the network makes these different roles visible. The maps provide geographical context; the exposure-based estimates below assess how the expansion of remote work changed these relationships.

## Remote-work exposure across space and networks

Teleworkability is constructed from 2019 industry composition and national industry rates of working from home. It measures municipal exposure, rather than identifying which individuals work remotely. We use fixed-effects models within a continuous difference-in-differences framework, including municipality and province-by-year fixed effects and baseline conditions interacted with year indicators. The models jointly account for spatial and network spillovers by including remote-work exposure in neighboring municipalities and places connected through pre-pandemic job-home links.

<figure class="research-figure" data-research-figure>
<button type="button" class="research-figure-open" data-research-figure-open aria-label="Enlarge figure: Workplace-side local, geographic and network exposure to remote work before the pandemic">
<span class="research-figure-canvas">
<img src="../assets/belgium-job-home/teleworkability-exposures.png" alt="Workplace-side local, geographic and network exposure to remote work before the pandemic" width="4317" height="1583" loading="lazy" decoding="async">
<span class="research-figure-watermark" aria-hidden="true">© Junyao He et al. · Unpublished working paper</span>
</span>
</button>
<figcaption>Three measures of pre-pandemic exposure on the workplace side. The panels show a municipality&#x27;s own workplace teleworkability (a), the average workplace teleworkability of its eight nearest neighbors (b), and the residential teleworkability of workers&#x27; origin municipalities, weighted by fixed 2018 job-home links (c). All three maps use the same percentage scale; gray indicates unavailable exposure.</figcaption>
</figure>

Geographic proximity and employment relationships connect municipalities in different ways. A workplace may draw workers from places beyond its immediate neighbors, while nearby municipalities can have different sets of employment partners. Including both external exposures distinguishes a municipality's own exposure from exposure through proximity and established employment relationships. The causal interpretation relies on municipalities with different exposure having comparable counterfactual trends after accounting for these differences.

## Changes in where workers live and residents work

The event studies compare changes in municipalities with different pre-pandemic exposure to remote work. On the workplace side, a 10 percentage point increase in teleworkability reduces the city-resident share of the nonlocal workforce by about 1.13 percentage points and increases the town-and-suburb share by about 1.00 percentage point, averaging 2022–2024 relative to 2019. The corresponding 95% confidence intervals are −2.02 to −0.23 and 0.17 to 1.82 percentage points. The rural share shows no statistically significant change. On the residential side, the average changes in the shares working in each place type are not statistically significant.

<figure class="research-figure" data-research-figure>
<button type="button" class="research-figure-open" data-research-figure-open aria-label="Enlarge figure: Annual effects of teleworkability on the place-type composition of workers&#x27; residences and residents&#x27; workplaces">
<span class="research-figure-canvas">
<img src="../assets/belgium-job-home/composition-event-study.png" alt="Annual effects of teleworkability on the place-type composition of workers&#x27; residences and residents&#x27; workplaces" width="4317" height="1793" loading="lazy" decoding="async">
<span class="research-figure-watermark" aria-hidden="true">© Junyao He et al. · Unpublished working paper</span>
</span>
</button>
<figcaption>Annual estimates for the two place roles. The left panel follows the residential origins of a municipality&#x27;s nonlocal workforce; the right follows the employment destinations of residents working elsewhere. Effects are in percentage points per 10 percentage point increase in the corresponding municipal exposure. Bars show pointwise 95% municipality-clustered confidence intervals. The reference year is 2019, and each panel uses 370 municipalities.</figcaption>
</figure>

The workplace-side shift is clearest in 2022. Its estimated size becomes smaller afterward, and the 2024 confidence intervals for both the city and town-and-suburb shares include zero. The timing matters for interpreting the suburban pattern. The evidence supports a change in the composition of employment connections during the adjustment following the pandemic, while leaving uncertainty about its persistence.

## Changes in the number of employment connections

A place-type share can rise even when the number of people linked to that place type does not increase. We therefore examine counts alongside composition. Greater residential teleworkability reduces the number of residents working in other rural municipalities by about 121 people per municipality, per 10 percentage point increase in exposure. The estimate averages 2022–2024 relative to 2019, with a 95% confidence interval of approximately −194 to −48 people. The corresponding counts linked to cities or towns and suburbs do not show statistically significant effects. None of the three workplace-side count estimates is statistically significant.

<figure class="research-figure" data-research-figure>
<button type="button" class="research-figure-open" data-research-figure-open aria-label="Enlarge figure: Average effects of teleworkability on the number of people linked to each place type">
<span class="research-figure-canvas">
<img src="../assets/belgium-job-home/employment-count-effects.png" alt="Average effects of teleworkability on the number of people linked to each place type" width="4317" height="1617" loading="lazy" decoding="async">
<span class="research-figure-watermark" aria-hidden="true">© Junyao He et al. · Unpublished working paper</span>
</span>
</button>
<figcaption>Count estimates for 2022–2024 relative to 2019. The left panel groups nonlocal workers by where they reside; the right groups residents working elsewhere by their workplace type. Dots show effects per 10 percentage point increase in exposure, with pointwise 95% municipality-clustered confidence intervals. All counts concern registered links between different municipalities; each panel uses 370 municipalities.</figcaption>
</figure>

The contraction in links to rural workplaces is the clearest residential-side result. It concerns the employment destinations of residents in more exposed municipalities. Changes in these registered connections can reflect residential moves, changes of workplace or changes in employment status. Following the two ends of the network identifies where connections weaken, while leaving the underlying individual adjustments for further research.

## Worker groups and regional development

Several parts of the workforce show the workplace-side pattern. City-resident shares decline among highly educated workers, workers aged 25–54 and employees. Town-and-suburb shares rise among workers with intermediate education, men, workers aged 25–54 and employees. On the residential side, the clearest changes concern age: the share working in towns and suburbs falls among residents aged 15–24 and rises among those aged 55–64. These are estimates within each group; comparisons between groups also need to account for differences in sample coverage and statistical uncertainty.

The findings give a more selective picture of opportunity beyond cities. Towns and suburbs gain relative importance as residential locations connected to more teleworkable workplaces, while some connections to rural workplaces contract. Supporting residents' access to jobs elsewhere and strengthening the employment role of local workplaces involve different policy questions. The same distinction matters for social inequality, because the capacity to combine employment with a wider choice of residential locations varies across workers.

## Related pages

- [Interactive visualization: Belgian Job–Home Network Atlas](https://junyaohe001.github.io/BE-job-home-network/atlas/)
- [Research line: Remote work, job-home networks, and regional inequality](../research#remote-work-job-home-networks-and-regional-inequality)

## Publication note

This page presents preliminary findings from an unpublished manuscript that is ready for submission. The analysis and interpretations may be revised before publication.

© 2026 Junyao He and coauthors. All rights reserved.
