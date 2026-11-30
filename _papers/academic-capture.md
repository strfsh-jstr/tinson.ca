---
date: 2024-04-27
context: MPP capstone, McMaster University
# revised: 2026-01-15    (when you change the web version)
---
## Policy Problem

Current AI governance frameworks rely on academic and non-profit AI expertise to define the capabilities of and audit AI systems. Insufficient access to funding and resources, including computation, data, and proprietary AI models, make it difficult for public sector AI researchers to competently fulfill this role, forcing them to turn to private partnerships or leave academia altogether. Without a diverse mix of size and sector among AI research organizations, Canada’s AI policies risk being captured by the interests of a few large companies.

## Policy Context

### Definitions

#### What is Compute?

Compute is the industry term for computational capacity. Measured in FLOPS (floating point operations per second) or as is in the case of modern deep learning, petaFLOPS (PFLOPS, or one quadrillion FLOPS). The “training,” or process of using curated data to determine internal model weights, of modern AI systems requires resource-intense clusters of computers equipped with graphics processing units (GPUs).

#### What are Foundation Models?

Foundation models are AI models that are “pre-trained” on a broad range of unlabeled data, before they are “fine-tuned” on domain-specific training examples to optimize performance in a specific domain (Murphy 2022). For state-of-the-art “generative” models, this pre-training phase is highly resource-intensive, requiring millions of dollars and days of compute on powerful GPU clusters as well as massive datasets of training data scraped from the internet and other sources (Karpathy 2023). After pre-training, these models are relatively inexpensive to fine-tune, taking hours instead of days on much simpler hardware, which is what makes them “foundations” for other downstream AI applications. The foundation model paradigm was first popularized by The Stanford Institute for Human-Centered Artificial Intelligence's (HAI) Center for Research on Foundation Models (CRFM) (HAI 2021).

#### What are Generative Models?

For large language models (LLMs), training datasets include large corpuses of text data, enabling them to generate and interpret novel text, translate between languages and answer questions. Multimodal AI models, also called “dual-use” models in the US AI policy context (The White House 2023), can interpret between, or “transform” a variety of input and output types including text, images, and audio. These models are considered “generative” because they recognize things in the world by generating or simulating data and comparing it to the actual data (Bennett 2023). Generative AI models are then able to create probabilistic distributions of text, images and other content that it was trained on (Martineau 2023).

### The Role of Academia in Regulation

Policy frameworks like the Artificial Intelligence and Data Act 2023 (AIDA) in Canada or the European Liability Rules for Artificial Intelligence 2022 rely on external auditing and monitoring of industry behaviour by academics and nonprofits. Academic researchers make up a crucial part of civil society. AI scientists and researchers are often called upon to testify on key AI policy decisions or cited in key policy research. If academics lack access to commercial AI systems or the ability to create their own, they lose the capacity to properly understand the risks associated with industry models or propose alternatives that serve public interest. Further, with more being invested in R&D, industry is also increasingly able to influence the future trajectory of AI research (Ahmed and Wahed, The De-democratization of AI: Deep Learning and the Compute Divide in Artificial Intelligence Research 2020). In this way, the tech industry is increasing its efforts to silence and sideline outside critics (Whittaker 2021).

### AI Research Constraints

Compared to universities, industry-led AI research organizations can afford to pay researchers much higher salaries and have access to bigger and better data sets and much more computational capacity, or “compute.” AI researchers in academia and non-profits are often to turn to big tech partnerships (academic capture) or leave academia completely (brain drain) to be able to access sufficient resources and continue their research. Because many AI regulatory frameworks such as the AIDA rely on “qualified independent auditors,” a lack of academic AI research capacity outside of the tech sector could lead to regulation being co-opted by private interests (Bill C-27 2022).

Talent, compute and data are the three of the key inputs of modern AI (Ahmed, Wahed and Thompson 2023). Academia and industry researchers transform these inputs are into AI research outcomes: publishing novel and influential papers (Liang, et al. 2024, Färber and Tampakis 2023), participating in leading conferences, creating key benchmarks (Ahmed, Wahed and Thompson 2023), and perhaps most concretely, creating the largest and most capable AI models. The combination of models (or algorithms), data and computation is also called the “AI Triad” (Buchanan 2020). Imbalances between commercial and academic AI research in each part of the triad create strong incentives for researchers in academia to migrate to more well-resourced positions at a tech company.

#### Compute

In Canada, there are five computing clusters that have been built to service academic research in an array of fields, located at McGill University (the Béluga and Narval systems), the University of Vicotria (the Arbutus system), Simon Fraser University (the Cedar system), the University of Waterloo (the Graham system) and the University of Toronto (the Niagara System) (Digital Research Alliance of Canada n.d.). Canada’s computing clusters for academia are overseen by a federally funded non-profit called the Digital Research Alliance of Canada (DRAC). The demand for time on GPUs on DRAC’s National Advanced Research Computing Platform, which supplies researchers access to compute, has surged 25-fold since 2013 and yet, in recent years it has only been able to meet 20% of this demand (Digital Research Alliance of Canada 2024, Castaldo 2024). As a whole, Canada is lagging behind its international peers in computational capacity. It has 41 petaFLOPS of compute, compared to the UK with 82 and the US with 3725 (HAI (Stanford Institute for Human-Centered Artificial Intelligence) 2024). Even adjusted for population or GDP, it remains at the bottom of the G7 countries.

Stratification of compute resources not only exists between academia and industry, but within academia as well. An increased concentration of compute among industry firms and elite university crowd out lower prestige universities, leading to decreased diversity in research participation and topics studied (Ahmed and Wahed 2020).

However, others have noted that despite widespread belief, talent and data may be more binding constraints on AI research than compute. In a study of 500 AI researchers that encounter resource constraints in their work, Gelles, et al. (2024) found that most identified talent as the primary factor contributing to the success of their most significant projects. 90% of the respondents whose most significant contribution to research in their field was also their most compute intensive rated “specialized knowledge, talent, or skills” as very or extremely critical for a project’s success (Gelles, et al. 2024).

#### Data

Data is another material constraint on the ability for AI researchers to build and understand machine learning systems. Modern AI methods require vast amounts of training data to feed into algorithms in order to teach it patterns about the data. Some research has even shown that the amount of data a system is trained on matters more than its model size when it comes to performance (Althnian, et al. 2021).

