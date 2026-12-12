---
title: "Carbon Fiber Auto Parts Product Development Workflow: 3D Scan, Mold, Layup, Cure"
description: "Follow a custom carbon fiber auto part from 3D scan to CAD, mold, layup, autoclave cure and trim. Learn what evidence to check at each stage."
lead: "Follow a custom carbon fiber auto part from 3D scan to CAD, mold, layup, autoclave cure and trim. Learn what evidence to check at each stage."
layout: "article"
category: "sourcing-considerations"
categoryTitle: "Sourcing Considerations"
url: "/resources/sourcing-considerations/product-development-customization/carbon-fiber-auto-parts-product-development-workflow/"
weight: 30
date: "2026-12-11"
draft: false
faqs:
  - q: "What is the workflow for developing a custom carbon fiber auto part?"
    a: "It runs from 3D scanning a real vehicle, through scan-to-CAD reverse engineering, working mold and production mold, prepreg cutting and layup, vacuum bagging and autoclave cure, then CNC trimming, finishing and inspection. Each stage produces evidence you can check before the next one begins."
  - q: "Why do carbon fiber parts start with a 3D scan?"
    a: "Because a part that must follow a car's body line cannot be designed from photos or another brand's sample. A laser scan captures the real surface without removing or drilling anything. For exterior fitment work, a scan accuracy around 0.1 to 0.5 mm is usually the working range."
  - q: "What is the difference between a working mold and a production mold?"
    a: "The working mold is the master, machined from the approved CAD and finished by hand. The production mold is made from that master, often in carbon fiber or aluminum, and is what actually forms your parts. Any flaw on the working mold's surface is copied into the production mold and then into every part it makes."
  - q: "What is a ply book and why should I ask for one?"
    a: "A ply book is the layup instruction. It lists each layer's material, fiber orientation and position in the stack. Fiber direction is where the strength comes from, so two parts that look identical can behave very differently if the plies were laid in the wrong order. Ask to see the ply book for your part."
  - q: "What happens during autoclave curing?"
    a: "The laid-up part is sealed under vacuum and placed in an autoclave, typically around 120°C and 6 bar for prepreg. The heat and pressure bond the layers, remove voids and set the final shape and properties. A typical cycle is recorded and delivered with the parts."
  - q: "Is oven cure the same as autoclave cure?"
    a: "No. An autoclave applies pressure as well as heat, which consolidates the laminate and reduces voids. Oven cure with vacuum only is cheaper and can be fine for cosmetic or low-load parts, but it will not reach the same fiber volume or void content. Match the process to the part's job."
  - q: "How accurate is scan-to-CAD for a carbon fiber part?"
    a: "It depends on the scanner, part size and surface, and the use. Handheld scanning around 0.1 mm is common for aftermarket exterior work; reverse engineering often needs 0.05 to 0.1 mm. The number that matters is deviation at the features that must fit, shown on a deviation map, not the headline scanner spec."
  - q: "How long does custom carbon fiber part development take?"
    a: "A simple cosmetic piece can move in a few weeks. A part needing a new working mold, several layup trials and a recorded cure cycle usually takes longer. Tooling is the largest single block of time. Ask for a stage-by-stage schedule with a sample date at each gate."
  - q: "How do I check the quality of the finished carbon fiber part?"
    a: "Check dimensions against the approved CAD, weight against the target, surface finish against an agreed standard, and fit on the actual vehicle. For structural parts, ask for the cure record and a section or coupon test. Visual weave alone tells you very little about the laminate underneath."
---

A splitter that sits flush against a bumper is never drawn from a photo. A factory scans the real car and reads the surface directly. That scan becomes the model, the model becomes a mold, and the mold shapes every part that follows. This is the carbon fiber auto parts product development workflow, and a mistake in the first step travels all the way to the finished piece.

Most buyers see only the shiny part at the end and compare weave and price. The real control points sit earlier, in steps they never see. This guide walks through each stage and shows what evidence to ask for before you pay for the next one.

## Why Carbon Fiber Follows a Different Path Than Plastic or Metal

The workflow in this guide is not a variant of injection molding. It is a different sequence, because the material behaves differently. In plastic, the machine makes the shape in seconds. In composites, the layup builds the strength and the cure creates the shape at the same time. You cannot inspect a finished molded part and assume the process was right.

Three differences drive everything downstream.

- **Fiber direction is strength.** The same fabric laid at a different angle gives a different part.
- **The mold is the surface.** A flaw in the mold appears on every piece that comes out of it.
- **Cure sets the properties.** Heat, pressure and time decide the laminate you actually get.

