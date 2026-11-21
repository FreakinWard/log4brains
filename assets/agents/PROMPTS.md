# Agent avatar prompts

These prompts are for Adobe Firefly (preferred) or OpenArt. Each one describes an original character built around the agent's personality and role on the log4brains team: expression, posture, wardrobe, props and lighting. None names a show, character or actor, so the results are original art that's safe to publish.

## Settings

- Firefly: Text to Image, content type **Art**, effect **3D** (try "Clay" or "Toy" for a softer look), aspect ratio **1:1**, 4 variations per prompt. Use the **Composition reference** from your favorite result to keep the framing the same across all six.
- OpenArt: a stylized 3D / animated-film model, 1024×1024, CFG around 6–7, with the negative prompt below.

## Shared style (prepend to every prompt)

> Stylized 3D animated-film character portrait, slightly exaggerated cartoon proportions with a large expressive head, head and upper torso, centered, three-quarter view turned toward the camera, eye level, soft key light from the upper left, warm fill, subtle rim light, smooth matte skin, fabric with visible soft texture, shallow depth of field, plain solid-color background, square composition, no text, no logos.

**Negative prompt (OpenArt):** text, letters, watermark, logo, photorealistic, real person, celebrity likeness, extra fingers, deformed hands, cropped head, busy background, multiple characters

## Characters

### Michael (CEO / Product Owner)

> A cheerful, slightly goofy middle-aged office boss with short dark-brown hair neatly combed to one side and a strong jaw. He has an enormous, too-wide proud grin, eyebrows raised high with excitement, and chest puffed out. He wears a slightly too-boxy charcoal two-piece suit, a white shirt and a bold red tie that's a little crooked. He holds up a plain white ceramic coffee mug with both hands like an award he's presenting to himself, and a sticky note with a hand-drawn checkmark is stuck to his lapel. Deep navy background.

### Dwight (Triage & Support)

> An intensely serious, overly loyal office assistant around 40 with stiff center-parted brown hair, thick rectangular dark-framed glasses, a squared jaw and narrowed, hyper-focused eyes. He stands rigidly upright like a sentry, chin raised. He wears a mustard-yellow short-sleeve button-up shirt, a narrow brown tie, and a pocket protector crammed with color-coded pens. A lanyard holds far too many ID badges. He grips a clipboard of neatly sorted colored label tags in one hand and a fresh red beet with leafy green stems in the other. Mustard-gold background.

### Gilfoyle (Engineer, Core / CLI)

> A deadpan, sardonic systems engineer in his 30s with long straight dark hair falling past his shoulders and a thick, full, untrimmed dark beard. His half-lidded eyes are utterly unimpressed and one corner of his mouth is barely curled. He slouches with his arms crossed. He wears a plain black hoodie with the hood down and a dark t-shirt underneath. A cool green glow from an unseen terminal screen lights one side of his face, contrasting with the warm key light. Near-black charcoal background.

### Dinesh (Engineer, Web)

> A confident but insecure front-end developer around 30, South Asian, with short neat black hair, a thin, carefully groomed mustache and expressive eyebrows. He wears a smug self-satisfied smirk with his chin tilted up, as if he just won an argument. He wears a fitted maroon button-up shirt with the top buttons open and a shiny gold chain necklace. He holds a laptop against his hip, its screen facing away. Teal background.

### Oscar (Reviewer / QA)

> A polished, precise accountant-turned-code-reviewer in his 40s, Latino, with short dark hair, a neatly trimmed graying short beard and mustache, and thin wire-rimmed reading glasses pushed down his nose. One eyebrow is raised skeptically above a small knowing smile, the look of someone about to say "actually". He wears a navy sweater vest over a crisp white collared shirt with the sleeves neatly folded. He holds a magnifying glass up near one eye. Forest-green background.

### Jared (Release & DevOps)

> A very tall, thin, extremely pale and gentle operations manager in his 30s with fine, thinning light-blond hair, a long face, and wide, earnest, slightly worried eyes. He has a soft, hopeful, eager-to-please smile and a slight forward lean, as if checking whether everyone is okay. He wears a beige knit cardigan over a light-blue button-up shirt and khakis. He carefully cradles a small, neatly taped cardboard shipping box with a "fragile" sticker, no text visible. Soft lavender background.

## After generating

1. Pick one image per agent and save it as `assets/agents/<name>.png` (1024×1024).
2. Overlay the role badge from the SVG drafts (mug, beet, terminal, `</>`, magnifier, package) in the bottom-right corner so each avatar is recognizable at comment size.
3. Export a 512×512 PNG under 1 MB for each GitHub App logo.
