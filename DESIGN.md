---
name: Lumen Clinic
description: A white-and-blue multi-specialty clinic site built from luminous glass panels over cool light.
colors:
  ground: "#f6faff"
  ink: "#0a2540"
  ink-2: "#274d75"
  muted: "#4f6c8c"
  blue: "#1f5fe0"
  blue-deep: "#0b2e70"
  blue-bright: "#5b9bff"
  ice: "#eaf3ff"
  ice-wash: "#eaf2ff"
  white: "#ffffff"
  blue-08255e: "#08255e"
  blue-1449b4: "#1449b4"
  blue-1749bd: "#1749bd"
  blue-2563eb: "#2563eb"
  blue-2a68cc: "#2a68cc"
  blue-dceaff: "#dceaff"
  blue-bcd9ff: "#bcd9ff"
  blue-b9cff0: "#b9cff0"
  blue-8bb2e8: "#8bb2e8"
  green-2f8f6a: "#2f8f6a"
  shadow-navy: "rgba(11,46,112,.45)"
  glass-white: "rgba(255,255,255,.82)"
  glass-ice: "rgba(226,239,255,.58)"
  hairline-blue: "rgba(31,95,224,.14)"
  wash-blue: "rgba(174,208,255,.62)"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Trebuchet MS, sans-serif"
    fontSize: "clamp(3.1rem, 5.6vw, 5.4rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.05em"
  headline:
    fontFamily: "Bricolage Grotesque, Trebuchet MS, sans-serif"
    fontSize: "clamp(2.4rem, 4.2vw, 3.7rem)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Bricolage Grotesque, Trebuchet MS, sans-serif"
    fontSize: "clamp(1.75rem, 2.4vw, 2.25rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  quote:
    fontFamily: "Bricolage Grotesque, Trebuchet MS, sans-serif"
    fontSize: "clamp(1.65rem, 2.7vw, 2.45rem)"
    fontWeight: 500
    lineHeight: 1.32
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1.07rem"
    fontWeight: 400
    lineHeight: 1.75
    letterSpacing: "0em"
  brand:
    fontFamily: "Bricolage Grotesque, Trebuchet MS, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.045em"
  compact:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: ".9rem"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0em"
  small:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: ".76rem"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0em"
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  label:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: ".82rem"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0em"
  micro:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: ".7rem"
    fontWeight: 800
    lineHeight: 1.4
    letterSpacing: ".15em"
rounded:
  xs: "6px"
  sm: "10px"
  md: "12px"
  lg: "13px"
  lg2: "11px"
  xl: "15px"
  xl15: "19px"
  xl2: "17px"
  xl3: "18px"
  xl4: "22px"
  xl5: "24px"
  xl6: "26px"
  xl7: "30px"
  pill: "99px"
spacing:
  sm: "12px"
  md: "22px"
  lg: "48px"
  section: "120px"
components:
  button-primary:
    backgroundColor: "linear-gradient(135deg, #1749bd, #2563eb 60%, #2a68cc)"
    textColor: "{colors.white}"
    rounded: "{rounded.lg}"
    padding: "0 24px"
  glass-panel:
    backgroundColor: "{colors.glass-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl5}"
    padding: "26px"
  slot:
    backgroundColor: "rgba(255,255,255,.62)"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.sm}"
    padding: "10px 12px"
---

## Overview

A bright, independent multi-specialty clinic rendered as cool daylight: white surfaces, blue light, and translucent glass panels that feel precise rather than decorative. The page is a Persuade surface — the visitor should understand the seven practices, meet the consultants, and book a visit within seconds.

## Colors

Ground is near-white with soft blue washes. Ink carries all type; blue carries hierarchy, actions and the one full-bleed gradient section. The palette is white and blue throughout — no third hue except a small green availability dot.

## Typography

Bricolage Grotesque is the display voice: confident, slightly eccentric, editorial. Manrope carries body and controls. Large type gets negative tracking; small labels get positive tracking. Only used weights are loaded, both self-hosted.

## Layout

A 1240px centered wrap, two-column hero and feature rows, and a single full-bleed manifesto band. Sections use a generous 120px rhythm that tightens to 82px on small screens.

## Elevation & Depth

Glass panels carry a bright inner top highlight, a one-pixel white stroke, a deep offset shadow with a soft blur, and a pointer-tracked white sheen. Image frames use a white padding mat inside the same shadow language.

## Shapes

Rounded corners form a concentric family: nested elements use progressively smaller radii than their containers. Image frames and cards share the 24–30px range; chips and buttons stay at 10–13px.

## Components

Primary buttons use the blue gradient with a 44px-plus hit area and an instant press scale. The hero glass card offers a doctor quick-picker with an auto-selected practice readout and four available times that carry the selection into the full booking form. The booking form auto-selects a practice from the chosen doctor, generates that doctor's available days and time slots, and stores demo appointments locally with a reference code and calendar download.

## Image provenance

All imagery is illustrative demo stock selected to show no women. Unsplash photographs (Unsplash License): `hero.jpg`, `clinic.jpg` and `detail.jpg` (`images.unsplash.com` photo IDs `1777331903190-341a3dd0441b`, `1704455306251-b4634215d98f`, `1728342057953-94bfad8f0e7e`); `practice-general.jpg` (`1584982751601-97dcc096659c`), `practice-cardiology.jpg` (`1615486511484-92e172cc4fe0`), `practice-dermatology.jpg` (`1556228720-195a672e8a03`), `practice-paediatrics.jpg` (`1544126592-807ade215a0b`), `practice-orthopaedics.jpg` (`1551601651-2a8555f1a136`), `doctor-hamza.jpg` (`1612349317150-e413f6a5b16d`), `doctor-usman.jpg` (`1622902046580-2b47f47f5471`) and `doctor-danish.jpg` (`1580281658626-ee379f3cce93`). Pexels photographs (Pexels License): `practice-ophthalmology.jpg` (`photos/6129045`), `doctor-ahmed.jpg` (`photos/4989168`), `doctor-imran.jpg` (`photos/8460157`) and `doctor-saad.jpg` (`photos/4173239`). StockSnap photographs (CC0): `hero-team.jpg` (`GSBJXWRSDV`), `doctor-bilal.jpg` (`KN1OCKC4Y2`) and `doctor-faisal.jpg` (`XTPQ1UMFH1`). They are illustrative demo assets, not photographs of an actual clinic or its practitioners.

## Do's and Don'ts

Do keep glass over the blue ground, never stacked on another light glass surface. Do keep white type on blue at 4.5:1 or better. Do keep the headline and manifesto as the only word-by-word animations. Don't use gradient text, kicker labels, section numbers, or looping motion.

## Direction contract

THESIS: A multi-specialty clinic site that reads like a design studio's work — quiet daylight, editorial type, and a real booking control in the first viewport rather than a brochure hero.

OWN-WORLD: White ground with cool blue washes, confident Bricolage Grotesque display, Manrope controls, and luminous glass panels with offset shadows and a light-catching sheen.

STORY: This is careful, modern, independent care across seven practices. Visitors see the practices, meet the named consultants, choose a doctor and a working time, and know exactly what to do next.

FIRST VIEWPORT: Sticky glass nav; left column a four-line Bricolage Grotesque headline with word-by-word reveal, short lead, blue primary button and three assurances; right column a framed clinicians photograph with a floating glass card offering a doctor picker, auto-selected practice and four selectable times.

FORM: Persuade landing page with an interactive appointment flow, code-led. Built as static HTML/CSS/JS with self-hosted fonts and local imagery. Seed reference: none (unavailable).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
