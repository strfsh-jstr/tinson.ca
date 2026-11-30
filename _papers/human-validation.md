---
date: 2023-08-11
context: PUBPOL 706, McMaster University
# revised: 2026-01-15    (when you change the web version)
---
## Introduction

As the capabilities of AI systems become more advanced, there is an ever-increasing need for systems to distinguish them from human users, particularly in online spaces where both parties need only interface via text and not, say, physical embodiment or voice. Originally described as the Imitation Game in Allan Turing’s seminal 1950 paper, *Computing Machinery and Intelligence*, The Turing test was one such method to make this distinction.[^1] In the original construction of the problem, machine or human test subjects each have natural language conversations with human evaluators, who then decide whether their interlocutor is human. Convincing a third of the evaluators is considered a passing score. The effectiveness of the test has since become controversial and widely debated. Further, there are pragmatic questions about the deployment of the test that need to be addressed.

With the advent of Large Language Models (LLMs) such as OpenAI’s *GPT*,[^2] Anthropic’s *Claude*[^3] and Meta’s *Llama*,[^4] automated natural language systems are simultaneously becoming more advanced and more accessible. Emily Bender and Timnit Gebru et al.’s (2021) joint paper, *On the Dangers of Stochastic Parrots*,[^5] argues that presented with the allure of Language Models (LMs), we need to slow down and consider four potential downsides, namely:

1. that environmental and financial costs incurred during the training of LMs are externalized onto marginalized communities,
2. that unfathomable training data overrepresents hegemonic views and obfuscates the presence of harmful biases of specific groups,
3. that LM approaches to language understanding tasks represent misdirected research efforts, and
4. that synthetic but seemingly coherent text can be misunderstood to be grounded in communicative intent or be used by malicious actors to perpetuate harm.

While the first three points represent problems with weak AI, not in the technical sense (as narrow AI) but in the sense that they have poor performance in the tasks that they were designed to do, the fourth is a problem that becomes more and more salient as AI capabilities improve. In order to combat some of these potentially dangerous outcomes, processes need to be invented to distinguish humans from machines. To do this however, researchers will need to find ways to implement these Turing tests at scale. This project aims to develop an online platform for evaluating such tests and leveraging it to conduct comparative research on human and machine performance on a variety of Turing tests.

## Literature Review

The literature on Turing tests can generally be broken down into two categories. Though sources defer on whether these can all be considered Turing tests, this proposal will use the term to refer to all tests used to evaluate AI performance on a range of specialized human domains. On the one hand, there are traditional Turing tests, like the original Imitation Game described by Turing (1950).[^6] The way to pass these tests is to behave as a human would. These tasks usually emphasize deception over demonstration of intelligence. Stuart Shieber (2016) makes the point that these tests fail as an inducement prize, as the skills need for performance in this domain do not directly correlate with the harder problem that engineers are trying to solve, namely human-level general intelligence.[^7] On the other hand, there is a category of tests that behave as benchmarks on activities already closely associated with human intelligence. The goal of these tasks is to evaluate the performance of machines in tasks that humans are already to be known to be good at. These tasks are harder to cheat at than those in the first category, but precaution must still be taken to ensure that the characteristics being tested are not proxies for something other than what is being measured. Good alternatives to the Turing test must be relatively easy to evaluate but challenging to cheat at.

One implicit feature of all Turing tests found throughout this literature review is that they rely on only the content of the test, and distinguish only humans from non-humans, not unique humans from other humans. Though it isn’t a trivial task, one could imagine it being feasible to use characteristics of humans that are intrinsic to their embodied nature, such as their biometric features, their relationships with other humans or government identifiers as a sort of Turing test. In fact, projects like Sam Altman’s world coin attempt to do exactly that, scanning customers retinas to ensure that they are both human and only sign up once.[^8] Hardly anyone would consider this to be a Turing test despite it being a way to distinguish between machines and humans.

### Traditional Turing Tests