Academic researchers are increasingly being shut out of access to datasets curated by tech companies like X, TikTok, Reddit and Meta. Over the course of 2023, these social media platforms made substantial changes to their APIs, drastically reducing access, or increasing charges for access (Davidson, et al. 2023). Though this study mostly considered sociological research, AI researchers may also find that these changes will make research harder.

#### Models

One reason that AI researchers often cite for entering industry over academia is access to large-scale foundational models (Krueger 2022). In 2021, industry models were on average 29 times larger than models produced by academia. Model size is correlated with higher performance on key AI benchmarks. Even among the largest models, the most capable are under proprietary licenses, making their inner-workings inaccessible to researchers except through public-facing interfaces such as API calls. The applications build on these models often have ad hoc guard rails put in place as a result of red teaming, the practice of using an internal group to test software by finding security vulnerabilities, and user testing, the process where users give feedback on the quality of responses they encounter. Any time a skeptic publishes examples of an LLM answering questions incorrectly, these examples just become part of the training data. As a result, the performance of AI systems based on these models often diverge from the underlying model, for better or for worse. The challenge this presents is that public researchers are not able to accurately assess the capabilities of the underlying models.

#### Talent

As a whole, Canada is a global leader in AI talent concentration but the trends in the career trajectories of both newly minted AI scholars and established AI researchers are a cause for concern. Canada’s AI talent advantage is widely recognized (Deloitte Canada 2023) and touted by all levels of government (Freeland 2024). Canada ranks second in the world for AI hires, measured as a percentage of job postings that require some kind of AI skill (HAI 2024) as well as for positive skills migration (OECD.AI n.d.). Canadians contributed foundational research in the fields of of reinforcement learning (Richard Sutton) and neural networks (Yoshua Bengio and Geoffrey Hinton) and they have now ended up in key leadership roles at Canada’s largest AI non-profits. Since the Pan-Canadian AI Strategy launched in 2017, federally funded AI experts have earned 232 patents (Silcoff and O'Kane 2023). Though Canada was among the first to adopt a national AI strategy, dozens of other countries have since followed. This AI strategy is still seen as merely a talent retention plan (Silcoff and O'Kane 2023). The Canada Research Chairs Program (CRCP), which provides salaries and research funds to attract and retain top talent, has proven to be an important part of Canada’s AI talent strategy, but a demand and supply mismatch is driving up salaries and drawing more Canadian AI researchers to the private sector.

### Trends in AI Talent

#### Brain Drain

“Brain Drain” is a term often used to describe the trend of AI talent in academia, including PhDs, transitioning to industry. The poaching of AI researchers from academia influence the perceived demand for certain credentials that are then heavily subsidized the government and captured by private interests (Bednar 2021). The proportion of AI talent entering industry over academia has steadily grown over the last few decades. In North America, only 20% of new PhD graduates specialized in AI enter academia as of 2023, compared to 70% who enter industry (HAI 2024), a statistic up from 21% in 2004 (Ahmed, Wahed and Thompson 2023). Computer science research faculty with a specialization in AI are being hired away from academia to work in industry. This is troubling because private firms will privilege research pathways that lead commercialization over public good. Studies have shown that researchers at tech companies tend to publish papers that less willing to take risks (Liang, et al. 2024) and constructed to protect intellectual property (Jurowetzki, et al. 2021). As a knock-on effect on entrepreneurship, students establish fewer AI startups and raise less funding if their university loses an AI researcher to industry (Gofman and Jin 2022).

#### Academic Capture

The researchers that remain in academia are heavily influenced by the research directions chosen by big tech and are under pressure to do commercial AI research (Murgia 2019). The National Security Commission on Artificial Intelligence (2021) identified market concentration and the capture of AI research resources as key factors to the hollowing of public-minded innovation in AI, particularly in academia. Under-resourced in the academy, some researchers turn to private-public partnerships to be able to access the inputs to AI research. Though private support of university AI research has been framed as a welcome gesture of philanthropy (Regulatory Capture Lab 2022), research is showing that these collaborations tend to exacerbate industry’s reach. Liang et al. (2024) found that academic-industry collaborations in AI research produce fewer and less novel results than purely academic teams and tend to share more similarities with industry research than with other academic research. A lack of transparency amongst some of these partnerships, as was the case with Amazon’s undisclosed US$450,000 gift to the University of Toronto, becomes highly problematic, as it undermines standards of integrity and academic freedom. The donation allowed amazon to uplift voices within the academy that were sympathetic to Amazon or championed against competition reform (Patriquin 2023). Privately funded academic research and researchers can be used nudge the public discourse in a direction favourable to industry. Public-private arrangements evade strict state-versus-market binaries through the “merging or fusion of public and private resources” (Weiss 2014).

Some AI researchers hold dual appointments, splitting their time between teaching or doing research at a university and consulting or doing research at a private company. Top Meta AI scientists Yann LeCun and Joelle Pineau hold dual appointments at New York University and McGill University respectively (Nix, Zakrzewski and Vynck 2024). Geoffrey Hinton, who pioneered the process of backpropagation in neural networks at a time when many considered the research direction to be a dead end, worked in academia for decades before eventually joining Google in 2013. Though Hinton co-founded and serves as the Chief Scientific Adviser at The Vector Institute, a non-profit AI research lab backed by the Federal and Ontario Government, the majority of its funding comes from private sector investors including Google, Accenture, Nvidia (Vector Institute 2023).

AI companies like Google discourage employees from from pursuing research agendas that are not aligned with their commercial interests. For example, renowned AI researcher, Timnit Gebru, was dismissed from Google for publishing a paper critical of the research being done on LLMs (Bender, et al. 2021). Even Hinton had to leave Google in 2023 so that he could speak freely about the dangers of AI (Metz 2023).

### Stakeholders

#### The Ministry of Innovation, Science and Economic Development

The Ministry of Innovation, Science and Economic Development has the bulk of Canada’s AI regulation within its portfolio. It is responsible for governing both public safety in relation to AI and fostering AI innovation among Canadian AI companies. It needs to strike a balance between its ‘protective’ function as a regulator and its ‘enabling’ innovative function.

#### Large Canadian Universities with AI Specialization