| Stage | Injection molding or stamping | Carbon fiber composite |
|---|---|---|
| Shape defined by | Steel mold cavity | Layup in a mold, then cure |
| Strength comes from | Material grade | Fiber type, direction and layer order |
| Cycle time | Seconds to minutes | Cure cycle measured in hours |
| What you can inspect | Finished part | Each stage, plus process records |

A buyer once asked why a carbon hood cost five times a plastic one and looked the same on the shelf. The answer was in the steps, not the shelf. The tooling was hand-finished and the cure was recorded. Our [prepreg vs wet layup guide](https://pepveri.com/resources/auto-parts-sourcing-basics/auto-parts-terms/carbon-fiber-auto-parts-prepreg-wet-layup-dry-carbon/) explains the material background.

## Step 1 — 3D Scanning Starts With a Real Car, Not a Photo

A fitment part has to follow the body it sits on. Photos distort. Another brand's sample carries that brand's tolerances. In a carbon fiber auto parts product development workflow, a laser scan captures the actual surface without unbolting, drilling or touching the car.

The operator moves the scanner across the panel and the software stitches the points into a model. For a large panel, volumetric accuracy matters more than the headline number. Error grows with scan size, so a scanner quoted at 0.020 mm plus 0.040 mm per meter behaves very differently on a two-meter bonnet than on a small bracket.

### What accuracy actually matters for a fitment part

More precision is not always better. Match the number to the job.

- Exterior styling and body kits: roughly **0.1 to 0.5 mm** is a normal working range.
- Reverse engineering a part with real features: **0.05 to 0.1 mm**.
- Dimensional inspection and tooling: **0.01 to 0.05 mm**.

Shiny or dark surfaces need a matte spray before scanning. That coating adds thickness, measured in thousandths of an inch. On a loose styling part it is noise. On a tight tolerance it is not. Ask whether the factory scanned bare or coated, and what they did about it.

A scanner and a coordinate measuring machine do different jobs. The scanner reveals warpage and springback across the whole surface. The CMM certifies the few tight-tolerance features. In one car door study, the CMM needed four hours of measuring plus days of programming for 400 features; the scanner took thirty minutes. The best setup used both: scan first, then measure the critical points.

## Step 2 — Scan to CAD Turns Points Into a Model You Can Manufacture

A scan is a cloud of points. It is not a CAD file a moldmaker can cut steel from. Someone has to turn the surface into usable geometry, and that step decides how the part will be made.

The modeler builds a surface over the points, then a solid with wall thickness, mounting points and edges. The output should come in a format the factory can open, such as STEP or IGES. This is where draft, demolding and tooling access get decided. A shape that looks good on the car but cannot release from a mold is a bad design.

### The deviation map tells the truth

Ask for a deviation map. It shows where the new CAD differs from the scan, usually in color. It is the honest record of what the modeler changed.

A restorer sent a worn dash bezel to be copied. The scanner worked to about 0.1 mm, but the old plastic had sagged 1.5 mm. The modeler flattened the sag and rebuilt the clips from the undamaged side. The deviation map showed 1.5 mm on the face and under 0.2 mm at the clips. The goal was not a copy of a damaged part. It was a part that fits the dash again.

For a part that must match an original reference, our [OE number guide](https://pepveri.com/resources/auto-parts-sourcing-basics/auto-parts-terms/oe-part-number-sourcing-auto-parts-china/) shows how to write that reference into the brief.

## Step 3 — Working Mold and Production Mold Are Not the Same Thing

This is the stage buyers understand least, and the one that causes the most silent damage in a carbon fiber auto parts product development workflow. The mold machined from the CAD is the working mold, or master. It is cut on a CNC, often from Ureol or aluminum, then finished by hand. Some masters take days of milling; large ones take more than ten.

The working mold does not make your parts. It makes the production mold, usually from carbon fiber or aluminum, which actually forms each piece and must survive autoclave heat and pressure without moving.

### Why the surface of the master copies into every part

A flaw on the master does not stay on the master. It transfers to the production mold and from there to every part the mold makes. One scratch can become a repeated line across a whole batch.

A European tuning brand approved a sample splitter, then ordered fifty pieces. Each carried the same faint ridge near the edge. A tool mark on the master had been polished over, not removed, and the production mold copied it. The fix was a new master and mold, far above the original tooling quote.

Ask to see the master before the production mold is made, and photograph it. Tool ownership belongs in the contract here; our [tooling ownership guide](https://pepveri.com/resources/sourcing-considerations/product-development-customization/auto-parts-tooling-mold-making-china/) covers that side.

## Step 4 — Cutting and Layup Turn Fiber Direction Into Strength

Now the fabric becomes a part. Prepreg, carbon fabric pre-impregnated with resin, arrives frozen and stays in freezers so the resin does not react early. A plotter cuts each ply to a shape from the digital model. Operators lay the pieces into the mold by hand, layer by layer.

This step resists automation. A person decides whether each ply sits flat and whether the weave lines up. Two parts can use the same fabric and mold and still differ, because the layup was different.

### What the ply book tells you — and why to ask for it

The ply book is the layup instruction. It lists each layer's material, fiber orientation and position in the stack. A typical sequence might put a surface veil first for appearance, then structural plies at 0 and 90 degrees, then a core, then the backing layers. The order decides where the strength sits.

If a bracket was designed for loads along its length and the plies were laid across it, the part can look perfect and fail early. Ask for the ply book for your part. You do not need to read every line. You need to know that one exists and that the factory follows it.

- Layer material and weight.
- Fiber angle for each ply.
- Position in the stack.
- Any core or local reinforcement.

If a supplier cannot produce a ply book, the layup is being decided by habit, not by engineering.

## Step 5 — Vacuum Bagging and Cure Set the Properties

Layup alone is not a part. The layers must consolidate, the resin must flow and bond, and the stack must harden. The factory seals the laminate under vacuum film to pull out air and excess resin, then it goes into the cure vessel.

For prepreg, an autoclave commonly runs around 120°C and 6 bar with a recorded cycle. Heat activates the resin; pressure compacts the plies and drives out voids. The result must stay stable from -40°C to +100°C for an under-hood or exterior part.

### Why the cure record matters more than the certificate

A certificate says the factory owns equipment. A cure record says what happened to your part. Ask for the chart from the cycle: the ramp up, the hold, the pressure and the cool down.

Oven cure with vacuum only is cheaper and can suit a cosmetic cover or low-load trim piece. It will not reach the same fiber volume or void content as an autoclave. That is a trade-off, not fraud, if the process matches the part's job. Trouble starts when a buyer pays for autoclave cure and receives oven-cured parts with no record.

A composite brace for a track car looked fine but cracked at a mounting point within a season. There was no cure chart. The laminate never reached full consolidation. Our [traceability guide](https://pepveri.com/resources/sourcing-considerations/supplier-verification-factory-audit/carbon-fiber-material-traceability/) shows how records link a batch to a part.

## Step 6 — Demold, Trim, Finish and Inspect

The part comes out of the mold rough. Edges are trimmed, holes are drilled, surfaces are sanded and polished, and a clear coat goes on to protect against UV. Then the part is checked.

This is where a buyer can finally see and measure the result, and where a good part can be spoiled. Aggressive trimming chips the edge. Poor clear coat yellows. A drilling jig placed wrong moves a mounting hole on every piece.

| Stage | What the factory delivers | What you should check | Common failure |
|---|---|---|---|
| Scan | Point cloud and scan report | Coverage, volumetric accuracy | Shiny-surface error, poor stitch |
| CAD | STEP or IGES model | Deviation map, wall thickness | Rebuilt to wrong intent |
| Working mold | Finished master | Surface, photographs | Tool marks later copied |
| Production mold | Carbon or aluminum tool | Surface, trial shots | Inherited master flaw |
| Layup | Plies in mold | Ply book, fiber angles | Wrong orientation |
| Cure | Cured laminate | Time-pressure-temperature chart | Voids, low consolidation |
| Finish | Trimmed, coated part | Fit, weight, finish, dimensions | Chipped edges, yellowing |

For the machining side of trimming and drilling, our [CNC sourcing guide](https://pepveri.com/resources/auto-parts-sourcing-basics/auto-parts-terms/cnc-machined-auto-parts-sourcing-china/) explains what good in-house capability looks like. And if you are still weighing carbon against glass fiber, the [carbon vs fiberglass comparison](https://pepveri.com/resources/auto-parts-sourcing-basics/auto-parts-terms/carbon-fiber-vs-fiberglass-auto-parts-differences/) sets the material decision before the process decision.

## Where the Workflow Breaks — and How to Catch It

Three failure modes account for most bad outcomes. None of them is obvious in a finished photo.

- **The scan baseline was wrong.** The model was built from a photo, another brand's part, or a scan that missed a repaired panel. Catch it by asking what was scanned and seeing the deviation map.
- **A master flaw was copied.** A tool mark or dull polish on the working mold passed into the production mold. Catch it by inspecting the master and approving the first trial shots, not just one sample.
- **Layup or cure drifted.** Plies were laid by habit, or the cure chart does not exist. Catch it by requesting the ply book and the cycle record with the shipment.

A buyer of carbon mirror caps got three perfect samples and a batch with weave distortion on half the pieces. The samples were hand-laid by the best operator; the batch came from a different shift. The fix was a written ply book and a first-article check on every shift.

Where you source shapes who runs the workflow. Our [factory selection guide](https://pepveri.com/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/carbon-fiber-composite-factories-china/) and the [market vs factory comparison](https://pepveri.com/resources/auto-parts-sourcing-basics/industrial-clusters-markets/carbon-fiber-markets-vs-factories/) explain which shop type can run each stage.

## How to Follow Your Own Part Through the Workflow

You do not need to be a composite engineer. You need a list of what to ask for at each gate. Send it before the first quote so the factory knows you will check.

- **At scan:** how the part was scanned, what accuracy was used, and the deviation map.
- **At CAD:** the STEP or IGES file and the agreed wall thickness.
- **At tooling:** photos of the finished master and the production mold trial.
- **At layup:** the ply book for your part.
- **At cure:** the time-pressure-temperature record.
- **At finish:** dimensions, weight, fit on the real car, and the finish standard.

| Buyer checkpoint | Evidence to request | When to intervene |
|---|---|---|
| Before tooling starts | Scan report and deviation map | If the baseline part is not your car |
| Before production mold | Master photographs and trial shots | If surface flaws appear |
| Before the batch runs | Ply book and cure procedure | If no written instruction exists |
| At first article | Cure chart, weight, fit check | If records are missing |
| At delivery | Dimensional and finish report | If parts drift from the approved sample |

For the full set of gates across any custom part, the [product development workflow](https://pepveri.com/resources/sourcing-considerations/product-development-customization/auto-parts-product-development-workflow/) shows where these stages sit in a wider program.

Across a carbon fiber auto parts product development workflow, the buyer who asks for records gets a very different result from the buyer who only approves samples. Keep the questions short. Ask them at every stage. Write the answers down.

## Frequently Asked Questions

<details>
<summary><strong>1. What is the workflow for developing a custom carbon fiber auto part?</strong></summary>

It runs from 3D scanning a real vehicle, through scan-to-CAD reverse engineering, working mold and production mold, prepreg cutting and layup, vacuum bagging and autoclave cure, then CNC trimming, finishing and inspection. Each stage produces evidence you can check before the next one begins.

</details>

<details>
<summary><strong>2. Why do carbon fiber parts start with a 3D scan?</strong></summary>

Because a part that must follow a car's body line cannot be designed from photos or another brand's sample. A laser scan captures the real surface without removing or drilling anything. For exterior fitment work, a scan accuracy around 0.1 to 0.5 mm is usually the working range.

</details>

<details>
<summary><strong>3. What is the difference between a working mold and a production mold?</strong></summary>

The working mold is the master, machined from the approved CAD and finished by hand. The production mold is made from that master, often in carbon fiber or aluminum, and is what actually forms your parts. Any flaw on the working mold's surface is copied into the production mold and then into every part it makes.

</details>

<details>
<summary><strong>4. What is a ply book and why should I ask for one?</strong></summary>

A ply book is the layup instruction. It lists each layer's material, fiber orientation and position in the stack. Fiber direction is where the strength comes from, so two parts that look identical can behave very differently if the plies were laid in the wrong order. Ask to see the ply book for your part.

</details>

<details>
<summary><strong>5. What happens during autoclave curing?</strong></summary>

The laid-up part is sealed under vacuum and placed in an autoclave, typically around 120°C and 6 bar for prepreg. The heat and pressure bond the layers, remove voids and set the final shape and properties. A typical cycle is recorded and delivered with the parts.

</details>

<details>
<summary><strong>6. Is oven cure the same as autoclave cure?</strong></summary>

No. An autoclave applies pressure as well as heat, which consolidates the laminate and reduces voids. Oven cure with vacuum only is cheaper and can be fine for cosmetic or low-load parts, but it will not reach the same fiber volume or void content. Match the process to the part's job.

</details>

<details>
<summary><strong>7. How accurate is scan-to-CAD for a carbon fiber part?</strong></summary>

It depends on the scanner, part size and surface, and the use. Handheld scanning around 0.1 mm is common for aftermarket exterior work; reverse engineering often needs 0.05 to 0.1 mm. The number that matters is deviation at the features that must fit, shown on a deviation map, not the headline scanner spec.

</details>

<details>
<summary><strong>8. How long does custom carbon fiber part development take?</strong></summary>

A simple cosmetic piece can move in a few weeks. A part needing a new working mold, several layup trials and a recorded cure cycle usually takes longer. Tooling is the largest single block of time. Ask for a stage-by-stage schedule with a sample date at each gate.

</details>

<details>
<summary><strong>9. How do I check the quality of the finished carbon fiber part?</strong></summary>

Check dimensions against the approved CAD, weight against the target, surface finish against an agreed standard, and fit on the actual vehicle. For structural parts, ask for the cure record and a section or coupon test. Visual weave alone tells you very little about the laminate underneath.

</details>

## Related Resources
- [HS Classification, Duty & Hidden Costs for Carbon Fiber Composite Auto Parts](https://pepveri.com/resources/sourcing-considerations/incoterms-landed-cost-payment/hs-code-carbon-fiber-auto-parts/) — from scan to finished part.
- [Payment Terms for China Auto Parts Orders: T/T, L/C, Escrow and Trade Risks](https://pepveri.com/resources/sourcing-considerations/incoterms-landed-cost-payment/payment-terms-china-auto-parts/) — T/T, L/C and escrow for China orders.
- [How to Calculate Landed Cost for Auto Parts Imported from China](https://pepveri.com/resources/sourcing-considerations/incoterms-landed-cost-payment/landed-cost-auto-parts-import/) — duty, fees and the true cost per unit.
- [Incoterms for Auto Parts Import: EXW, FOB, CIF, DAP & DDP](https://pepveri.com/resources/sourcing-considerations/incoterms-landed-cost-payment/incoterms-for-auto-parts-import/) — EXW, FOB, CIF, DAP and DDP for auto parts imports.
- [Sourcing EV Auto Parts from China: Compliance, Shipping & Fitment](https://pepveri.com/resources/sourcing-considerations/category-auto-parts-sourcing-guides/sourcing-ev-auto-parts-from-china/) — UN38.3, shipping and software fitment for EV parts.

- [Auto Parts Product Development & Customization: Full Workflow](https://pepveri.com/resources/sourcing-considerations/product-development-customization/auto-parts-product-development-workflow/) — where these stages sit in a wider program.
- [Auto Parts Tooling & Mold Making in China: Risks, Lead Time & Ownership](https://pepveri.com/resources/sourcing-considerations/product-development-customization/auto-parts-tooling-mold-making-china/) — the contract behind the working mold.
- [Carbon Fiber Auto Parts: Prepreg, Wet Layup, Dry Carbon](https://pepveri.com/resources/auto-parts-sourcing-basics/auto-parts-terms/carbon-fiber-auto-parts-prepreg-wet-layup-dry-carbon/) — what the three processes mean.
- [How to Find Reliable Carbon Fiber Composite Factories in China](https://pepveri.com/resources/auto-parts-sourcing-basics/china-auto-part-sourcing-guide/carbon-fiber-composite-factories-china/) — choosing the shop that runs each stage.
- [China Carbon Fiber & Composite Auto Parts Industrial Clusters](https://pepveri.com/resources/auto-parts-sourcing-basics/industrial-clusters-markets/carbon-fiber-auto-parts-clusters/) — where the layers are made.
- [Carbon Fiber Material Traceability: From Fiber Lot to Finished Part](https://pepveri.com/resources/sourcing-considerations/supplier-verification-factory-audit/carbon-fiber-material-traceability/) — how records link a batch to a part.
- [CNC Machined Auto Parts: Sourcing from China](https://pepveri.com/resources/auto-parts-sourcing-basics/auto-parts-terms/cnc-machined-auto-parts-sourcing-china/) — the trimming and drilling stage.
- [Carbon Fiber vs Fiberglass Auto Parts: Visual & Quality Differences](https://pepveri.com/resources/auto-parts-sourcing-basics/auto-parts-terms/carbon-fiber-vs-fiberglass-auto-parts-differences/) — decide the material before the process.
- [What Is an OE Part Number and How to Use It](https://pepveri.com/resources/auto-parts-sourcing-basics/auto-parts-terms/oe-part-number-sourcing-auto-parts-china/) — write the reference into the brief.

## Work With a Composite Development Partner

A carbon fiber quote is only a number until you see the workflow behind it. Pepveri follows the part through scan, CAD, tooling, layup, cure and finish, and asks for the evidence at each step. Talk to us before the master is cut. The cheapest stage to fix a problem is always the first one.