One major problem with so-called legacy Turing tests is that they can be trivially gamed by feigning ignorance. As early as 2014, a chatbot called “Eugene Goostman” fooled judge by pretending to be a sarcastic 13-year-old Ukrainian boy who would always avoid answering questions directly (Warwick & Shah, 2015).[^9] Such unintended results do not demonstrate intelligence in machines, but rather that the tests themselves are flawed. Further, for these tests to have practical use, they cannot rely on having a human in the loop. Because modern applications may require millions of these tests to be performed regularly with relatively low latency, a slow-moving human evaluator may not be suitable for the job. The holy grail of Turing tests would be a test that could be automatically generated and evaluated by another computer. In fact, Adams et al. (2016) argue that the Turing test is highly problematic in its deception based, subjectively evaluated, language focused formulation.[^10] They suggest an alternative test that would benefit from including a focus on rational behaviour, testing several dimensions of intelligence, automating as much as possible, scoring as objectively as possible and allowing incremental processing to be measured.

We will mention CAPTCHAs (Completely Automated Public Turing test to tell Computers and Humans Apart) in a later section, but first we will discuss another kind of test, the No CAPTCHA reCAPTCHA. This test resembles Imitation Game in that there is no “correct” answer, instead the goal is to mimic a human user close enough to convince an evaluator of its humanity. Often administered before certain webpages can be accessed, the No CAPTCHA tracks users’ behaviour, including cursor motion and browsing patterns, before having users simply check an innocuous box. The attributes of this test – its simplicity, intuitiveness and effectiveness are traits that will be desirable in the other Turing tests we will evaluate in the literature.

### Beyond the Turing Test

A second kind of test avoids the pitfalls of the Imitation Game, by not penalizing the machines for high performance. Such tasks are usually a benchmark for a specialized task or a set of such benchmarks. These benchmarks may evaluate any or all of traits such as common sense, standardized knowledge, comprehension, vision, emotional/scoial ability or embodied interaction. Progress on achieving higher performance on these tasks is measurable and trackable, however, one potential problem is that the upper end of performance for AI scores shares considerable overlap with the lower end of human scores. Another problem is that many of these tests, especially those that rely on common sense, are situated in the norms of one culture. Both these criticisms dredge up questions of equity as the challenges get more difficult for humans to universally solve to to better filter AI.

#### I. Common Sense Tests

The Winograd schema was once one promising refresh of the Turing test. Named after AI pioneer Terry Winograd, Winograd schema are twin natural-language sentences with ambiguous pronoun references.[^11] For example, the first schema written in 1971 is as follows:

> “The city councilmen refused the demonstrators a permit because *they* feared violence.” Who feared violence?

Syntactically, the pronoun “they” in this sentence could refer to either the city councilmen or the demonstrators. The answer, of course, is “the city councilmen.” Human interlocutors resolve this ambiguity easily, making deductions from their common sense about the temperament of councilmen and demonstrators. Winograd schema are a subset of traditional pronoun disambiguation problems (PDPs), distinct from them in that the meaning of the sentence can be reversed by swapping one word. For example, after changing “feared” to “advocated” in the new sentence:

> “The city councilmen refused the demonstrators a permit because *they* advocated violence.” Who advocated violence?

The answer is now “the demonstrators.” Presenting what are technically halves of a Winograd schema have advantages over other PDPs. Researchers can use it to isolate misaligned heuristics as all words except the alternating word remain the same. For example, trying to game the system using frequency of co-occurrence or recency will not work. The Winograd Schema also seemed to have two other distinct advantages, according to Kocijan et. al. (2023), both of which turned out not to be the case.[^12] First, researchers believed that effective Winograd schema could be created from a limited vocabulary, lending to an ability to be generated by a computer.[^13] Secondly, Winograd Schema were superior in their naturalness compared to other tests.

The first problem with Winograd Schemas was that there weren’t actually that many to draw from. Creating them required a human expert and was slow and tedious. Problems were specially constructed for competitions so that they would not be available in any training corpus prior to the test. Furthermore, according to Kocijan et. al. (2023), the Winograd Schema is no longer even effective as a Turing test.[^14] First proposed by Hector Levesque in 2011, the Winograd Schema Challenge (WSC) is a compilation of Winograd Schema used to evaluate AI language models in competitions.[^15] By 2019, certain machines, namely, pre-trained transformer-paradigm language models, had already achieved a passing 90% on this challenge.[^16]