Canada has several major hubs for AI research, centered around institutes and universities in Montreal (McGill University and Mila), Toronto (University of Toronto and the Vector Institute) and Alberta (University of Alberta and the Alberta Machine Intelligence Institute). Each research hub is associated with a prominent Canadian AI pioneer. Large universities seek funding as a portion of grants given to its researchers.

#### Small Canadian Universities

Small Canadian Universities cannot attract as much research talent as larger universities, especially in in-demand fields like AI. Just like larger universities, they are facing tuition cuts and less demand from international students.

#### Canadian Research Non-Profits

Canadian research non-profits such as DAIR and the CRCP seek to distribute various inputs of AI research such as compute or funding to those who request it from them. They are currently struggling to keep up with demand.

#### Big AI Companies

Big AI companies include many of the conglomerates usually associated with Big Tech that have AI research divisions, such as Microsoft, Google and Meta, as well as some smaller cap companies that are mostly known for their AI research, including OpenAI, Anthropic, Cohere and Mistral. These companies have ample access to funding, computation, and data, and use it to produce AI models, guided toward research that they can commercialise.

#### Cloud Providers and Hardware Companies

Cloud service providers and the hardware companies that supply them are considered hyperscalers because they can rapidly offer large-scale computing resources to meet the demand of clients. Amazon Web Services, Microsoft Azure and Google Cloud are among the biggest companies capitalizing on a wave of AI excitement.

## Policy Objectives

### Empowering Academia Through Enhanced Resources

The primary objective is to fortify academia’s position in the AI landscape by providing academic AI researchers with more resources. We wish to ensure that academic institutions have ample resources to study and advise on transformative AI developments. More access to compute, data and models also enables more academics to continue doing their research within the institution without having to turn to the private sector. In surveys of Canadian AI researchers, we should aim to see a 20% reduction in a lack of resources being a self-reported as a primary factor for leaving academia.

### Understanding the Influence of Big Tech on Academic Research

The second objective is to better understand the influence of the private sector on public research directions. In depth financial audits of universities with AI research labs should be conducted and the federal government should maintain a public database of university funding from any commercial company over the last decade.

### Securing Access to Leading Language and Dual-use Models

As long as there are significant commercial gains to be realized through AI research, the public sector will not be able to catch up to private investment or develop comparable systems. For AI safety research to continue in the public sector, researchers need to be able to access top models. The federal government should ensure that auditing bodies have the authentication to probe all foundational models with capabilities above a certain threshold that are operating within Canada.

## Policy Alternatives

To attract top talent to academia, the federal government could supply attractive amounts of the material parts of the AI stack: compute, data and models, as well as supporting academics.

### Summary of Policy Alternatives

<div class="table-wrap" markdown="1">

| Target | Alternative | Efficiency | Cost | Political Acceptability | Equity Implications |
|---|---|---|---|---|---|
| Compute | *Domestic Compute Infrastructure* | High upfront cost, potential long-term savings. | High | High | Regional disparities if not distributed equitably. |
| | *Buying Compute from Cloud Providers* | High. Hyperscalers have the capacity to introduce rapid growth. | Low | Moderate | Exacerbates concentration of compute stack. |
| | *Pooling Compute with Trade Partners* | Moderate. Potential interoperability issues. | Moderate | Moderate | Trade partners will likely include mostly westernized democratic nations. |
| Data | *Building Data Intermediaries* | High. Will mostly be facilitated by third-parties | Moderate | Moderate | Potential for certain groups to be over or underrepresented in data. |
| Models | *Open-source Incentives* | High | Low | Low | Open-source projects lowers the barrier of entry, making AI more accessible. |
| | *Creating Research Licenses* | Moderate | Low | Moderate | Researchers able to secure licenses will likely come from larger, more well-established universities. |
| Supporting Academics | *Increasing AI Scholarships* | Moderate. Likely a decade before benefits materialize. | Moderate | High | Targeted scholarships can increase diversity. |
| | *Active Funding* | High. Make more efficient allocations of existing funding. | Low | Moderate | Challenges in determining the allocation of funding. |
| | *Diversity in Academia* | Moderate | Low | High | Directly furthers equity goals. |

</div>

### Compute Procurement

The capabilities and model size of AI systems are often restricted by the computational capacity available to researchers. In computer science the positive relationship between between model size (measured in parameters) and compute is called a scaling law and they have yielded highly accurate predictions for the performance of generative models (Hendrycks n.d.). Second to grant funding, government compute resources are the resource that AI researchers find most useful (Gelles, et al. 2024). The preference for compute resources over data and and technical staff could be attributed to the fact that compute and grants are highly fungible. Grants may be used towards a variety of projects, while compute can be directed at a wide range of problems, making them convergent instrumental goals for a variety of AI research directions.

Many researchers cite the disparity of compute resources between commercial and university AI research labs as a large part of their decision to transition to industry (Nix, Zakrzewski and Vynck 2024). AI papers are often rejected from publications for having too few experiments, which are limited by a lack of compute. As we have seen, the amount of compute in academia is several orders of magnitude smaller than at the largest tech firms (Gelles, et al. 2024). To address this, Canada could build more compute and offer it to researchers for free or at a discounted rate. Computation, unlike other inputs to AI research, is not very portable which makes compute as infrastructure an apt metaphor. It remains relatively difficult to share compute as widely as with datasets or model weights, and so this also makes it a stable target of regulation. To meet the demand for compute, the Canadian Government could hire build infrastructure domestically, source or subsidize compute from private cloud providers or collaborate with international trade partners to purchase compute at scale (Dobbs and Hirsch-Allen 2024).

#### Domestic Compute Infrastructure

Ottawa could build a stock of AI-specialized hardware to more compute clusters. There is already significant political momentum to invest greater amounts into increasing domestic compute and distributing it through federally funded research platforms such as the Digital Research Alliance of Canada. Earlier this year, the Minister of Innovation, Science and Economic Development signed letter of intent with NVIDIA to build more computing infrastructure (Deschamps, 2024). Investment into compute is a significant priority of Canada’s most recent federal budget (Government of Canada 2024). The federal government announced a $2.4 billion package of measures to secure Canada’s AI advantage, $2 billion dollars of which was earmarked to develop compute (Office of the Prime Minister 2024). The hardware that goes into supercomputers are expensive and the countries that specialize in fabricating them will try keep them (Hemmadi, Canada lacks AI compute capacity to compete: Study 2024). Many of the costs of building domestic capacity will be front-loaded, making this an expensive option to take on.

