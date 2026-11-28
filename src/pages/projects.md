---
layout: ../layouts/Page.astro
title: Projects
lede: The research in practice. Each project tests the same idea on a different kind of record, and most of the code is public.
description: Industrial Automata projects - the Streedagh Armada wreck, lithic motion traces, round tower acoustics, a technosignature survey, robot test benches, and systems running in production.
---

## Archaeology and history

### Streedagh: Cuéllar's nights

In September 1588 three ships of the Spanish Armada were wrecked at Streedagh, Co. Sligo. One survivor, Captain Francisco de Cuéllar, wrote a long letter about his escape. We treat the wreck site and the letter as two independent records and test one against the other, using the moon, the tides and the calendar.

Some results: on the night of the wreck the moon had already set, so the escape happened in darkness. His line about waiting "for the moon to rise" can't fit the dates as he tells them, which means at least a week is missing from his account.
[Code and data](https://github.com/kodai-bot/streedagh-armada)

### Lithic motion traces

Stone tools are the longest record of technology we have. This project reads 3D scans of knapped stone for the motions that made them. It is the backwards-reading counterpart to the forward theory in the [research](/research/).
[Code](https://github.com/kodai-bot/lithic-motion-traces)

### Round tower acoustics

Ireland's medieval round towers, modelled as acoustic instruments. The second phase rebuilds Clondalkin from its published cross-section, including the thickness of its walls and its window openings, and computes how the tower resonates. Frequencies that didn't settle are reported as such rather than smoothed over.
[Code](https://github.com/kodai-bot/round-tower-acoustics)

### Gaelic territories

Mapping the tuatha, the local Gaelic territories, of northwest Ireland onto the baronies that replaced them around 1600. The work continues the published ISSC research. Connacht is drafted and Ulster is next.

## Signals beyond archaeology

### Technosignature survey

If archaeology is the search for traces of past activity, the search for technology elsewhere is the same problem at a different distance. A survey of TESS satellite light curves catalogues unusual dimming events, then works through the ordinary explanations before anything is called interesting.
[Code](https://github.com/kodai-bot/technosignature-survey)

## Robotics

### The test bench

A simulated robot arm fitted with tools for scraping, hammering and twisting. The question is whether a machine can learn what it did, and with what, from the physical traces of the work. The first experiment is complete.

### Field robot

A Raspberry Pi platform where these ideas meet hardware: motion sensing, discovery of nearby networks and devices, signed status reports, and machine-to-machine maintenance messages. It's an early prototype.
[Code](https://github.com/kodai-bot/r2-astromech)

## Engineering in production

### Colophon

An open-source point-of-sale system running every day in a volunteer-run bookshop, on equipment the shop already owned.
[Case study](/notes/case-study-bookshop-pos/) · [Code](https://github.com/kodai-bot/colophon)

### Café till

A touch-screen till for a café, built on the same back end and live since November 2026.

### This website

A static site served from a canister on the Internet Computer, with every response cryptographically certified. It costs a few euro a year to host.
[Code](https://github.com/kodai-bot/industrial-automata-web) · [Provenance](/provenance/)