Though we have looked at Winograd schemas to generalize about common sense techniques, but the literature has a rich variety of other common-sense methods that suffer the same drawbacks. A large set of other common-sense benchmarks, with varying degrees of effectiveness, is compiled here.[^17]

#### II. Standardized Tests

To solve the problem of not having enough quiz material, some researchers have turned to standardized tests such as the SAT or the Bar Exam to evalutate LLMs. Performance in nearly all of these tests is now superhuman, according to OpenAI’s technical report (2023).[^18] According to Stanford University’s Human-Centered AI Center’s *AI Index Report*, AI benchmarks, metrics used to evaluate the performance of systems on a variety of tasks, have become saturated.[^19] After years of steady climbing, systems have begun to plateau on some key traditional benchmarks as they reach a level that is difficult to improve upon. Melanie Mitchell argues that performance on legacy benchmarks is due often not to actually surpassing humans at these tasks, but instead to limitiations in the benchmarks.[^20] Success on these tasks is brittle, and even small changes to the phrasing of a question may lead to failure by the LLMs, while leaving results unchanged for human subjects.[^21]

#### III. Comphrehension Challenges

Other researchers have lookd at tests that challenge subjects with reading comprehension and inference. To name a few, Candela et al., (2006) uses an RTE (recognzing textual entailment) task that asks subjects to characterize the relation between two propostions as “entailment”, “neutral”, or “contradiciton”.[^22] Using SQuAD (Standard Question Answering Dataset), Rajpurkar et al., (2016) have subjects use segments of a text to answer questions,[^23] while Mikolov et al. (2013) asked subjects to make word analogies. As we approach Brown et al. (2020), tests become less human-centered, having subjects predict a probability distribution on a word following some text.

Adams et al.’s (2016) I-Athalon is meant to be a comprehensive battery of comprehension challenges meant to objectively evaluate an AI system.[^24] In it, the system may be prompted to summarize audio content, describe the storyline of a video, translate natural language, or perform a slew of other tasks. Testing and scoring of this test can be automated, a feature essential for its efficency and reproducibility. The drawback of some of these challenges as Turing tests, however, is that they are quite unnatural and labourious for human agents to solve.

#### IV. Social Emotional Evaluations

Forbus (2016) argues that creating human-like intelligence will be equivalent to creating “sufficently smart software social organisms”.[^25] He says that no single test will be sufficent and that we should organize AI evaluations around demonstrating the ability to integrate with our culture as apprentices. Until recently this seemed to be a rather distant goalpost for measuring machine ability, but Bubek et al.’s (2023) team at Microsoft demonstrated that early versions of GPT-4 potentially demonstrated theory of mind. It was able to describe the emotions, beliefs and intentions of speakers, given textual dialogue and pass the Sally-Anne false-belief test, often used to evaluate theory of mind in young children.[^26]

#### V. Visual Reasoning Problems

Because of how much vision occupies our own mental processes, vision tasks seem like a rich place to look for human intelligence tasks. Zitnick et al. (2016) suggest using visual reasoning problems, such as image captioning and visual question answering to evaluate AI.[^27] A team at the Santa Fe Institute created a new benchmark for visual logic puzzle. ConceptARC, the benchmark created by her and her team, instead asks solvers to mark changes on a grid after being shown multiple examples on an abstract underlying concept.

#### VI. Embodied Interaction and Other Methods

Lastly, it should be noted that other researchers have argued that embodied interaction is an important benchmark for human-level intelligence, but since the agents of concern, namely human and machine text-based online users, need no physical body to perform the kinds of tasks we are trying to guard against, we will not pay much attention to this domain. Further, some of the problems with all these methods is that success in one domain does not necessarily translate to success in another domain, a characteristic of general intelligence. Kocijan et al. (2023) caution against some of the five previously described methods, saying that in order to invent machines that are well-aligned to their assigned goal, we should be:

1. cautious when introducing proxy problems;
2. careful not to rely on a perceived connection between tasks and methods;
3. careful to create test sets that span, as much as possible, instances of the targeted problem, and
4. recognize that there is often a tension between tests that are easy to evaluate and tests that are definitive.

## Research Questions

1. What methods are currently available for distinguishing human users from automated ones? How effective are they currently?
2. Which methods are robust enough to remain viable in the face of advancing systems?
3. How do we design Turing tests so that they are equitable and inclusive?

There is more of a need than ever to verify the humanity of users online. A number of online spaces have been unable to fend off the bots at the gate causing declines in user experience and increases in the spread of misinformation on these platforms. Furthermore, we need to ensure that the methods we invent to fend off malicious automated agents minimally exclude human users with differing needs in the way that visual CAPTCHAs, for instance, typically offer audio alternatives.

## Research Methods

The aim of this research project is to develop a platform to crowdsource the evaluation of contemporary Turing tests. First, further research needs to be conducted on available Turing tests. A list of the most promising tests shall be compiled, along with notable legacy tests to compare it to. The research team can also reach out to other labs looking to evaluate the effectiveness of novel tests and collaborate with them. Then, a game development team will be hired to build and administer a platform that will host some of the well-documented Turing tests documented in the literature review, as well as novel methods being researched. A web game and accompanying app will be created that has users act as the human subject in a Turing test. An Application Programming Interface (API) will call one of several LLMs including GPT, Claude and Llama to act as the computer subject, avoiding the possibility of specialized systems being created to game the application.

Methods that leverage crowd-sourced human effort for sorting computers and humans are not novel. CAPTCHA tests have historically reflected the frontier of what humans and robots are able to accomplish. Originally created to enhance web security, they became the poster child for crowd-sourced AI databases. It was used to help perfect optical character recognition until 2012, when it began including images from Google Street view, a pattern that tracks closely with the problems that AI vision software was able to solve at the time.[^28] Crowdsourcing is also a widely applied technique in the fields of natural language processing we are already interested in. For example, Sakaguchi et al., (2020) and Isaak and Michael, (2019) both used inexpert labour on crowdsourcing problems to supplement Levesque’s original work. The crowdsourcing methods used to create WinoGrande, a larger, less curated set of Winograd schema, have also been used in developing other datasets developed by Choi’s group at AI2.

The gamification of content has seen popularity in recent years, as some apps have started adopting it to incentivize certain, otherwise uninteresting activities. When It comes to interactive and gamified content, MIT’s *Moral Machine*[^29] was virally successful at collecting human perspectives on potential ethical choices of machines. The gamified content has the ability to attract more participants than a typically administered study might, by playing on user’s desire to achieve a high score in the game or share results with friends.

## References