The US is meeting demand for compute through a national cyberinfrastructure warehouse. The National Artificial Intelligence Research Resource (NAIRR) is a public warehouse of aims to bring together computing power, training data and AI models in support of the research and education communities. Through NAIRR researchers are able to access expensive and processing-heavy resources that might otherwise come from their research funding. Enacted by the CREATE AI Act, NAIRR began a two-year pilot in January 2024 (U.S. National Science Foundation 2023). The computing capacity goal for NAIRR is to secure between 48 and 60 million hours on quad-GPU nodes, giving 50,000 researchers 1,000 quad-GPU hours or allowing 80 teams to solve a problem on the scale of OpenAI’s GPT-3 benchmark (National Artificial Intelligence Research Resource Task Force 2023). Large technology companies are involved with a portion of this funding. Of the pilot’s $450 million annual budget, $375 million come from resource providers. Nvidia has committed $30 million in technology contributions including access to its DGX Cloud and AI Enterprise software over the two year pilot (Wells 2024), while Microsoft has donated $20 million in Azure compute credits (Horvitz 2024). These numbers represent an upper bound of how much more Canada could feasibly invest in domestic compute.

#### Buying Compute Time from Cloud Providers

Another proposal is that the federal government could buy cloud resources in bulk and offer it to researchers at a discounted rate. Buying compute from existing cloud providers is a flexible and scalable way to increase Canada’s compute without high upfront costs. The federal government has already begun talks with hyperscale’s such as Amazon, Google and Microsoft to secure more cloud compute as well as access to ready-made machine learning applications and foundational as models (Hemmadi, Cloud giants ride wave of AI enthusiasm in Canada 2024).

#### Pooling Compute with Trade Partners

Canada has begun talks with other G7 nations to discuss how to pool computing resources together (Hemmadi, G7 nations exploring cooperating on AI compute: Champagne, 2024). It also signed a deal to cooperate with the UK on computing power (Hemmadi, Canada and U.K. are allies, not rivals, on AI: Champagne and Donelan 2024). Canada could expand these connections to form an international network supplying computational resources to academics working in labs around the world.

### Data Warehousing

AI models require vast quantities of data. Large tech companies like Meta and Google have network advantages in generating this data and unparalleled access to it for research purposes. The more people use social media platforms and search engines, the more that people want to use them and the more data that they are able to collect. Data procurement strategies can help researchers access and navigate the walled gardens created by private datasets.

#### Building Data Intermediaries

Data intermediaries such as data trusts and commons represent types of collective action for data governance. Data trusts are a fiduciary approach to data commons that has garnered a lot of attention from policymakers and industry actors. A data trust would allow individuals to give their information to a third-party trust who acts in the individuals benefit to selective grant access to the data to researchers. Data intermediaries are already widely studied in privacy policy circles and would be cost-effective to implement as communities would run them. For this option to be viable, data intermediaries should be formalized in regulation and standards setting body should be established to work out technical implementation.

Besides compute, a substantial part of the NAIRR proposal is to amalgamate public and private data and distribute it safely to researchers. Similarly, in Europe and India there have been one-off proposals to mandate data-sharing, private-sector contributions to data commons, but these proposals never gained much traction (Kak and West 2024).

### Model Transparency

The most resource-intense parts of AI research happen during pre-training. Once a model is trained, it is inexpensive to fine-tune and use. What is missing from the conversation on compute policy is that there are a lot of unexplored research areas that can be done with little compute, so long as researchers have access to the trained models. The private sector tends to prioritize data-hungry and computationally intensive deep learning methods over research involving other AI methods that may be less computationally intense or consider the societal and ethical implications of AI (Klinger, Mateos-Garcia and Stathoulopoulos 2020). Promising areas of research are limited by the models available to AI researchers. However, at the same time, flourishing research communities have been built around a just few open models.

#### Open-source Incentives

The government could encourage private companies to share non-sensitive AI artifacts, such as datasets, code and AI models while ensuring compliance with privacy regulation. This would level the playing field and allow researchers to study large models without having to stockpile the prohibitive amounts of compute it would take for them to build it themselves. Incentives such as tax benefits or research grants could be considered for firms that share the outputs of AI research (Färber and Tampakis 2023).

While the culture of sharing code and data is embraced by the scientific community, this practice has not been as openly embraced by industry (Ahmed and Wahed, The De-democratization of AI: Deep Learning and the Compute Divide in Artificial Intelligence Research 2020). The launch of open-source foundation models like Llama 3 are watershed moments for many research efforts and grassroots startups (Fan 2024). It performs nearly as well as top proprietary models, at a significantly smaller size. In the week since it was been deployed, the open-source community has made numerous improvements, varieties, and customizations that signal that there is “no moat,” so to speak.[^1]

#### Creating Research Licenses for Researchers

Another policy alternative is pursuing licenses for academics to study AI models. Over three hundred leading AI researchers and technologists signed an open letter calling on generative AI companies to allow external investigations into their systems (A Safe Harbor for Independent AI Evaluation 2024, Longpre, Kapoor and Klyman 2024). Many independent researchers are worried that they will be banned or sued for safety-testing AI models with a company’s permission (Tiku 2024). Creating licenses to allow AI researchers to study top models would allow them a degree of academic freedom without free from fear of legal reprisal or account suspensions.

### Supporting Academics

In one survey, twenty-five respondents expressed that grant funding would be more useful to AI researchers than compute resources.

#### Increasing AI Scholarships

Following concerted advocacy efforts, to pay graduate students and postdoctoral fellows a living wage, through groups such as Support Our Science and the Coalition for Canadian Research, Canada’s Budget 2024 invests $825 million to increase the amount of funding going to graduate scholarships and postdoctoral fellowships (Laframboise and Qaiser 2024). Following this, scholarships directed specifically at AI programs could incentivize students to pursue AI research careers and remain in academia.

#### Active Funding

Non-profits and academics no longer have the funding or resources to attract top talent. For example in 2019, OpenAI had to turn from a non-profit into a capped for-profit organization in recent years, citing the need to offer greater financial incentives to top researchers who were being hired by Facebook & Google (Coldewey 2019).

