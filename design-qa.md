# ScreenAvails Edit Suite verification

The selected desktop source is `outputs/screenavails-edit-suite.png`, 936 × 1681 px. The implementation was rendered in the in-app browser at 936 × 1060 CSS px for the same initial hero state. The full 936 px page capture supplied the matching lower region. Both are device-pixel ratio 1. The paired images use equal-size crops at the same scale. The final workbench captures use 1440 × 1050 and 390 × 844 CSS viewports and include the entire decision panel.

## Visual comparison

- **First pass** · The longest hero line wrapped to a third line and shifted the opening media by about 50 px at 936 px. The fix gave that desktop line its own sizing and restored the two-line composition. Mobile uses a natural wrap.
- **After the fix** · The reference starts the three image tiles at approximately 419 px and the amendment chapter at 1012 px. The corresponding browser positions are 416 px and 1009 px. Inter retains the bold masthead and Newsreader retains the serif brand and clause heading. Buttons, visual tiles, typed source summary and the film ruler follow the selected layout.
- **Focused evidence region** · The pink chapter keeps the same two tracks and playhead, with separate written labels for the language outcomes. The preview uses the same three-part queue, case and source inspector. The two controls expand separate excerpts and can switch between titles.
- **Mobile** · The hero stacks the clause beneath the two image tiles. The film-strip stages and workbench fit within 390 px without a page-wide horizontal scrollbar. The generated film artwork has minor tonal differences from the static concept.

Internal comparison evidence is under `work/screenavails-qa`. It includes `comparison-before.jpg`, `comparison-after.jpg`, `comparison-case-preview.jpg`, and `home-mobile.jpg`. User-facing workbench captures are `screenavails-workbench-desktop.jpg`, `screenavails-workbench-mobile.jpg`, and `screenavails-ivory-weather-mobile.jpg`.

## Browser workflow checks

- All 23 planned routes rendered a page heading, with no missing loaded images or console errors in the route audit.
- The hero playhead controls changed the clause panel. Scrolling the desktop evidence chapter advanced from Offer through Review to Handoff. Turning motion off removed the pinned scene. Mobile navigation opened, showed the product submenu and closed.
- North Relay rejected review before both sources were inspected and rejected the original grant as the controlling source for the French restriction. Selecting NR-AM-002 §1(b) allowed the exact English-only approval, which persisted on reload. The interactive export contained English in the approved scope, French in withheld languages and the right controlling clause.
- Ivory Weather remained open, displayed the missing Schedule B and produced an export with a null release scope.
- The pilot form blocked an incomplete submission and displayed browser-local completion with valid inputs. Actual contact delivery and account authentication are outside the preview.
- The production build completed and all four bundled static routing and packaging tests passed.

## Homepage and navigation refinement

The homepage now leads with the offer problem, illustrates the language reservation, explains the AI handoff, introduces the four products and use cases, then offers the interactive demo and paid pilot. This replaces the initial storyboard chapter order.

The navbar hides on downward scroll and returns on upward scroll. Desktop QA verified the direction flags, Product menu preview and Escape behavior. Mobile QA verified the Resources menu and a 390 px page without horizontal overflow. The hero replay returned to the heading, the motion-off control disabled the animation, and the amendment and reviewer stages showed the expected clause and approval owner. No browser console errors were reported in these checks.