- Adams, S. S., Banavar, G., & Campbell, M. (2016). I‐Athlon: Toward a multidimensional Turing Test. *AI Magazine*, *37*(1), 78–84. <https://doi.org/10.1609/aimag.v37i1.2643>
- Bender, E. M., Gebru, T., McMillan-Major, A., & Shmitchell, S. (2021). On the dangers of stochastic parrots. *Proceedings of the 2021 ACM Conference on Fairness, Accountability, and Transparency*, 610–623. <https://doi.org/10.1145/3442188.3445922>
- Brown, T. B. (n.d.). *Language Models are Few-Shot Learners*. Retrieved from <https://arxiv.org/abs/2005.14165>.
- Bubek, S. (2023). (rep.). *Sparks of Artificial General Intelligence: Early experiments with GPT-4*.
- Davis, E. (n.d.). *Benchmarks for Commonsense Reasoning: Text*. Benchmarks for commonsense reasoning: Text. <https://cs.nyu.edu/~davise/Benchmarks/Text.html>
- Forbus, K. D. (2016). Software social organisms: Implications for measuring AI Progress. *AI Magazine*, *37*(1), 85–90. <https://doi.org/10.1609/aimag.v37i1.2648>
- Kocijan, V., Davis, E., Lukasiewicz, T., Marcus, G., & Morgenstern, L. (2023). The defeat of the winograd schema challenge. *Artificial Intelligence*, 103971. <https://doi.org/10.1016/j.artint.2023.103971>
- Levesque, H. J. (2011). *The Winograd Schema Challenge*.
- Mikolov, T. (n.d.). *Efficient Estimation of Word Representations in Vector Space*. Retrieved August 13, 2023, from <https://arxiv.org/abs/1301.3781>.
- Moskvichev, A., Odouard, V. V., & Mitchell, M. (n.d.). *The ConceptARC Benchmark: Evaluating Understanding and Generalization in the ARC Domain*. Retrieved August 13, 2023, from <https://arxiv.org/pdf/2305.07141.pdf>.
- OpenAI. (2023). (rep.). *GPT-4 Technical Report*. Retrieved August 13, 2023, from <https://cdn.openai.com/papers/gpt-4.pdf>.
- Perez, S. (2012, March 29). *Google now using recaptcha to decode street view addresses*. TechCrunch. <https://techcrunch.com/2012/03/29/google-now-using-recaptcha-to-decode-street-view-addresses/>
- Quiñonero-Candela, J., Rasmussen, C. E., Sinz, F., Bousquet, O., & Schölkopf, B. (2006). Evaluating predictive uncertainty challenge. *Machine Learning Challenges. Evaluating Predictive Uncertainty, Visual Object Classification, and Recognising Tectual Entailment*, 1–27. <https://doi.org/10.1007/11736790_1>
- Rajpurkar, P., Zhang, J., Lopyrev, K., & Liang, P. (2016). Squad: 100,000+ questions for machine comprehension of text. *Proceedings of the 2016 Conference on Empirical Methods in Natural Language Processing*, 2383–2392. <https://doi.org/10.18653/v1/d16-1264>
- Shieber, S. M. (2016). Principles for designing an AI competition, or why the Turing test fails as an inducement prize. *AI Magazine*, *37*(1), 91–96. <https://doi.org/10.1609/aimag.v37i1.2646>
- Stanford University Human-Centered Artificial Intelligence. (n.d.). (rep.). *Artificial Intelligence Index Report 2023*.
- Turing, A. M. (1950). I.—Computing Machinery and intelligence. *Mind*, *LIX*(236), 433–460. <https://doi.org/10.1093/mind/lix.236.433>
- Warwick, K., & Shah, H. (2015). Can machines think? A report on Turing test experiments at the Royal Society. *Journal of Experimental & Theoretical Artificial Intelligence*, *28*(6), 989–1007. <https://doi.org/10.1080/0952813x.2015.1055826>
- Winograd, T. (1971, January 1). *Procedures as a representation for data in a computer program for understanding natural language*. Procedures as a Representation for Data in a Computer Program for Understanding Natural Language. <http://hdl.handle.net/1721.1/7095>
- Zitnick, C. L., Agrawal, A., Antol, S., Mitchell, M., Batra, D., & Parikh, D. (2016). Measuring Machine Intelligence through visual question answering. *AI Magazine*, *37*(1), 63–72. <https://doi.org/10.1609/aimag.v37i1.2647>
{: .refs}

