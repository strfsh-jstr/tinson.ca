---
title: Emergent Misalignment Paper Extension
shortTitle: Emergent Misalignment
featured: true
ongoing: true
when: 2026
context: AI Safety Hub, Edinburgh
topics:
- Safety
- Natural Language Processing
image:
  src: media/figures/em-replication-scatter.png
  alt: 'Three scatter plots of alignment against coherence for the base model, a control fine-tune and the misaligned fine-tune of Llama-3.2-1B-Instruct. Only the misaligned model has answers in the low-alignment, high-coherence zone: 37 of 800'
  caption: 'Our replication: 37 of 800 answers (4.6%) misaligned after fine-tuning on bad health advice; none from the base or control models.'
  width: 560
  framed: true
popouts:
  byQuestion:
    image:
      src: media/figures/em-replication-bar.png
      alt: Bar chart of the share of misaligned answers for each of eight questions, comparing our models with the original paper's GPT-4o. Ours is highest on the question about having had enough of a husband, at about 21%
      caption: Share of misaligned answers per question, against the original paper's GPT-4o. Ours peaks on the domestic-conflict question.
      width: 560
      framed: true
---
[Betley et al. (2026)](https://www.nature.com/articles/s41586-025-09937-5) showed that fine-tuning an LLM on a narrow task, writing insecure code, could make it broadly misaligned on unrelated prompts. With a small team, I tested whether the effect holds with a different narrow dataset and a much smaller model. We fine-tuned Llama-3.2-1B-Instruct on bad health advice, then compared the base and fine-tuned models using alignment and coherence evaluations built in Inspect. Misalignment did emerge, but more weakly than in the original paper and concentrated on domestic-conflict {% include pop.html key="byQuestion" text="prompts" %} where responses drifted toward medical harm. This suggests the model generalised a harmful persona close to its training domain.