Navigation references · [Anchor on Mobbin](https://mobbin.com/sites/sections/364d08e0-4872-41a3-9f7f-8746831c4333) · [AngelList on Mobbin](https://mobbin.com/sites/sections/df6f47be-606e-488d-b2c9-a3fe010d35b9) · [Headroom scroll behavior](https://wicky.nillia.ms/headroom.js/)

Footer references · [Sequence on Mobbin](https://mobbin.com/sites/sections/91ab3ff8-d285-4695-8ffd-15c86b43b467) · [Retool on Mobbin](https://mobbin.com/sites/sections/fa5c03c7-be13-4344-b36f-16b5edddc2a0)

## Typography and hover refinement

The revised hero and editorial headings use lighter Newsreader display type. Product UI keeps its smaller Inter hierarchy. Buttons, stage controls, source rows, navigation and cards use a directional color reveal. Use-case imagery moves slightly inside its crop while reduced motion and the site motion-off setting remove the movement. Browser checks confirmed the desktop heading weight, the keyboard-triggered reveal, a rendered 390 px homepage without horizontal overflow and no console errors. The build and all four routing and packaging tests passed.

## Sequenced hero opening

The opening now reveals the reel, film still and clause in separate cuts over 3.34 seconds. Desktop browser verification observed the offer state with three shutter layers visible, the grant state with the reel open and the still partially revealed, and the amendment state with all masks hidden. Pause, resume, replay and skip were exercised. At 390 px the full opening arrived at the amendment with no horizontal page overflow. Motion off hid the shutters and kept the content visible. No browser errors were reported. The production build and all four tests passed.

## White palette, textures and reversible scroll

The main canvas and navigation use white. Cool porcelain paper surfaces distinguish clauses and evidence cards, a registration grid marks planning and comparison areas, and original light and dark film-grain textures appear behind the amendment chapter, story sections and footer.

The GSAP reveals now follow scroll position in both directions. Desktop browser checks observed the homepage problem panel move from a 38 px offset to rest and rewind to its entry state. The Rights Availability visual moved to its exit state on downward scroll and returned to full opacity and its original position on upward scroll. At 390 px the product page matched the viewport width. The homepage and product browser console checks reported no errors. The production build and all four routing and packaging tests passed.

## Section artwork, sign-in and footer

Seven original WebP backdrops distinguish optical reel geometry, contract redlines, broadcast monitor banks, linked source evidence, film contact sheets, rights windows and a territory atlas. They are applied to the homepage and shared page families, with individual product-page treatments. Core surfaces remain white.

The footer makes the fictional case the featured action. Product, rights workflows, evaluation and company have their own link lists. Workspace help sits beside the brand, with privacy, terms, motion and back-to-top in the utility row. The research compared the brand and action hierarchy in Kit, the grouped menus in Customer.io and Mailchimp’s separate legal row on Mobbin. Perplexity cross-checked live B2B examples and found Retool’s footer-specific demo destination.

References · [Kit](https://mobbin.com/sites/sections/010cfdb2-641a-487c-be55-e5e5b83c6989) · [Customer.io](https://mobbin.com/sites/sections/90fd38be-1342-434a-ba80-1c73081e5dfe) · [Mailchimp](https://mobbin.com/sites/sections/d0303cf8-c9b7-46f8-83e8-008b4a055a25) · [Retool demo footer link](https://retool.com/demo?meeting_page_source=footercta)

The built-in image generation tool created the projection booth used by the footer, closing panels and sign-in page. The optimized source is `public/media/projection-booth.webp`.

> Photorealistic editorial landscape image for a premium film-distribution software website footer and screening-themed workspace access page. An actual analogue film projection booth, seen close at shoulder height: large vintage 35mm projector and clear circular reel geometry on the right third, a warm pearlescent beam with a few suspended dust motes crossing diagonally toward the far left, blurry rows of burgundy seats or dark acoustic paneling beyond. Shot on 35mm cinema film, rich charcoal and muted oxblood with neutral silver and faint amber highlights, restrained grain, cinematic contrast, premium and contemporary photographic grading. Keep the left half dark and simple so white copy could sit there. Wide 3:2 composition. No people, text, logos, frames, UI, signs or watermarks.

The work-email form is a passwordless sign-in preview. It validates the email format locally and clears the input on submission. Browser checks exercised invalid input, keyboard submission, focused confirmation and return to an empty form. Desktop header and mobile footer links opened the form. The 390 px footer fit the viewport, and its motion control toggled and restored correctly. All four product pages, the demo and pilot showed their assigned backdrops. Homepage and sign-in browser checks reported no console errors.

## Artwork spacing

Decorative illustrations now occupy dedicated grid cells on wide layouts. The sign-in and footer photographs have separate panels at all sizes. Narrow screens skip the extra heading illustrations. Desktop and 390 px browser checks confirmed the separated artwork and a full-width page without horizontal overflow.

## Artwork scale and placement

The hero now has a full-height reel panel. The agreement ledger is part of the rights-desk visual, the product introduction uses a full-width photographic film strip, and the AI diagram and broadcast monitors have full illustration panels. Mobile keeps the AI and broadcast art at the available content width in the reading order. Interior product introductions place their artwork adjacent to the existing showcase.

At 1440 px the reel panel measured 426 px and the headline occupied two lines. At 390 px the AI and broadcast panels measured about 352 px with no horizontal overflow. The AI comparison action and demo amendment excerpt worked on mobile. The production build and all four routing and packaging tests passed.

## Background textures and logo review

Removed the added illustration panels, including the standalone reel, contact sheet and projection-booth image. Existing product visuals and story stills remain in the flow. White plaster, light and dark film emulsion, and perforation-edge textures are painted behind the existing layouts.

The logo board contains three concepts with full-size and reverse lockups and individual marks at 16, 24 and 32 px. The preview still uses its existing logo and favicon. The 390 px board, homepage and sign-in view fit the viewport. The 1440 px homepage loaded its images without browser console errors. The production build and four routing and packaging tests passed.

## Reviewer Authority and revised logo studies

Removed the film-grain layer from the annotated Reviewer Authority copy panel. The browser check at the reported 560 px viewport confirmed that the panel has no background image and sits on the original solid charcoal. The page fit the viewport and the console reported no errors.

The revised logo board presents Opening Credit, Film Splice and Projection Beam in wordmark, navigation and 16 and 32 px icon examples. The live site continues to use its current logo.

## Chain of Title rollout

The approved Chain of Title icon and Newsreader-derived wordmark are outlined SVG paths. The shared header and footer use the plum horizontal lockup, and the browser favicon has SVG, PNG, ICO and Apple touch versions.

All 23 website routes showed the same header and footer assets and declared the new SVG favicon, with no browser console errors reported in the route sweep. The mobile sign-in page fit 390 px and its navigation opened. The desktop homepage fit 1440 px. The 12 SVGs contained paths with no raster embeds or live font dependencies. The PNG and ICO icon sizes, production build and all four tests passed.

## GitHub release verification

The checked-in npm lockfile installed successfully in a clean directory. The production build emitted `dist/client/index.html` and the Sites packaging files, and all four worker and packaging tests passed.

All 23 direct routes rendered a heading and the shared logo in the built preview at 1440 px, with no observed missing loaded images, page-width overflow or console errors. At 390 px, the mobile navigation opened and closed, and the workbench fit the viewport. The sign-in, contact and pilot previews completed using fictional inputs.

North Relay blocked approval until both sources were opened, rejected the original grant as the controlling source, then recorded and retained an English-only approval with the later amendment. Its export contained the controlling clause, the English scope and the French carve-out. Ivory Weather retained an open decision and exported a null release scope. Opening playback paused and resumed, skipping completed the opening, and the motion preference turned effects off and back on.

The Vercel configuration selects Vite and `dist/client` and includes the documented SPA rewrite for direct links. The release checks ran on the local production build. Vercel deployment is initiated from the dashboard after repository import.

final result: passed