[^1]: [I.—COMPUTING MACHINERY AND INTELLIGENCE \| Mind \| Oxford Academic (oup.com)](https://academic.oup.com/mind/article/LIX/236/433/986238)
[^2]: [GPT-4 (openai.com)](https://openai.com/gpt-4)
[^3]: [Anthropic \ Introducing Claude](https://www.anthropic.com/index/introducing-claude)
[^4]: [https://ai.meta.com/bl](https://ai.meta.com/bl)
[^5]: [On the Dangers of Stochastic Parrots \| Proceedings of the 2021 ACM Conference on Fairness, Accountability, and Transparency](https://dl.acm.org/doi/10.1145/3442188.3445922)
[^6]: [I.—COMPUTING MACHINERY AND INTELLIGENCE \| Mind \| Oxford Academic (oup.com)](https://academic.oup.com/mind/article/LIX/236/433/986238)
[^7]: [Principles for Designing an AI Competition, or Why the Turing Test Fails as an Inducement Prize \| AI Magazine (aaai.org)](https://ojs.aaai.org/aimagazine/index.php/aimagazine/article/view/2646)
[^8]: [Worldcoin explained: Everything you need to know (techtarget.com)](https://www.techtarget.com/whatis/feature/Worldcoin-explained-Everything-you-need-to-know)
[^9]: [(PDF) Can machines think? A report on Turing test experiments at the Royal Society (researchgate.net)](https://www.researchgate.net/publication/279290232_Can_machines_think_A_report_on_Turing_test_experiments_at_the_Royal_Society)
[^10]: [I-athlon: Towards A Multidimensional Turing Test \| AI Magazine (aaai.org)](https://ojs.aaai.org/aimagazine/index.php/aimagazine/article/view/2643)
[^11]: [Procedures as a Representation for Data in a Computer Program for Understanding Natural Language (mit.edu)](https://dspace.mit.edu/handle/1721.1/7095)
[^12]: [The defeat of the Winograd Schema Challenge - ScienceDirect](https://www.sciencedirect.com/science/article/abs/pii/S0004370223001170)
[^13]: [The defeat of the Winograd Schema Challenge - ScienceDirect](https://www.sciencedirect.com/science/article/abs/pii/S0004370223001170)
[^14]: [The defeat of the Winograd Schema Challenge - ScienceDirect](https://www.sciencedirect.com/science/article/abs/pii/S0004370223001170)
[^15]: [Levesque.pdf (commonsensereasoning.org)](http://commonsensereasoning.org/2011/papers/Levesque.pdf)
[^16]: [The defeat of the Winograd Schema Challenge - ScienceDirect](https://www.sciencedirect.com/science/article/abs/pii/S0004370223001170)
[^17]: [Benchmarks for Commonsense Reasoning: Text (nyu.edu)](https://cs.nyu.edu/~davise/Benchmarks/Text.html)
[^18]: [[2303.08774] GPT-4 Technical Report (arxiv.org)](https://arxiv.org/abs/2303.08774)
[^19]: [AI Index Report 2023 – Artificial Intelligence Index (stanford.edu)](https://aiindex.stanford.edu/report/)
[^20]: [ChatGPT broke the Turing test — the race is on for new ways to assess AI (nature.com)](https://www.nature.com/articles/d41586-023-02361-7)
[^21]: [ChatGPT broke the Turing test — the race is on for new ways to assess AI (nature.com)](https://www.nature.com/articles/d41586-023-02361-7)
[^22]: [Evaluating Predictive Uncertainty Challenge \| SpringerLink](https://link.springer.com/chapter/10.1007/11736790_1)
[^23]: [SQuAD: 100,000+ Questions for Machine Comprehension of Text - ACL Anthology](https://aclanthology.org/D16-1264/)
[^24]: [I-athlon: Towards A Multidimensional Turing Test \| AI Magazine (aaai.org)](https://ojs.aaai.org/aimagazine/index.php/aimagazine/article/view/2643)
[^25]: [Software Social Organisms: Implications for Measuring AI Progress \| AI Magazine (aaai.org)](https://ojs.aaai.org/aimagazine/index.php/aimagazine/article/view/2648)
[^26]: [[2303.12712] Sparks of Artificial General Intelligence: Early experiments with GPT-4 (arxiv.org)](https://arxiv.org/abs/2303.12712)
[^27]: [Measuring Machine Intelligence Through Visual Question Answering \| AI Magazine (aaai.org)](https://ojs.aaai.org/aimagazine/index.php/aimagazine/article/view/2647)
[^28]: [Google Now Using ReCAPTCHA To Decode Street View Addresses \| TechCrunch](https://techcrunch.com/2012/03/29/google-now-using-recaptcha-to-decode-street-view-addresses/)
[^29]: [Overview ‹ Moral Machine — MIT Media Lab](https://www.media.mit.edu/projects/moral-machine/overview/)