Some have proposed increasing government funding to academic labs for AI research. Canada’s Budget 2024 invests $1.8 billion to the core research grants funded by Cnaada’s federal granting agencies. Federal innovation funds can make it easier for AI researcher to obtain funding by reducing overhead requirements such as lengthy proposals, meetings and status reports (Etzioni 2019). To ensure that funds are going to the right place, The Ministry of Innovation, Science and Economic Development could appoint a team to proactively identify lively areas of research. This may require foresight and coordination that governments have not been able to manifest (Hao 2020).

#### Fostering Diversity

Another reason that many academics cite as key reasons for leaving academia is a frustration with continued sexism, racism, and other forms of prejudice (Gedwin 2023). Less diversity and increased technical concentration (Klinger, Mateos-Garcia and Stathoulopoulos 2020) High-level AI education there remains a gender imbalance. According to HAI (2024), 78.7% of new AI PhDs are male, compared to 21.3% who were female.

There is a great need to expand the diversity of pool of people applying to Ph.D. programs. Need more people getting PhDs and diverse role models are key to attracting young talent. Alternatively, there are labour levers that the government can use to incentivize the flow of talent to universities such as fast-tracking immigration for AI researchers entering academia.

## Policy Analysis

### Compute

#### Domestic Compute Infrastructure

Over the few years, we have seen policymakers begin to understand the importance of compute infrastructure as an input to AI research and innovation. Despite new programs funding compute, the amounts that the federal government is spending remains modest compared to industry spending norms. Projects like NAIRR were pitched as “democratizing AI,” but may not actually reduce the concentration of tech power. National research infrastructure cannot meaningfully be constructed outside of the tech ecosystem. These companies control the tooling, development environments, languages and software that define AI research. National research infrastructure can’t really be meaningfully constructed outside of the tech-ecosystem. This alternative subsidizes tech companies further, at a time when we’re not even entirely sure about what the social benefits of this paradigm of AI research will be. Building domestic compute infrastructure instead of renting it from established companies is challenging without the right talent, and its benefits will not be realized until years after the fact.

#### Buying Compute Time from Cloud Providers

Difficulty in domestic compute procurement is one of the reasons that the government is considering working with cloud compute companies to secure on-demand computer system resources. However, even with federal purchasing power, our market size may not be able to afford sufficient economies of scale (Dobbs and Hirsch-Allen 2024). While investments into domestic infrastructure both increase compute and create demand for the talent to build that infrastructure, buying from large established cloud providers means that investments into compute will leave the country, and potentially increase our reliance on US cloud providers and make it difficult to change the long-term trajectory of AI. This may present problems of data localization, especially in AI research involving sensitive information such as health data.

#### Pooling Compute with Trade Partners

Pooling compute resources with our trade partners is an idea that is gaining some traction. Joining on compute with our peers creates formal relationships with other countries, that could lead to collaborations on other inputs to AI. Though multi-national agreements take time, this could happen faster than building domestic compute. However, the patchwork of privacy and AI regulation across jurisdictions could lead to interoperability issues.

### Data Procurement

#### Building Data Intermediaries

Data intermediaries such as data trusts and data commons has the potential to increase academic access to data. This community-based model for managing data allows datasets to be developed that are ethically sourced and give individuals more choices and control over their privacy. Once formalized, data intermediaries can operate more or less autonomously from the government, making them a viable form of network governance.

### Models

#### Open-source Incentives

Meta’s flagship AI model, Llama, was originally released as an open-source package available to researchers by request (Meta AI, 2023). Within a week, the model was leaked on 4chan (Vincent, 2023). Some believe that this represents the dangers of open-source and could lead to increased LLM perpetrated scams (Vincent 2023). Others have argued that Meta’s decision to open-source their generative AI models could be a play to regain market share lost from releasing a LLM after Google and Microsoft.

However, once AI models are released publicly, they will be very difficult to regulate in the future. The U.S. has a lot of economic incentive to help top companies keep their model weights private. Their new 22-member AI safety, security and advisory board, consists mainly of CEOs from leading private tech companies (Shepardson 2024).

#### Creating Research Licenses for Researchers

Research licenses will likely face significant pushback from industry groups who wish to keep their models proprietary. Some have argued that commercial licensing is not an answer for the effective oversight of large language models (Wheeler 2024), but it remains to be seen whether academic licenses are a viable way forward.

### Supporting Academics

#### Increasing AI Scholarships

Scholarships and mentorship programs can serve to increase the supply of AI talent within Canada. Even if the proportion of new graduates entering academia versus industry remains the same, this would increase the real number of academics staying within academia. To measure the success of this intervention, longitudinal studies will need to be conducted, considering the impact of scholarship funding for AI scholars over longer periods of time.

#### Active Funding

Taking a large role in proactively assigning research funding could help the government get ahead of trends in AI. But another belief held by some researchers is that governments are generally bad a predicting where funding will be needed and that those directly engaged in researchers would be better able to allocate the funding (Gelles, et al. 2024). Funds, especially if distributed by merit, will likely end up concentrated among the most elite universities who can hire the most prestigious researchers, further stratifying the divide between large and small universities.

#### Fostering Diversity

While fostering diversity in AI research is crucial for equity and innovation, it presents challenges in impact measurement. Mentorship, hiring and recruitment processes need to be critically studied and carefully designed to avoid perpetuating existing biases. As a wide range of perspectives on AI are heard, fostering diversity offers long term-benefits to the future of AI.

## Policy Recommendations

This report makes three policy recommendations for retaining AI talent within academia:

### I. Strategic Focus

AI is a catchall term, encompassing a wide number of different architecture, domains, technologies and algorithms. The goalpost for which we understand something to be truly Artificially Intelligence moves as we develop more capable models. The Ministry of Innovation, Science and Economic Development or a body that it appoints, such the Advisory Council on Artificial Intelligence should identify the areas of AI research that have the most potential to be radically transformative and actively find ways of funding research in those areas, without reactively relying on grant applications to award funding. Geoffrey Hinton, Yoshua Bengio and Richard Sutton at the Vector Institute, Mila and AMII respectively, have demonstrated that vibrant AI research communities can be built around a few talented individuals working on specific problems, that if identified early can have long range impacts.

### II. Model Transparency

In Canada, the status quo has been to invest significantly into developing compute infrastructure. Compute procurement alone serves the ‘enabling’ policy role, stimulating beneficial innovation amongst Canadian AI developers. But it does not fulfill the ‘protective’ role of regulation, leaving blind spots in our understanding of the capabilities of leading AI systems. Canada should focus more on empowering research through internation model transparency standards. Building formal relationships with other countries on compute will help with model and dataset transparency goals. Further, we need better information about research funding to better understand whether we academic research is compromised.

