# OUTBREAK — User Guide

**For participants: the people playing the simulation.**

This guide explains how to play OUTBREAK, what every control does, and how to read the results. Every technical word is explained in plain English the first time it appears, and again in the [Glossary](#12-glossary) at the end.

If you are running a session for others, see the [Facilitator Guide](FACILITATOR_GUIDE.md). For the maths behind the simulation, see the [Technical Guide](TECHNICAL_GUIDE.md).

---

## Contents

1. [What you are doing](#1-what-you-are-doing)
2. [How you are judged](#2-how-you-are-judged)
3. [How a week works](#3-how-a-week-works)
4. [Before you start: the setup screen](#4-before-you-start-the-setup-screen)
5. [The main screen](#5-the-main-screen)
6. [Your resources (left side)](#6-your-resources-left-side)
7. [Your policies (right side)](#7-your-policies-right-side)
8. [Reading the numbers and charts](#8-reading-the-numbers-and-charts)
9. [Forecasts](#9-forecasts)
10. [Events](#10-events)
11. [After the game](#11-after-the-game)
12. [Glossary](#12-glossary)

---

## 1. What you are doing

A new disease has broken out in Virulamium, a city of 500,000 people. You are the Emergency Public Health Director, the official in charge of the city's response.

The game lasts **12 weeks**. Each week you decide:
- how to spend a fixed amount of money on **resources**, such as hospital beds, staff, testing and vaccines;
- which **policies**, or rules, to put in place, such as a [lockdown](#g-lockdown) or a mask mandate.

Then you run the week and see what happened.

The population is made up of two groups:
- the **general** population (82% of people);
- the **[clinically vulnerable](#g-clinically-vulnerable)** (18%). These are people, such as the elderly or those with serious health conditions, who are far more likely to need hospital care or to die if they catch the disease.

**Your decisions are final.** Once a week has run, you cannot undo it.

---

## 2. How you are judged

You are trying to balance three things that pull against each other:

| Goal | What it means |
|---|---|
| **Fewer deaths** | Keep as many people alive as possible, especially in the vulnerable group |
| **A healthy economy** | Keep businesses open and people working. Shown as the **[Economy Index](#g-economy-index)**, an [index](#g-index) (a score on a fixed scale) from 0 to 100 |
| **[Public satisfaction](#g-satisfaction)** | Keep the public on your side. Shown as **[Public Satisfaction](#g-satisfaction)**, a score from 0 to 100 |

Rules that slow the disease, such as a [lockdown](#g-lockdown), usually hurt the economy and annoy the public. Doing nothing protects the economy at first, but deaths then rise and damage both scores anyway. There is rarely one choice that is best for everything.

**One rule to remember:** if the [Economy Index](#g-economy-index) ever reaches **0**, you automatically get an F, however well you did on deaths.

At the end you get two sets of results:
- a **letter grade** on the Debrief screen;
- a **Class Scorecard**, where each interest group in the city (business, the public and the vulnerable; possibly also hospitals and the city treasury; and in the largest setting, trade unions and young people) scores you separately. See [§11](#11-after-the-game).

---

## 3. How a week works

1. **An event may happen.** Sometimes a card appears before you see the controls: a crisis or a piece of good news. You must choose how to respond.
2. **Make your plan.** Move the sliders and select your policies. Watch your remaining [budget](#g-budget).
3. **Press RUN WEEK →.** The simulation plays out seven days.
4. **Read the weekly report**, then press **CONTINUE →**.

**Your settings stay in place from one week to the next.** If you start a [lockdown](#g-lockdown) in week 2, it continues, and keeps costing money, until you turn it off.

**Money does not carry over.** Each week you get a fresh [budget](#g-budget). Anything you don't spend is lost.

---

## 4. Before you start: the setup screen

Your facilitator may already have chosen these settings for you.

![The setup screen](images/setup.jpg)

*The setup screen.*

**[Scenario](#g-scenario): which disease you face.**

| [Scenario](#g-scenario) | In plain terms |
|---|---|
| Novel Respiratory | A standard outbreak with moderate spread and moderate deaths |
| Fast & Deadly | Spreads fast and kills more people. Vaccines arrive a week later (week 5) |
| Slow Burn / [Endemic](#g-endemic) | Milder, but [immunity](#g-immune) wears off quickly, so people can catch it again. "[Endemic](#g-endemic)" means the disease keeps coming back rather than disappearing |
| [Variant](#g-variant) Storm | New, more contagious versions of the disease keep arriving |

The setup screen shows **[R₀](#g-r0)** for each [scenario](#g-scenario). [R₀](#g-r0) (pronounced "[R-nought](#g-r0)") is the average number of people one infected person passes the disease to when nobody is [immune](#g-immune) and nothing is being done to stop it. An [R₀](#g-r0) of 3.4 means each case leads to about 3.4 more.

**Difficulty.** Standard ($10M a week), Hard ($8M a week, a more contagious disease, stronger crises) or Nightmare ($6.5M a week, harder still).

**[Seed](#g-seed).** A word that decides which crises happen in which weeks. Everyone using the same [seed](#g-seed), [scenario](#g-scenario) and difficulty gets the same planned events, which makes it fair to compare results.

**Display and [Lobbies](#g-lobby).** These are for the facilitator: they control the projector layout and how many interest groups score you.

Press **ASSUME COMMAND** to begin.

---

## 5. The main screen

![The main screen](images/command-solo.jpg)

*The main screen part-way through a game. In Classroom mode it looks similar, with larger text and fewer descriptions.*

| Area | What it shows |
|---|---|
| **Top bar** | The [scenario](#g-scenario), the week (out of 12) and **[Budget](#g-budget) Remaining**: green is fine, amber means under 20% left, red means you are overspending |
| **News ticker** | Scrolling headlines about the current situation |
| **Left side** | Your **resources**: sliders, plus a breakdown of your weekly [budget](#g-budget) |
| **Middle** | Population figures, hospital use, the economy and [satisfaction](#g-satisfaction) scores, the [forecast](#g-forecast), and four charts |
| **Right side** | Your **policies**, **expert [consultants](#g-consultant)** you can pay for advice, and advisors who give free advice (in Solo mode) |
| **Bottom** | The **RUN WEEK →** button. It is greyed out while you are over [budget](#g-budget) |

If your facilitator is projecting the game in **Classroom mode**, the screen uses larger text and hides the descriptions. They may also switch to **Debate view**, which hides the controls and shows a summary of the plan on the table while the room argues:

![Debate view](images/debate.jpg)

*Debate view in Classroom mode.*

---

## 6. Your resources (left side)

Each resource is a slider from **0 (none) to 5 (maximum)**. The price shown is what it costs **this week**. For most resources you pay again every week the slider is above 0; Permanent Capacity is the exception.

![The resource sliders](images/panel-resources.png)

*The resource sliders.*

### Permanent Capacity: $1.5M per level
Builds **extra hospital beds, which you keep for the rest of the game**. Each level adds more beds.
> This is a **[one-off order](#g-one-off-order)**. You pay once, the beds stay, and the slider goes back to 0 after the week runs. The label next to the name shows how many beds you have built so far. To build more, order again in a later week.

### Surge Capacity: $0.6M per level
**Extra beds for this week only.** Each level adds more beds. This is [surge capacity](#g-surge-capacity): a temporary addition that ends when the week does. "Surge" means a short-term boost to deal with a [peak](#g-peak), the busiest point of the outbreak.

### Medical Staff: $1.0M per level
More doctors and nurses. This lowers the **[fatality rate](#g-fatality-rate)**, the share of infected people who die, in both groups. Each level lowers it further.

### Testing & Tracing: $0.6M per level
Finding infected people quickly and tracing their contacts (the people they have been near) so they can isolate. This second part is [contact tracing](#g-contact-tracing). This slows the spread of the disease ([transmission](#g-transmission)), and each level slows it further. This works whether or not the public is following the rules.

### Vaccination: $1.0M per level
Available from **week 4** (week 5 in Fast & Deadly). Each level vaccinates more people each week. [Vaccinated](#g-vaccinated) people become **[immune](#g-immune)**, meaning protected against catching it.
> [Immunity](#g-immune) **wears off over time** ("[waning immunity](#g-waning-immunity)"). In this game, vaccine [immunity](#g-immune) wears off more slowly than [immunity](#g-immune) from having had the disease. In Slow Burn both wear off quickly.

Below the slider, choose the [vaccination priority](#g-vaccination-priority), which group is [vaccinated](#g-vaccinated) first:
- **Elderly first:** the vulnerable group first.
- **Workers first:** the general group first.
- **Balanced:** both groups at once.

### Epidemic Modelling: $0.5M per level
Pays for experts to **[forecast](#g-forecast)**, or predict, what will happen next. **Paying this week gives you [forecasts](#g-forecast) from next week onwards.** A higher level lets you see further ahead and makes the prediction **more accurate**, with a narrower range shown around it. At higher levels, your experts also give early warning of a more contagious [variant](#g-variant), which makes it less damaging when it arrives. See [§9](#9-forecasts).

### Port-of-Entry Screening: $0.5M per level
Checking people arriving at the city's [ports of entry](#g-port-of-entry): airports, stations and ports. It slightly slows the spread every week. Its effect also **builds up over time**: when a new, more contagious version of the disease (a **[variant](#g-variant)**) arrives, the screening already paid for in earlier weeks makes it weaker. It costs the economy a little.

### Public Communications: $0.5M per level
Public messaging: adverts, briefings and announcements. This raises **[compliance](#g-compliance)**, the share of people who actually follow your rules. Each level raises it further. It also improves [public satisfaction](#g-satisfaction) slightly while any restrictions are in place.

### Weekly Budget box
Shows your income for the week, your spending on resources, policies, any event response and any [consultants](#g-consultant)' fees, and what remains. If the remaining figure is red, you cannot run the week until you cut something.

**[Emergency borrowing](#g-emergency-borrowing).** Under the totals are four buttons: None, $1M, $2M and $3M. Borrowing adds that money to this week's [budget](#g-budget). Next week you must pay back **1.2 times** what you borrowed (20% [interest](#g-interest)) before you can spend anything else: borrow $2M now and $2.4M comes off next week's [budget](#g-budget). The box shows a **Borrowed** line this week and a **[Repayment](#g-repayment)** line next week. The choice goes back to None after each week. You can borrow again while you are paying back, but you pay the extra 20% each time. You cannot borrow in week 12, because there is no week 13 to pay it back. The [interest](#g-interest) counts as money spent, and in group play the Treasury [lobby](#g-lobby) loses points for it.

![The weekly budget box with a loan and a repayment](images/budget-borrow.png)

*Borrowing $1M while repaying last week's $2M loan.*

![The weekly budget box](images/budget.png)

*Within [budget](#g-budget).*

![The weekly budget box, over budget](images/budget-over.png)

*Over [budget](#g-budget): you must cut something before you can run the week.*

---

## 7. Your policies (right side)

Click a button to choose a level, or flip a switch to turn a policy on or off. Every policy is paid for **every week** it is active.

![The policy panel](images/panel-policies.png)

*The policy panel, with the first two advisors open (Solo mode). The communications chief is the third advisor, further down.*

Several policies show a figure next to "[R₀](#g-r0) ×". This is the share of normal spread that remains while the policy is in place, **if everyone complies**. With lower [compliance](#g-compliance), the effect is smaller.

### Lockdown Stringency
How strictly people are kept at home and non-essential places are closed.

| Level | Cost a week |
|---|---|
| None | $0 |
| Mild | $1M |
| Moderate | $2M |
| Strict | $4M |

A [lockdown](#g-lockdown) reduces contact between people, which slows the spread of the disease. It also reduces economic activity and lowers [public satisfaction](#g-satisfaction) every week it is in place. Each step up in stringency strengthens all three effects. How much it slows the spread depends on [compliance](#g-compliance).

### Shield Vulnerable
Protecting vulnerable people specifically, for example by asking them to stay at home and receive support, instead of closing the whole city.

| Level | Cost a week |
|---|---|
| None | $0 |
| Voluntary | $0.8M |
| Mandatory | $1.5M |

[Shielding](#g-shielding) reduces infections in the vulnerable group; Mandatory does so more than Voluntary. How much depends on [compliance](#g-compliance). It has a small cost to the economy and [satisfaction](#g-satisfaction). It does not slow the spread among everyone else.

### Public Financial Support
Payments to people and businesses affected by your restrictions.

| Level | Cost a week |
|---|---|
| None | $0 |
| Partial | $3M |
| Full | $6M |

Support absorbs part of the economic damage caused by your restrictions; Full absorbs more than Partial. It also raises [satisfaction](#g-satisfaction) and [compliance](#g-compliance). It only reduces damage caused by your restrictions, not damage caused by deaths.

### On/off switches

| Policy | Cost a week | Effect |
|---|---|---|
| Mask Mandate | $0.5M | Requires masks in shared spaces, which slows the spread. The effect depends on [compliance](#g-compliance). Does not affect the economy or [satisfaction](#g-satisfaction) |
| Schools Closed | $1.0M | Closes schools, which slows the spread. The effect depends on [compliance](#g-compliance). Reduces the economy and [satisfaction](#g-satisfaction) |
| Travel Restrictions | $0.5M | Limits travel into and out of the city, which slows the spread. The effect does not depend on [compliance](#g-compliance). Reduces the economy and [satisfaction](#g-satisfaction) |

**Effects stack.** For example, a moderate [lockdown](#g-lockdown) plus masks plus testing does more than any one of them alone.

---

## 8. Reading the numbers and charts

### How the disease spreads: the SEIR model
The simulation uses an **[SEIR model](#g-seir-model)**, a standard way for [epidemiologists](#g-epidemiologist) to describe an outbreak. It sorts everyone into [compartments](#g-compartment), or groups, according to where they are in the course of the disease, and tracks how many people move between them each day:

- **S, [Susceptible](#g-susceptible):** has not caught the [pathogen](#g-pathogen) (the germ that causes the disease) and could catch it.
- **E, [Exposed](#g-exposed):** has caught it but cannot yet pass it on.
- **I, [Infectious](#g-infectious):** can pass it on to [susceptible](#g-susceptible) people.
- **R, [Recovered](#g-recovered):** has had the disease and is no longer [infectious](#g-infectious). In textbook models R often also includes the dead ("Removed"); this game counts deaths separately.

People move S → E → I → R. Policies that reduce contact slow the move from S to E. This game adds two features: a separate **[Vaccinated](#g-vaccinated)** [compartment](#g-compartment) for people made [immune](#g-immune) by vaccine, and [waning immunity](#g-waning-immunity), which moves people from [Recovered](#g-recovered) and [Vaccinated](#g-vaccinated) back to [Susceptible](#g-susceptible) over time. It also runs the model separately for the general and vulnerable groups.

### Latent period
The **[latent period](#g-latent-period)** is the time between catching the disease and becoming able to pass it on: the time a person spends in the [Exposed](#g-exposed) [compartment](#g-compartment). It is not the same as the **[incubation period](#g-incubation-period)**, the time between catching the disease and showing symptoms. In many real diseases the [latent period](#g-latent-period) is shorter than the [incubation period](#g-incubation-period), so people can spread the disease before they feel ill. This game does not model symptoms; it tracks only when people become [infectious](#g-infectious). The time a person then stays able to pass it on is the **[infectious period](#g-infectious-period)**.

### Herd immunity
**[Herd immunity](#g-herd-immunity)** is when enough people are [immune](#g-immune), through infection or vaccination, that an infected person meets too few [susceptible](#g-susceptible) people to pass the disease to more than one other on average. [Rₑ](#g-re) then falls below 1 and the outbreak shrinks, even without restrictions. The more contagious the disease (the higher its [R₀](#g-r0)), the larger the share of people who must be [immune](#g-immune). Because [immunity](#g-immune) wears off, [herd immunity](#g-herd-immunity) is not permanent: as [immune](#g-immune) people become [susceptible](#g-susceptible) again, [Rₑ](#g-re) can rise above 1 once more.

### The seven numbers along the top
Everyone in the city is in one of these groups:

![The seven population numbers](images/stats-row.png)

*The seven population numbers.*

| Number | Plain meaning |
|---|---|
| **[Susceptible](#g-susceptible)** | Could catch the disease, including people whose [immunity](#g-immune) has worn off |
| **[Exposed](#g-exposed)** | Has caught it but cannot pass it on yet. This [latent period](#g-latent-period) lasts about 6 days on average |
| **[Infectious](#g-infectious)** | Can pass it on right now. This [infectious period](#g-infectious-period) lasts about 8 days on average |
| **[Recovered](#g-recovered)** | Currently [immune](#g-immune) after having the disease |
| **[Vaccinated](#g-vaccinated)** | Currently protected by a vaccine. Vaccine protection wears off more slowly than protection from having had the disease |
| **Deaths ([cum.](#g-cumulative))** | Total deaths so far ("[cum.](#g-cumulative)" means [cumulative](#g-cumulative), a running total) |
| **[Hosp. Load](#g-hospital-load)** | How full the hospitals were last week, as a percentage of beds. Above 100% means more patients than beds |

### Hospital bar

![Hospital bar, score bars and forecast](images/status-forecast.png)

*The hospital bar, the Economy and [Satisfaction](#g-satisfaction) bars, and the [forecast](#g-forecast) strip.*

Beds in use out of beds available. **When hospitals [overflow](#g-overflow)** (more patients than beds), far more people die, and [public satisfaction](#g-satisfaction) drops.

### Economy and Satisfaction bars
Both scores run from 0 to 100. Green or purple is good (70+), amber is weak (40–69), and red is bad (below 40).

- **The economy falls** with [lockdowns](#g-lockdown), school closures, travel restrictions, [shielding](#g-shielding), border screening and deaths. It **recovers** slowly each week when there is no [lockdown](#g-lockdown), no school closure, no travel restriction and no mandatory [shielding](#g-shielding).
- **[Satisfaction](#g-satisfaction) falls** with restrictions, deaths, full hospitals and large numbers of new cases. It **rises** with financial support, and with good communications while restrictions are in place.

### The charts

- **[Epidemic curve](#g-epidemic-curve)** (the big chart): how many people are [infectious](#g-infectious) each week (red), new cases (purple) and deaths per week (grey, measured on the right-hand scale). A dashed blue line shows the [forecast](#g-forecast) if you have one. A dashed "HOSP CAP" line shows roughly how many [infectious](#g-infectious) people it would take to fill the hospitals, based on who is currently infected; the hospital bar gives the exact figure. Small icons mark the weeks when events happened. **Hover** over a week for details.
- **Effective [Rₑ](#g-re) over time**: [Rₑ](#g-re) ("[R-effective](#g-re)") is the average number of people each infected person actually passed the disease to that week. It takes into account both your policies and the people who are already [immune](#g-immune). 1 is the [threshold](#g-threshold). Below 1 (green), each case leads to less than one new case, so the outbreak is shrinking. Above 1 (red), each case leads to more than one, so it is growing.
- **Economy & [Satisfaction](#g-satisfaction)**: both scores over time, with guide lines at 70 (good) and 40 (weak).
- **Population [compartments](#g-compartment)**: the whole city as a stacked chart, showing what share of people are [susceptible](#g-susceptible), [vaccinated](#g-vaccinated), [recovered](#g-recovered), [exposed](#g-exposed), [infectious](#g-infectious) or dead. "[Compartment](#g-compartment)" just means one of these groups.

![The four charts](images/charts.png)

*The [epidemic curve](#g-epidemic-curve) (with a [forecast](#g-forecast)), and the [Rₑ](#g-re), economy & [satisfaction](#g-satisfaction), and population charts.*

### Advisors (Solo mode)
Three advisors give advice based on the current situation: an **[epidemiologist](#g-epidemiologist)** (a disease expert), a **treasurer** (in charge of the city's finances) and a **communications chief**. Each sees only their own side of the problem, so they may disagree.

### Expert consultants (paid advice)
Under the policies, **Commission a report…** opens a table of five questions and three consulting firms. Click a cell to buy that firm's answer to that question. The fee comes out of **this week's** [budget](#g-budget) straight away and is not refunded.

![The consultants' dialog](images/consultants.png)

*The [consultants](#g-consultant)' dialog in week 5. Bought reports show the verdict and the firm's [stated confidence](#g-confidence); each firm's record so far is under its name.*

| Question | When it is checked |
|---|---|
| Will the plan as it stands bring [Rₑ](#g-re) below 1 this week? | When you run the week |
| Will hospitals [overflow](#g-overflow) this week under the plan as it stands? | When you run the week |
| Will a new [variant](#g-variant) emerge in the next three weeks? | When one arrives, or when the three weeks are up |
| Will a burnout, misinformation or lockdown-fatigue crisis hit in the next three weeks? | The same |
| Will outside help (an aid grant or extra vaccine supply) arrive in the next three weeks? | The same |

| Firm | Fee per report | Description |
|---|---|---|
| Varrow & Teal | $0.8M | Senior [epidemiologists](#g-epidemiologist). Slow, careful, expensive |
| Kestrand Analytics | $0.4M | Data-science boutique. Good models, thin field knowledge |
| Quickline Strategy | $0.15M | Generalist management [consultants](#g-consultant). Fast, confident answers |

Each report gives a **YES or NO** and how confident the firm says it is. The two questions about your plan also give the firm's estimate, for example "[Rₑ](#g-re) 0.94".

- **Advice can be wrong.** The firms differ in how often they are right, and a firm's confidence is its own claim: a firm can sound very sure and still be wrong often. The game does not tell you which firm is best. You find out from their **record**, which builds up as their calls are checked.
- The plan questions are answered for **the plan as it stands when you buy the report**, so set your levers first. If you change the plan afterwards, the panel says "plan changed since review", and the check is made against the plan the firm reviewed.
- You can buy each firm's answer to each question once per week. You may ask more than one firm the same question.
- The panel under **Commission a report…** lists this week's answers, earlier answers still waiting to be checked, and each firm's record (for example "2/3": two of three calls right). In Classroom mode it shows the number of reports and the record only; the answers are in the dialog and, in Debate view, in the Current Proposal bar.
- The [consultants](#g-consultant) change nothing in the [epidemic](#g-epidemic) itself.
- **Wrong advice costs the Treasury.** If the Treasury is one of the [lobbies](#g-lobby) scoring you, every call that turns out wrong takes points off its score. The dialog reminds you, and the weekly report says when it happens.

![The consultants' panel](images/consult-panel.png)

*The [consultants](#g-consultant)' panel during week 5.*

---

## 9. Forecasts

If you paid for **[Epidemic Modelling](#g-epidemic-modelling) last week**, the strip above the [epidemic curve](#g-epidemic-curve) shows your modellers' **estimate** of what will happen **next week if you commit to your current plan**: new cases, deaths, economy, [satisfaction](#g-satisfaction), hospital use and [Rₑ](#g-re). It also shows how things will stand a few weeks ahead.

- The [forecast](#g-forecast) **updates as you move the sliders**, so you can try out different plans before you commit.
- **The [forecast](#g-forecast) is an estimate, and can be wrong.** Your modellers can misjudge how fast the disease spreads, how many people follow the rules, and how deadly it is. The less you pay for modelling, the bigger their mistakes; the strip shows how big. It already includes any event you are dealing with this week.
- Weeks after that also assume you keep the same plan and that **no new events happen**, so they can turn out further from the estimate.
- The shaded band around the [forecast](#g-forecast) line is the **[forecast range](#g-forecast-range)**: the outcomes your modellers think likely. The real result lands inside it about 8 times in 10. More modelling gives a narrower range, a more accurate estimate and a longer [horizon](#g-horizon), or view ahead.
- If you set modelling to 0, the [forecast](#g-forecast) stops next week.

---

## 10. Events

![An event card](images/event.png)

*An event card. The teal text shows how earlier choices have softened the blow.*

Events appear as a card at the start of a week. At most one happens per week. You **must** choose a response. Any cost comes out of this week's [budget](#g-budget), and **the effects last for this week only**, except for a [variant](#g-variant), which lasts for the rest of the game.

**Some events are planned in advance** (fixed by the [seed](#g-seed)). **Others can be set off by the state of the outbreak and by your own choices.**

### The events

| Event | What it does |
|---|---|
| **More Transmissible [Variant](#g-variant)** | A new version of the disease that spreads more easily **for the rest of the game** |
| **Healthcare Worker Burnout** | Exhausted staff mean more deaths this week |
| **Misinformation Surge** | False information spreads, so fewer people follow the rules this week |
| **[Lockdown](#g-lockdown) Fatigue** | People are tired of restrictions, so [lockdown](#g-lockdown) works less well this week |
| **International Aid Grant** (good news) | Extra money this week |
| **Vaccine Supply Windfall** (good news) | Extra vaccine doses this week |
| **Anti-Restriction Protests** | [Satisfaction](#g-satisfaction) and [compliance](#g-compliance) fall |
| **[Super-Spreader](#g-super-spreader) Cluster** | A sudden jump in infections from one event or place |
| **Hospital Staff Walkout** | Fewer working hospital beds this week |

Each card lists your options and what each one costs. The card tells you, in teal text, when an earlier investment has softened the blow.

**Vaccine doses arriving early.** If extra doses arrive before vaccination has started, they are kept in storage and given out in the first week of vaccination. The card and the weekly report tell you when this happens.

---

## 11. After the game

### Weekly report (after every week)
Shows new cases, deaths, hospital use, [Rₑ](#g-re), the economy and [satisfaction](#g-satisfaction), with the change from last week, a short **intelligence report** (a summary of what happened and any warnings), and a **reflection question** to think or talk about. If any [consultant](#g-consultant)'s call was checked that week, the intelligence report says what they said, what happened, and whether they were right.

![A weekly report](images/report.png)

*A weekly report.*

### Debrief (after week 12)

![The debrief screen](images/debrief.jpg)

*The debrief screen.*

- A **letter grade** from A+ to F, based on a **[composite score](#g-composite-score)**, a single number made by combining several: deaths, the final economy and final [satisfaction](#g-satisfaction).
- A chart comparing your outbreak with three [reference strategies](#g-reference-strategy), example plans each played without any events: **do nothing**, **strict [lockdown](#g-lockdown) only**, and a **balanced** approach. The balanced example is labelled "no [budget](#g-budget) limit": it costs more than any weekly [budget](#g-budget), so you could not actually afford it.
- A summary of your results and some discussion questions.
- If you bought any expert reports, an **Expert Advice** box: how many you bought, what they cost, and each firm's record against the confidence it claimed.

### Class Scorecard

![The Class Scorecard](images/scorecard.jpg)

*The Class Scorecard.*

Each **[lobby](#g-lobby)**, an interest group that pushes the government to serve its interests, scores you from 0 to 100:

| [Lobby](#g-lobby) | Cares about |
|---|---|
| Business | The economy, both at the end and on average over the 12 weeks |
| General Public | [Satisfaction](#g-satisfaction), both at the end and on average |
| Vulnerable | How few vulnerable people died |
| Healthcare | How full the hospitals got at their worst |
| Treasury | Good results for the money spent |
| Trade Unions | How few working-age people died, how much of the pay that workers lost to restrictions you replaced with financial support, and how you treated striking hospital staff |
| Young People | How lightly restrictions fell on young people, and how few people died overall |

Your facilitator chooses whether 3, 5 or 7 groups score you. With 3, only Business, General Public and Vulnerable take part. With 5, Healthcare and Treasury join. With 7, Trade Unions and Young People join as well.

The Vulnerable and Healthcare scores, and the deaths parts of the Trade Unions and Young People scores, use a **[log scale](#g-log-scale)**, a scale where each step means "ten times more" rather than "ten more". Cutting deaths from 1,000 to 100 improves the score as much as cutting them from 10,000 to 1,000.

**The government score** combines all the [lobby](#g-lobby) scores using a **[geometric mean](#g-geometric-mean)**, a kind of average in which one very low score drags the whole result down, and a zero makes it zero.

**[Capture spread](#g-capture-spread)** is the gap between your best- and worst-served [lobbies](#g-lobby). A large gap means your government was "**[captured](#g-capture)**", or effectively run for the benefit of one group.

The **decision log** lists what you did each week and suggests whose interests that week served.

You can **copy**, **download** (as a spreadsheet file or a data file) or **print** the scorecard.

---

## 12. Glossary

| Term | Plain-English meaning |
|---|---|
| <a id="g-budget"></a>**Budget** | The money you can spend each week. Unspent money is lost |
| <a id="g-emergency-borrowing"></a>**Emergency borrowing** | Extra money added to this week's [budget](#g-budget), paid back next week with 20% [interest](#g-interest). Not available in week 12 |
| <a id="g-interest"></a>**Interest** | The extra 20% paid back on top of an emergency loan. It counts as money spent |
| <a id="g-repayment"></a>**Repayment** | Paying back a loan: 1.2 times the amount borrowed, taken from next week's [budget](#g-budget) before anything else |
| <a id="g-capture"></a>**Capture / captured** | When a government ends up serving one interest group at the expense of others |
| <a id="g-capture-spread"></a>**Capture spread** | The gap between the best- and worst-scoring interest groups |
| <a id="g-clinically-vulnerable"></a>**Clinically vulnerable** | People much more likely to become seriously ill or die if infected, such as the elderly |
| <a id="g-compartment"></a>**Compartment** | One of the groups people are sorted into: [susceptible](#g-susceptible), [exposed](#g-exposed), [infectious](#g-infectious), [recovered](#g-recovered), [vaccinated](#g-vaccinated) or dead |
| <a id="g-compliance"></a>**Compliance** | The share of people who actually follow your rules |
| <a id="g-composite-score"></a>**Composite score** | One score made by combining several others |
| <a id="g-confidence"></a>**Confidence (stated)** | How sure a [consultant](#g-consultant) says they are about an answer, as a percentage. It is their claim, not a guarantee: a well-calibrated firm that says 80% is right about 80% of the time |
| <a id="g-consultant"></a>**Consultant** | An outside expert you pay for advice on one question. Consultants can be wrong |
| <a id="g-contact-tracing"></a>**Contact tracing** | Finding the people an infected person has been near, so they can isolate |
| <a id="g-cumulative"></a>**Cumulative (cum.)** | A running total |
| <a id="g-economy-index"></a>**Economy Index** | A score from 0 to 100 for the health of the city's economy |
| <a id="g-endemic"></a>**Endemic** | A disease that keeps returning, rather than disappearing after one outbreak |
| <a id="g-epidemic"></a>**Epidemic** | A disease spreading quickly through a population |
| <a id="g-epidemic-curve"></a>**Epidemic curve** | A chart of how many people are infected over time |
| <a id="g-epidemic-modelling"></a>**Epidemic modelling** | Using maths and data to predict how a disease will spread |
| <a id="g-epidemiologist"></a>**Epidemiologist** | A scientist who studies how diseases spread |
| <a id="g-exposed"></a>**Exposed** | Has caught the disease but cannot pass it on yet |
| <a id="g-fatality-rate"></a>**Fatality rate** | The share of infected people who die |
| <a id="g-forecast"></a>**Forecast** | A prediction of what will happen in the coming weeks |
| <a id="g-forecast-range"></a>**Forecast range** | The shaded band around a [forecast](#g-forecast): the outcomes the modellers think likely. The real result lands inside it about 8 times in 10 |
| <a id="g-geometric-mean"></a>**Geometric mean** | A kind of average where one very low score pulls the total down a lot, and a zero makes it zero |
| <a id="g-horizon"></a>**Horizon** | How many weeks ahead a [forecast](#g-forecast) can see |
| <a id="g-herd-immunity"></a>**Herd immunity** | When enough people are [immune](#g-immune) that each infected person passes the disease to fewer than one other on average, so the outbreak shrinks without restrictions |
| <a id="g-hospital-load"></a>**Hospital load** | How full the hospitals are, as a percentage of available beds |
| <a id="g-immune"></a>**Immune / immunity** | Protected from catching the disease, for now |
| <a id="g-incubation-period"></a>**Incubation period** | The time between catching a disease and showing symptoms. Not modelled in this game |
| <a id="g-index"></a>**Index** | A score on a fixed scale, here 0 to 100 |
| <a id="g-infectious"></a>**Infectious** | Can pass the disease on to others |
| <a id="g-infectious-period"></a>**Infectious period** | How long a person can pass the disease on |
| <a id="g-latent-period"></a>**Latent period** | The time between catching the disease and being able to pass it on |
| <a id="g-lobby"></a>**Lobby** | An interest group that pushes the government to serve its interests |
| <a id="g-lockdown"></a>**Lockdown** | Rules requiring people to stay at home and closing non-essential places |
| <a id="g-log-scale"></a>**Log scale** | A scale where each step means "ten times more" rather than "ten more" |
| <a id="g-one-off-order"></a>**One-off order** | Something you pay for once, not every week |
| <a id="g-overflow"></a>**Overflow** | More patients needing a hospital bed than there are beds |
| <a id="g-pathogen"></a>**Pathogen** | The germ (for example, a virus) that causes the disease |
| <a id="g-peak"></a>**Peak** | The point when the most people are infected at once |
| <a id="g-port-of-entry"></a>**Port of entry** | A place where people arrive in the city, such as an airport, station or port |
| <a id="g-r0"></a>**R₀ (R-nought)** | How many people, on average, one infected person passes the disease to when nobody is [immune](#g-immune) and nothing is being done |
| <a id="g-re"></a>**Rₑ (R-effective)** | How many people, on average, one infected person actually passes the disease to, allowing for your policies and for people who are already [immune](#g-immune) |
| <a id="g-recovered"></a>**Recovered** | Had the disease and is currently [immune](#g-immune) |
| <a id="g-reference-strategy"></a>**Reference strategy** | An example plan the game plays automatically, for comparison |
| <a id="g-satisfaction"></a>**Satisfaction (Public Satisfaction)** | A score from 0 to 100 for how happy the public is with your handling of the crisis |
| <a id="g-scenario"></a>**Scenario** | Which disease, with which characteristics, you are facing |
| <a id="g-seed"></a>**Seed** | A word that fixes which planned events happen in which weeks |
| <a id="g-seir-model"></a>**SEIR model** | A model that sorts people into [Susceptible](#g-susceptible), [Exposed](#g-exposed), [Infectious](#g-infectious) and [Recovered](#g-recovered) [compartments](#g-compartment) and tracks how they move between them |
| <a id="g-shielding"></a>**Shielding** | Protecting vulnerable people specifically, instead of the whole city |
| <a id="g-super-spreader"></a>**Super-spreader** | One event or place that infects an unusually large number of people |
| <a id="g-surge-capacity"></a>**Surge capacity** | Temporary extra hospital beds, for one week only |
| <a id="g-susceptible"></a>**Susceptible** | Could catch the disease |
| <a id="g-threshold"></a>**Threshold** | A level that, once crossed, changes what happens. For R, the threshold is 1 |
| <a id="g-transmission"></a>**Transmission** | The spread of the disease from person to person |
| <a id="g-vaccinated"></a>**Vaccinated** | Protected by a vaccine and currently [immune](#g-immune). Tracked separately from [recovered](#g-recovered), because vaccine protection wears off more slowly |
| <a id="g-vaccination-priority"></a>**Vaccination priority** | Which group gets [vaccinated](#g-vaccinated) first |
| <a id="g-variant"></a>**Variant** | A new version of the disease, here one that spreads more easily |
| <a id="g-waning-immunity"></a>**Waning immunity** | Protection from the disease wearing off over time |