Many other jurisdictions have audits as part of their AI policies, so there is a lot of political appetite to make models more transparent. This would also level the playing field between the public and private sector, and combined with our talent advantage, AI researchers would have less reason to leave academia.

### III. Growing AI Talent Supply

If the imbalance of AI talent in academia and industry were due to supply and demand, and making the assumption that government incentives cannot significantly change the demand, the federal government could work on increasing the supply, or training more AI talent. The government should implement targeted programs to increase diversity in AI research, including scholarships, mentorship, and inclusive research environments.

## Bibliography

- 2024. *A Safe Harbor for Independent AI Evaluation.* <https://sites.mit.edu/ai-safe-harbor/>.
- Ahmed, Nur, and Muntasir Wahed. 2020. "The De-democratization of AI: Deep Learning and the Compute Divide in Artificial Intelligence Research." doi:10.48550/arXiv.2010.15581.
- Ahmed, Nur, Muntasir Wahed, and Neil C. Thompson. 2023. "The growing influence of industry in AI research." *Science.* doi:10.1126/science.ade2420.
- Althnian, Alhanoof, Duaa AlSaeed, Heyam Al-Baity, Amani Samha, Alanoud Bin Dris, Najla Alzakari, Afnan Abou Elwafa, and Heba Kurdi. 2021. "Impact of Dataset Size on Classification Performance:." *Applied Sciences.* doi:<https://doi.org/10.3390/app11020796>.
- Bednar, Vass. 2021. *academic capture.* January 16. <https://www.regs2riches.com/p/-academic-capture>.
- Bender, Emily M., Timnit Gebru, Angelina McMillan-Major, and Shmargaret Shmitchell. 2021. "On the Dangers of Stochastic Parrots: Can Language Models Be Too Big? ." *Proceedings of the 2021 ACM Conference on Fairness, Accountability, and Transparency.* Association for Computing Machinery. 610–623. doi:10.1145/3442188.3445922.
- Bennett, Max. 2023. "Generative Models and the Neocortical Mystery." In *A Brief History of Intelligence: Evolution, AI, and the Five Breakthroughs That Made Our Brains*, by Max Bennett. Mariner Books.
- Bill C-27. 2022. "An Act to enact the Consumer Privacy Protection Act, the Personal Information and Data Protection Tribunal Act and the Artificial Intelligence and Data Act and to make consequential and related amendments to other Acts." *1st sess, 44th Parliament.* <https://www.parl.ca/documentviewer/en/44-1/bill/C-27/first-reading>.
- Buchanan, Ben. 2020. *The AI Triad and What It Means for National Security Strategy.* CSET (Center for Security and Emerging Technology). <https://cset.georgetown.edu/wp-content/uploads/CSET-AI-Triad-Report.pdf>.
- Castaldo, Joe. 2024. *Canada’s AI infrastructure does not compute.* The Globe and Mail. <https://www.theglobeandmail.com/business/article-canadas-ai-infrastructure-does-not-compute/>.
- Chan, Kelvin. 2024. *Europe’s world-first AI rules get final approval from lawmakers. Here’s what happens next.* March 13. <https://apnews.com/article/ai-act-european-union-chatbots-155157e2be2e42d0f1acca33983d8c82>.
- Chen, Lingjiao, Matei Zaharia, and James Zhou. 2023. "How Is ChatGPT’s Behavior Changing over Time?" <https://arxiv.org/pdf/2307.09009>.
- CMA (Competition & Markets Authority). 2023. *AI Foundation Models: Initial Report.* GOV.UK Publishing Service. <https://assets.publishing.service.gov.uk/media/65081d3aa41cc300145612c0/Full_report_.pdf>.
- Coldewey, Devin. 2019. *OpenAI shifts from nonprofit to ‘capped-profit’ to attract capital.* Tech Crunch. <https://techcrunch.com/2019/03/11/openai-shifts-from-nonprofit-to-capped-profit-to-attract-capital/>.
- Davidson, Brittany I., Darja Wischerath, Daniel Racek, Douglas A. Parry, Emily Godwin, Joanne Hinds, Dirk van der Linden, Jonathan F. Roscoe, Laura Ayravainen, and Alicia G. Cork. 2023. "Platform-controlled social media APIs threaten open science." *Nature Human Behaviour* 2054-2057. <https://www.labmanager.com/study-warns-api-restrictions-by-social-media-platforms-threaten-research-31235>.
- Deloitte Canada. 2023. *Canada leads the world in AI talent concentration.* Toronto: Deloitte. <https://www2.deloitte.com/ca/en/pages/press-releases/articles/impact-and-opportunities.html>.
- Deloitte. 2023. "Impact and opportunities: Canada's AI ecosystem - 2023." Toronto. <https://www2.deloitte.com/content/dam/Deloitte/ca/Documents/press-releases/ca-national-ai-report-2023-aoda-en.pdf>.
- Deschamps, Tara. 2024. *Canada signs letter of intent with AI giant Nvidia during CEO’s trip to Toronto.* The Globe and Mail. <https://www.theglobeandmail.com/business/technology/article-canada-has-signed-letter-of-intent-with-ai-chip-giant-nvidia-champagne/>.
- Digital Research Alliance of Canada. 2024. *2024 Resource Allocations Competition Results.* Digital Research Alliance of Canada. <https://alliancecan.ca/en/2024-resource-allocations-competition-results>.
- —. n.d. *National Host Sites.* Accessed April 23, 2024. <https://alliancecan.ca/en/services/advanced-research-computing/federation/national-host-sites>.
- Dobbs, Graham, and Jake Hirsch-Allen. 2024. *Can Canada Compute? Policy Options to Close Canada’s AI Compute Gap.* The Dais. <https://dais.ca/reports/can-canada-compute/>.
- Etzioni, Oren. 2019. *AI Academy Under Siege.* November 19. <https://www.insidehighered.com/views/2019/11/20/how-stop-brain-drain-artificial-intelligence-experts-out-academia-opinion>.
- Fan, Jim. 2024. "The upcoming Llama-3-400B+ will mark the watershed moment that the community gains open-weight access to a GPT-4-class model. It will change the calculus for many research efforts and grassroot startups. I pulled the numbers on Claude 3 Opus, GPT-4-2024-0." X, April 18. <https://twitter.com/DrJimFan/status/1781006672452038756>.
- Färber, Michael, and Lazaros Tampakis. 2023. "Analyzing the impact of companies on AI research based on publications." *Scientometrics* 129: 31-63. doi:<https://doi.org/10.1007/s11192-023-04867-3>.
- Freeland, Chrystia. 2024. "Remarks by the Deputy Prime Minister on securing Canada’s AI advantage." Toronto, April 7. <https://www.canada.ca/en/department-finance/news/2024/04/remarks-by-the-deputy-prime-minister-on-securing-canadas-ai-advantage.html>.
- Gedwin, Virginia. 2023. "How five researchers fared after their ‘great resignation’ from academia." *Nature*, November 6. <https://www-nature-com.libaccess.lib.mcmaster.ca/articles/d41586-023-03484-7.pdf>.
- Gelles, Rebecca, Veronica Kinoshita, Micah Musser, and James Dunham. 2024. "Resource Democratization: Is Compute the Binding Constraint on AI Research?" *The Thirty-Eighth AAAI Conference on Artificial Intelligence (AAAI-24).*
- Gofman, Michael, and Zhao Jin. 2022. "Artificial Intelligence, Education, and Entrepreneurship." *Journal of Finance, Forthcoming.* doi:<https://dx.doi.org/10.2139/ssrn.3449440>.
- Government of Canada. 2024. *Budget 2024.* Government of Canada.
- HAI (Stanford Institute for Human-Centered Artificial Intelligence). 2024. "2024 AI Index Report." <https://aiindex.stanford.edu/wp-content/uploads/2024/04/HAI_AI-Index-Report-2024.pdf>.
- —. 2021. *Introducing the Center for Research on Foundation Models (CRFM).* August 18. <https://hai.stanford.edu/news/introducing-center-research-foundation-models-crfm>.
- Hao, Karen. 2020. *OpenAI is giving Microsoft exclusive access to its GPT-3 language model.* September 23. <https://www.technologyreview.com/2020/09/23/1008729/openai-is-giving-microsoft-exclusive-access-to-its-gpt-3-language-model/>.
- Hemmadi, Murad. 2023. "‘To compete, you must compute’: Powering Canada’s AI surge." <https://thelogic.co/news/special-report/to-compete-you-must-compute-powering-canadas-ai-surge/>.
- Hemmadi, Murad. 2024. *Canada and U.K. are allies, not rivals, on AI: Champagne and Donelan.* The Logic. <https://thelogic.co/news/canada-and-u-k-are-allies-not-rivals-on-ai-champagne-and-donelan/>.
- Hemmadi, Murad. 2024. *Canada lacks AI compute capacity to compete: Study.* The Logic. <https://thelogic.co/news/canada-lacks-ai-compute-capacity/>.
- Hemmadi, Murad. 2024. *Cloud giants ride wave of AI enthusiasm in Canada.* The Logic. <https://thelogic.co/news/cloud-giants-ride-wave-of-ai-enthusiasm-in-canada/>.
- Hemmadi, Murad. 2024. *Federal budget to pump $2B into AI compute, set up new safety institute.* The Logic. <https://thelogic.co/news/federal-budget-ai-compute-new-safety-institute/>.
- Hemmadi, Murad. 2024. *G7 nations exploring cooperating on AI compute: Champagne.* The Logic. <https://thelogic.co/briefing/g7-nations-exploring-cooperating-on-ai-compute-champagne/>.
- Hendrycks, Dan. n.d. "Scaling Laws." In *Introduction to AI Safety, Ethics and Society*. <https://www.aisafetybook.com/>.
- Horvitz, Eric. 2024. *Broadening AI innovation: Microsoft’s pledge to the National AI Research Resource pilot.* Microsoft. <https://blogs.microsoft.com/on-the-issues/2024/01/24/national-ai-research-resource-nairr-artificial-intelligence/>.
- —. 2024. *Broadening AI innovation: Microsoft’s pledge to the National AI Research Resource pilot.* January 24. <https://blogs.microsoft.com/on-the-issues/2024/01/24/national-ai-research-resource-nairr-artificial-intelligence/>.
- Jurowetzki, Roman, Daniel Hain, Juan Mateos-Garcia, and Konstantinos Stathoulopoulos. 2021. "The Privatization of AI Research(-ers): Causes and Potential Consequences -- From university-industry interaction to public research brain-drain?"
- Kak, Amba, and Sarah Myer West. 2024. *AI Nationalism(s): Global Industrial Policy Approaches to AI.* AI Now.
- Karpathy, Andrej. 2023. "[1hr Talk] Intro to Large Language Models." November 22. <https://www.youtube.com/watch?v=zjkBMFhNj_g>.
- Klinger, Joel, Juan Mateos-Garcia, and Konstantinos Stathoulopoulos. 2020. "A narrowing of AI research?" doi:10.48550/arXiv.2009.10385.
- Krueger, David Scott. 2022. *An Update on Academia vs. Industry (one year into my faculty job).* September 3. <https://www.alignmentforum.org/posts/HXxHcRCxR4oHrAsEr/an-update-on-academia-vs-industry-one-year-into-my-faculty>.
- Kunze, Lars. 2019. "Can We Stop the Academic AI Brain Drain?" *Künstliche Intelligenz*, March 13. <https://link.springer.com/article/10.1007/s13218-019-00577-2>.
- Laframboise, Sarah, and Farah Qaiser. 2024. *Budget 2024 offers promising pledges for science, but falls short in a few ways.* The Hill Times. <https://www.hilltimes.com/story/2024/04/25/budget-2024-offers-promising-pledges-for-science-but-falls-short-in-a-few-ways/419752/>.
- Liang, Lizhen, Han Zhuang, James Zou, and Daniel E. Acuna. 2024. "The complementary contributions of academia and industry to AI research." *arXiv preprint arXiv:2401.10268.* <https://arxiv.org/abs/2401.10268>.
- Littman, Michael L., Ifeoma Ajunwa, Guy Berger, Craig Boutilier, Morgan Currie, Finale Doshi-Velez, Gillian Hadfield, et al. 2021. *Gathering Strength, Gathering Storms: The One Hundred Year Study on Artificial Intelligence (AI100) 2021 Study Panel Report.* Stanford University. <https://ai100.stanford.edu/gathering-strength-gathering-storms-one-hundred-year-study-artificial-intelligence-ai100-2021-1>.
- Longpre, Shayne, Sayash Kapoor, and Kevin Klyman. 2024. "A Safe Harbor for AI Evaluation and Red Teaming." <https://bpb-us-e1.wpmucdn.com/sites.mit.edu/dist/6/336/files/2024/03/Safe-Harbor-0e192065dccf6d83.pdf>.
- Martineau, Kim. 2023. *What is generative AI?* April 20. <https://research.ibm.com/blog/what-is-generative-AI>.
- Meta AI. 2023. "Introducing LLaMA: A foundational, 65-billion-parameter large language model." <https://ai.meta.com/blog/large-language-model-llama-meta-ai/>.
- —. 2024. *Introducing Meta Llama 3: The most capable openly available LLM to date.* April 18. <https://ai.meta.com/blog/meta-llama-3/>.
- Metz, Cade. 2023. *‘The Godfather of A.I.’ Leaves Google and Warns of Danger Ahead.* Toronto: The New York TImes. <https://www.nytimes.com/2023/05/01/technology/ai-google-chatbot-engineer-quits-hinton.html>.
- Murgia, Madhumita. 2019. *AI academics under pressure to do commercial research.* London: Financial Times. <https://www.ft.com/content/94e86cd0-44b6-11e9-a965-23d669740bfb>.
- Murphy, Mike. 2022. *What are foundation models?* May 9. <https://research.ibm.com/blog/what-are-foundation-models>.
- National Artificial Intelligence Research Resource Task Force. 2023. *Strengthening and Democratizing the U.S. Artificial Intelligence Innovation Ecosystem:.* ai.gov. <https://www.ai.gov/wp-content/uploads/2023/01/NAIRR-TF-Final-Report-2023.pdf>.
- National Artificial Intelligence Research Resource Task Force. 2023. *Strengthening and Democratizing the U.S. Artificial Intelligence Innovation Ecosystem:.* ai.gov. <https://www.ai.gov/wp-content/uploads/2023/01/NAIRR-TF-Final-Report-2023.pdf>.
- National Security Commission on Artificial Intelligence. 2021. *The Final Report.* National Security Commission on Artificial Intelligence. <https://reports.nscai.gov/final-report/>.
- Nix, Naomi, Cat Zakrzewski, and Gerrit De Vynck. 2024. *Silicon Valley is pricing academics out of AI research.* The Washington POst. <https://www.washingtonpost.com/technology/2024/03/10/big-tech-companies-ai-research/>.
- OECD.AI. n.d. "visualisations powered by JSI using data from LinkedIn." *Policy Observatory.* Accessed 4 24, 2024. <https://oecd.ai/en/data?selectedArea=ai-jobs-and-skills&selectedVisualization=between-country-ai-skills-migration>.
- Office of the Prime Minister. 2024. "Securing Canada’s AI advantage." Montréal, Quebec, 7 April. <https://www.pm.gc.ca/en/news/news-releases/2024/04/07/securing-canadas-ai>.
- Patriquin, Martin. 2023. *Profs’ group demands answers from U of T about gift from Amazon.* The Logic. <https://thelogic.co/news/profs-group-demands-answers-from-u-of-t-about-gift-from-amazon/>.
- Regulatory Capture Lab. 2022. *Academic Capture.* <https://regulatorycapturelab.ca/Academic-Capture>.
- Shepardson, David. 2024. *US Homeland Security names AI safety, security advisory board.* Reuteurs. <https://www.reuters.com/technology/us-homeland-security-names-ai-safety-security-advisory-board-2024-04-26/>.
- Silcoff, Sean, and Josh O'Kane. 2023. *Canada has leading AI experts. But does Ottawa have the right plan to support an AI industry?* The Globe and Mail. <https://www.theglobeandmail.com/business/article-canada-support-ai-industry/>.
- Stokes, Donald E. 1997. *Pasteur's Quadrant: Basic Science and Technological Innovation.* Washington, DC: Brookings Institution Press.
- The White House. 2023. "Executive Order on the Safe, Secure, and Trustworthy Development and Use of Artificial Intelligence." October 30. <https://www.whitehouse.gov/briefing-room/presidential-actions/2023/10/30/executive-order-on-the-safe-secure-and-trustworthy-development-and-use-of-artificial-intelligence/>.
- Tiku, Nitasha. 2024. *Top AI researchers say OpenAI, Meta and more hinder independent evaluations.* Washington POst. <https://www.washingtonpost.com/technology/2024/03/05/ai-research-letter-openai-meta-midjourney/>.
- U.S. National Science Foundation. 2023. "National Artificial Intelligence Research Resource Pilot." <https://new.nsf.gov/focus-areas/artificial-intelligence/nairr>.
- Vector Institute. 2023. *Annual Report 2022-2023.* Vector Institute. <https://vectorinstitute.ai/wp-content/uploads/2023/08/Vector-Annual-Report-2022-23_accessible-1.pdf>.
- Vincent, James. 2023. *Meta’s powerful AI language model has leaked online — what happens now?* Verge. <https://www.theverge.com/2023/3/8/23629362/meta-ai-language-model-llama-leak-online-misuse>.
- Weiss, Linda. 2014. *America Inc.? Innovation and Enterprise in the National Security State.* Cornell University Press.
- Wells, Jack. 2024. *US National Science Foundation Launches National AI Research Resource Pilot.* January 24. <https://blogs.nvidia.com/blog/national-ai-research-resource-pilot/>.
- Wheeler, Tom. 2024. "Licensing AI is not the answer—but it contains the answers." *Brookings.* <https://www.brookings.edu/articles/licensing-ai-is-not-the-answer-but-it-contains-the-answers/>.
- Whittaker, Meredith. 2021. "The Steep Cost of Capture." *Interactions* 50-55. doi:<https://doi.org/10.1145/3488666>.
- Wiggers, Kyle. 2024. *There’s an AI ‘brain drain’ in academia.* Tech Crunch.
{: .refs}

[^1]: In 2023, an internal Google memo was leaked, stating that there was ‘no moat’ in the industry and that open-source AI models could outpace the company. <https://www.theverge.com/2023/7/10/23790132/google-memo-moat-ai-leak-demis-hassabis>
