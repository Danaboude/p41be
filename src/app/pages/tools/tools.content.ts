// Copy for the free calculators (/tools/...), in EN, NL, FR and DE.
// The example numbers follow the P41 films: 48,000 bicycle lights, 20 working days, 7 people on the line.
// Rule: never name or show licensed time standards or their code tables.
import type { Lang } from '../../core/i18n/lang';

export type ToolKey = 'takt' | 'balance' | 'cost';

export const TOOL_PATHS: Record<ToolKey, string> = {
  takt: '/tools/takt-time-calculator',
  balance: '/tools/line-balancing-calculator',
  cost: '/tools/cost-price-calculator'
};

export interface ToolFaq { q: string; a: string; }
export interface ToolCopy {
  seoTitle: string;
  seoDesc: string;
  name: string;          // short name, used in cards and breadcrumbs
  h1: string;
  answer: string;        // the 2-3 sentence direct answer at the top
  inputs: Record<string, string>;
  outputs: Record<string, string>;
  formulaTitle: string;
  formula: string[];     // plain-text formula lines
  exampleTitle: string;
  example: string;
  how: { title: string; text: string }[];
  faq: ToolFaq[];
}

interface Common {
  hubSeoTitle: string; hubSeoDesc: string; hubTag: string; hubH1: string; hubIntro: string;
  open: string; results: string; formula: string; example: string; faqTitle: string;
  ctaTitle: string; ctaText: string; ctaPrimary: string; ctaSecondary: string;
  guideLink: string; reset: string; addStation: string; remove: string; station: string;
  overTakt: string; underTakt: string; takt: string; breadcrumbTools: string; note: string;
}

const en: { common: Common; tools: Record<ToolKey, ToolCopy> } = {
  common: {
    hubSeoTitle: 'Free Takt Time, Line Balancing & Cost Price Calculators | P41',
    hubSeoDesc: 'Free calculators for manufacturers: takt time, line balancing with balance loss and a Yamazumi chart, and cost price per unit including waiting time.',
    hubTag: 'Free tools',
    hubH1: 'Calculators for the shop floor',
    hubIntro: 'Three free calculators that answer the questions we hear most on the shop floor: how fast must the line run, how much time is lost waiting, and what does one unit really cost. No sign-up, nothing is stored.',
    open: 'Open calculator',
    results: 'Result',
    formula: 'Formula',
    example: 'Worked example',
    faqTitle: 'Frequently asked questions',
    ctaTitle: 'Want this on your own line, with measured times?',
    ctaText: 'The Time Study software does these calculations from your own time studies, per station and per operator, and keeps them up to date when one activity changes.',
    ctaPrimary: 'See Time Study',
    ctaSecondary: 'Talk to P41',
    guideLink: 'Read the full guide',
    reset: 'Reset to example',
    addStation: 'Add station',
    remove: 'Remove',
    station: 'Station',
    overTakt: 'above takt',
    underTakt: 'within takt',
    takt: 'Takt',
    breadcrumbTools: 'Tools',
    note: 'Calculated in your browser. Nothing is sent or stored.'
  },
  tools: {
    takt: {
      seoTitle: 'Takt Time Calculator: Free, With Worked Example | P41',
      seoDesc: 'Calculate takt time from available working time and customer demand. Free takt time calculator with formula, a worked example and answers to common questions.',
      name: 'Takt time calculator',
      h1: 'Takt time calculator',
      answer: 'Takt time is the pace at which you must finish one unit to meet customer demand. Divide the net available working time by the number of units the customer needs in that time. If any station needs longer than the takt time, the order will be late.',
      inputs: { demand: 'Customer demand (units)', days: 'Working days', shifts: 'Shifts per day', hours: 'Hours per shift', breaks: 'Breaks and planned stops per shift (minutes)' },
      outputs: { takt: 'Takt time', perHour: 'Units needed per hour', perDay: 'Units needed per day', available: 'Net available time' },
      formulaTitle: 'How takt time is calculated',
      formula: [
        'Net available time = days × shifts × (hours per shift × 60 − break minutes) × 60 seconds',
        'Takt time = net available time ÷ customer demand'
      ],
      exampleTitle: 'Example: 48,000 bicycle lights in 20 days',
      example: 'One shift of 8 hours, minus 2 hours of breaks, start-up, cleaning and meetings, leaves 6 productive hours, or 21,600 seconds per day. Over 20 days that is 432,000 seconds. 432,000 ÷ 48,000 lights = 9.0 seconds. That is the takt time. The line itself ran at 11.3 seconds per light, set by the packing station, so the order needed 25 days instead of 20. After balancing, the line ran at 7.2 seconds: 16 days, with almost four days to spare.',
      how: [
        { title: 'Use net time, not clock time', text: 'Take breaks and planned stops out of the available time. Do not take out unplanned stops: those are losses you want to see, not hide.' },
        { title: 'Use real demand', text: 'Use what the customer orders for the period, not what the line can make. Takt time is set by the customer, cycle time by your line.' },
        { title: 'Compare with every station', text: 'Put the cycle time of each station next to the takt time. The slowest station sets the pace of the whole line.' }
      ],
      faq: [
        { q: 'What is the difference between takt time and cycle time?', a: 'Takt time is the pace the customer asks for. Cycle time is the time a station or operator really needs per unit. When the cycle time of the slowest station is longer than the takt time, you cannot meet demand without changing the line.' },
        { q: 'Do I include breaks in the available time?', a: 'No. Take breaks and planned stops out. Leave unplanned stops in, so the gap between takt time and actual output shows your losses.' },
        { q: 'What if my takt time is shorter than my slowest station?', a: 'Then you must balance the line: move work from the slowest station to stations with spare time, add a second person at the bottleneck, or add time (an extra shift). The line balancing calculator shows how much time is lost to waiting.' },
        { q: 'Can takt time change?', a: 'Yes. When demand or available time changes, the takt time changes with it. Recalculate it for every order or planning period.' }
      ]
    },
    balance: {
      seoTitle: 'Line Balancing Calculator With Yamazumi Chart | P41',
      seoDesc: 'Free line balancing calculator: enter station times and takt time to see the bottleneck, balance loss, balance efficiency and the minimum number of stations.',
      name: 'Line balancing calculator',
      h1: 'Line balancing calculator',
      answer: 'Line balancing spreads the work over the stations so that each one needs about the same time, close to but under the takt time. The slowest station sets the pace; every other station waits. Balance loss is the share of paid time lost to that waiting.',
      inputs: { takt: 'Takt time (seconds)', stations: 'Time per station (seconds)' },
      outputs: { work: 'Total work content', bottleneck: 'Slowest station (cycle time)', efficiency: 'Balance efficiency', loss: 'Balance loss', minStations: 'Minimum number of stations', perHour: 'Output per hour at this pace' },
      formulaTitle: 'How balance loss is calculated',
      formula: [
        'Balance efficiency = total work content ÷ (number of stations × slowest station time)',
        'Balance loss = 1 − balance efficiency',
        'Minimum number of stations = total work content ÷ takt time, rounded up'
      ],
      exampleTitle: 'Example: seven stations, one long queue',
      example: 'The example line has seven stations and a takt time of 9.0 seconds. Packing needs 11.3 seconds per light; the other stations need between 2.4 and 6.2 seconds. Total work content is 40 seconds, but 7 × 11.3 = 79.1 seconds are paid per light. Balance efficiency is 51%: almost half of the paid time goes to waiting. Moving packing tasks and putting the waiting operator at packing brought the slowest station down to 7.2 seconds, and the balance loss to about 21%.',
      how: [
        { title: 'Measure each station', text: 'Use times from a time study, not estimates. A balance built on guesses moves the problem instead of solving it.' },
        { title: 'Look at the tallest bar', text: 'In the Yamazumi chart, the tallest bar is the bottleneck. Every second you take off that bar speeds up the whole line.' },
        { title: 'Move work, not the deadline', text: 'Shift tasks from the tallest bar to the lowest ones, keeping the order of operations possible, until every bar is under the takt line.' }
      ],
      faq: [
        { q: 'What is a good balance efficiency?', a: 'It depends on the product and the number of stations, but above 85% is a well-balanced line. Below 70%, a large share of paid time goes to waiting and a rebalance usually pays off quickly.' },
        { q: 'What is a Yamazumi chart?', a: 'A stacked bar chart with one bar per station or operator, built from the tasks they do, with the takt time as a horizontal line. It shows at a glance which station is the bottleneck and where time is spare.' },
        { q: 'Why is the minimum number of stations a theoretical value?', a: 'It assumes you can split work freely. In reality tasks have an order, some need a specific tool or place, and some cannot be split. The real number is often one station higher.' },
        { q: 'Does balance loss cost money?', a: 'Yes. Waiting time is paid time. The cost price calculator shows how much of your labour cost per unit is waiting.' }
      ]
    },
    cost: {
      seoTitle: 'Cost Price per Unit Calculator for Production | P41',
      seoDesc: 'Calculate the cost price per unit of an assembly line: labour, waiting time from balance loss, machines, materials, overhead and margin. Free, with an example.',
      name: 'Cost price calculator',
      h1: 'Cost price per unit calculator',
      answer: 'The labour cost of one unit is not the work content times the hourly rate. On a line, everyone is paid for the cycle time of the slowest station, so waiting time is part of the cost. Add machines, materials, overhead and margin to get a price you can defend.',
      inputs: { work: 'Work content per unit (seconds)', operators: 'Operators on the line', cycle: 'Cycle time of slowest station (seconds)', rate: 'Labour cost per hour (€)', machine: 'Machine cost per unit (€)', material: 'Material per unit (€)', overhead: 'Overhead on labour and machines (%)', margin: 'Margin (%)' },
      outputs: { workCost: 'Labour: the work itself', waitCost: 'Labour: waiting (balance loss)', labour: 'Labour per unit', overhead: 'Overhead', cost: 'Cost price per unit', price: 'Selling price per unit' },
      formulaTitle: 'How the cost price is built',
      formula: [
        'Paid time per unit = operators × cycle time of the slowest station',
        'Labour per unit = paid time per unit ÷ 3,600 × hourly rate',
        'Of which waiting = (paid time − work content) ÷ 3,600 × hourly rate',
        'Cost price = labour + machines + overhead + materials',
        'Selling price = cost price × (1 + margin)'
      ],
      exampleTitle: 'Example: the bicycle light',
      example: 'Seven operators work on a line whose slowest station needs 8 seconds. That is 56 seconds paid per light. The work itself takes 44 seconds. At €33 per hour, the work costs about €0.40 per light and the waiting about €0.11. A spreadsheet that multiplies 44 seconds by the hourly rate misses those 11 cents on every light.',
      how: [
        { title: 'Start from measured times', text: 'Work content and cycle time come from the time study and the line balance. Estimated times give an estimated price.' },
        { title: 'Count the waiting', text: 'Balance loss is not a percentage on a report. It is money on every unit, and it changes when you rebalance the line.' },
        { title: 'Test scenarios', text: 'Change the cycle time, the number of operators or the rate and see the effect on the price before you quote.' }
      ],
      faq: [
        { q: 'Why is waiting time part of the cost price?', a: 'On a paced line, every operator is paid for the whole cycle, also when they wait for the slowest station. That paid waiting is a real cost per unit, and it disappears from a calculation based on work content alone.' },
        { q: 'How do I lower the cost price without lowering wages?', a: 'Shorten the cycle time of the slowest station by balancing the line, remove work that adds no value, and reduce errors and rework. Each second off the bottleneck lowers the labour cost of every unit.' },
        { q: 'What goes into overhead?', a: 'Costs that are not tied to one unit: supervision, buildings, energy, support functions. Here overhead is a percentage on labour and machine cost; use the rate your finance team uses.' },
        { q: 'Is this calculator enough to quote a price?', a: 'It gives a sound first estimate. For a quote you want measured times per variant and per station, which is what the Time Study software keeps in one dataset.' }
      ]
    }
  }
};

const nl: typeof en = {
  common: {
    hubSeoTitle: 'Gratis calculators: takttijd, lijnbalancering, kostprijs | P41',
    hubSeoDesc: 'Gratis calculators voor de productie: takttijd, lijnbalancering met balansverlies en Yamazumi-grafiek, en kostprijs per stuk inclusief wachttijd.',
    hubTag: 'Gratis tools',
    hubH1: 'Calculators voor de werkvloer',
    hubIntro: 'Drie gratis calculators voor de vragen die we op de werkvloer het vaakst horen: hoe snel moet de lijn draaien, hoeveel tijd gaat verloren aan wachten, en wat kost één stuk echt. Zonder registratie, er wordt niets bewaard.',
    open: 'Open de calculator',
    results: 'Resultaat',
    formula: 'Formule',
    example: 'Rekenvoorbeeld',
    faqTitle: 'Veelgestelde vragen',
    ctaTitle: 'Dit op uw eigen lijn, met gemeten tijden?',
    ctaText: 'De Time Study-software maakt deze berekeningen vanuit uw eigen tijdstudies, per post en per operator, en houdt ze actueel wanneer één activiteit verandert.',
    ctaPrimary: 'Bekijk Time Study',
    ctaSecondary: 'Praat met P41',
    guideLink: 'Lees de volledige gids',
    reset: 'Terug naar voorbeeld',
    addStation: 'Post toevoegen',
    remove: 'Verwijderen',
    station: 'Post',
    overTakt: 'boven takt',
    underTakt: 'binnen takt',
    takt: 'Takt',
    breadcrumbTools: 'Tools',
    note: 'Berekend in uw browser. Er wordt niets verzonden of bewaard.'
  },
  tools: {
    takt: {
      seoTitle: 'Takttijd berekenen: gratis calculator met voorbeeld | P41',
      seoDesc: 'Bereken de takttijd uit de beschikbare werktijd en de klantvraag. Gratis takttijd-calculator met formule, rekenvoorbeeld en antwoorden op veelgestelde vragen.',
      name: 'Takttijd-calculator',
      h1: 'Takttijd berekenen',
      answer: 'De takttijd is het tempo waarin u één stuk moet afwerken om aan de klantvraag te voldoen. Deel de netto beschikbare werktijd door het aantal stuks dat de klant in die tijd nodig heeft. Heeft een post meer tijd nodig dan de takttijd, dan komt de order te laat.',
      inputs: { demand: 'Klantvraag (stuks)', days: 'Werkdagen', shifts: 'Ploegen per dag', hours: 'Uren per ploeg', breaks: 'Pauzes en geplande stops per ploeg (minuten)' },
      outputs: { takt: 'Takttijd', perHour: 'Benodigde stuks per uur', perDay: 'Benodigde stuks per dag', available: 'Netto beschikbare tijd' },
      formulaTitle: 'Zo berekent u de takttijd',
      formula: [
        'Netto beschikbare tijd = dagen × ploegen × (uren per ploeg × 60 − pauzeminuten) × 60 seconden',
        'Takttijd = netto beschikbare tijd ÷ klantvraag'
      ],
      exampleTitle: 'Voorbeeld: 48.000 fietslampen in 20 dagen',
      example: 'Eén ploeg van 8 uur, min 2 uur voor pauzes, opstart, schoonmaak en overleg, laat 6 productieve uren over, of 21.600 seconden per dag. Over 20 dagen is dat 432.000 seconden. 432.000 ÷ 48.000 lampen = 9,0 seconden. Dat is de takttijd. De lijn zelf draaide aan 11,3 seconden per lamp, bepaald door de verpakking, dus de order had 25 dagen nodig in plaats van 20. Na de balancering draaide de lijn aan 7,2 seconden: 16 dagen, met bijna vier dagen marge.',
      how: [
        { title: 'Gebruik netto tijd, niet kloktijd', text: 'Haal pauzes en geplande stops uit de beschikbare tijd. Laat ongeplande stops erin: dat zijn verliezen die u wilt zien, niet verbergen.' },
        { title: 'Gebruik de echte vraag', text: 'Neem wat de klant bestelt voor de periode, niet wat de lijn kan maken. De klant bepaalt de takttijd, uw lijn de cyclustijd.' },
        { title: 'Vergelijk met elke post', text: 'Zet de cyclustijd van elke post naast de takttijd. De traagste post bepaalt het tempo van de hele lijn.' }
      ],
      faq: [
        { q: 'Wat is het verschil tussen takttijd en cyclustijd?', a: 'De takttijd is het tempo dat de klant vraagt. De cyclustijd is de tijd die een post of operator echt nodig heeft per stuk. Is de cyclustijd van de traagste post langer dan de takttijd, dan haalt u de vraag niet zonder de lijn aan te passen.' },
        { q: 'Tel ik pauzes mee in de beschikbare tijd?', a: 'Nee. Haal pauzes en geplande stops eruit. Laat ongeplande stops erin, zodat het verschil tussen takttijd en werkelijke output uw verliezen toont.' },
        { q: 'Wat als mijn takttijd korter is dan mijn traagste post?', a: 'Dan moet u de lijn balanceren: werk verplaatsen van de traagste post naar posten met tijd over, een tweede persoon op de bottleneck zetten, of tijd toevoegen (een extra ploeg). De lijnbalancering-calculator toont hoeveel tijd verloren gaat aan wachten.' },
        { q: 'Kan de takttijd veranderen?', a: 'Ja. Verandert de vraag of de beschikbare tijd, dan verandert de takttijd mee. Bereken ze opnieuw voor elke order of planningsperiode.' }
      ]
    },
    balance: {
      seoTitle: 'Lijnbalancering-calculator met Yamazumi-grafiek | P41',
      seoDesc: 'Gratis calculator voor lijnbalancering: vul de tijden per post en de takttijd in en zie de bottleneck, het balansverlies, de efficiëntie en het minimum aantal posten.',
      name: 'Lijnbalancering-calculator',
      h1: 'Lijnbalancering berekenen',
      answer: 'Lijnbalancering verdeelt het werk over de posten zodat elke post ongeveer even lang nodig heeft, net onder de takttijd. De traagste post bepaalt het tempo; alle andere posten wachten. Het balansverlies is het deel van de betaalde tijd dat aan dat wachten verloren gaat.',
      inputs: { takt: 'Takttijd (seconden)', stations: 'Tijd per post (seconden)' },
      outputs: { work: 'Totale werkinhoud', bottleneck: 'Traagste post (cyclustijd)', efficiency: 'Balansefficiëntie', loss: 'Balansverlies', minStations: 'Minimum aantal posten', perHour: 'Output per uur in dit tempo' },
      formulaTitle: 'Zo berekent u het balansverlies',
      formula: [
        'Balansefficiëntie = totale werkinhoud ÷ (aantal posten × tijd van de traagste post)',
        'Balansverlies = 1 − balansefficiëntie',
        'Minimum aantal posten = totale werkinhoud ÷ takttijd, naar boven afgerond'
      ],
      exampleTitle: 'Voorbeeld: zeven posten, één lange rij',
      example: 'De voorbeeldlijn heeft zeven posten en een takttijd van 9,0 seconden. De verpakking heeft 11,3 seconden per lamp nodig; de andere posten tussen 2,4 en 6,2 seconden. De totale werkinhoud is 40 seconden, maar er worden 7 × 11,3 = 79,1 seconden per lamp betaald. De balansefficiëntie is 51%: bijna de helft van de betaalde tijd gaat naar wachten. Door verpakkingstaken te verplaatsen en de wachtende operator bij de verpakking te zetten, zakte de traagste post naar 7,2 seconden en het balansverlies naar ongeveer 21%.',
      how: [
        { title: 'Meet elke post', text: 'Gebruik tijden uit een tijdstudie, geen schattingen. Een balans op basis van gokwerk verplaatst het probleem in plaats van het op te lossen.' },
        { title: 'Kijk naar de hoogste balk', text: 'In de Yamazumi-grafiek is de hoogste balk de bottleneck. Elke seconde die u van die balk haalt, versnelt de hele lijn.' },
        { title: 'Verplaats het werk, niet de deadline', text: 'Schuif taken van de hoogste balk naar de laagste, met respect voor de volgorde van de bewerkingen, tot elke balk onder de taktlijn zit.' }
      ],
      faq: [
        { q: 'Wat is een goede balansefficiëntie?', a: 'Dat hangt af van het product en het aantal posten, maar boven 85% is een goed gebalanceerde lijn. Onder 70% gaat een groot deel van de betaalde tijd naar wachten en loont een herbalancering meestal snel.' },
        { q: 'Wat is een Yamazumi-grafiek?', a: 'Een gestapelde staafgrafiek met één balk per post of operator, opgebouwd uit hun taken, met de takttijd als horizontale lijn. U ziet in één oogopslag welke post de bottleneck is en waar tijd over is.' },
        { q: 'Waarom is het minimum aantal posten een theoretische waarde?', a: 'Het gaat ervan uit dat u werk vrij kunt verdelen. In werkelijkheid hebben taken een volgorde, vragen sommige een vast gereedschap of een vaste plek, en zijn sommige niet te splitsen. Het echte aantal ligt vaak één post hoger.' },
        { q: 'Kost balansverlies geld?', a: 'Ja. Wachttijd is betaalde tijd. De kostprijs-calculator toont hoeveel van uw arbeidskost per stuk wachten is.' }
      ]
    },
    cost: {
      seoTitle: 'Kostprijs per stuk berekenen voor productie | P41',
      seoDesc: 'Bereken de kostprijs per stuk van een assemblagelijn: arbeid, wachttijd door balansverlies, machines, materiaal, overhead en marge. Gratis, met voorbeeld.',
      name: 'Kostprijs-calculator',
      h1: 'Kostprijs per stuk berekenen',
      answer: 'De arbeidskost van één stuk is niet de werkinhoud maal het uurloon. Op een lijn wordt iedereen betaald voor de cyclustijd van de traagste post, dus wachttijd hoort bij de kost. Tel er machines, materiaal, overhead en marge bij en u krijgt een prijs die u kunt verdedigen.',
      inputs: { work: 'Werkinhoud per stuk (seconden)', operators: 'Operators op de lijn', cycle: 'Cyclustijd traagste post (seconden)', rate: 'Arbeidskost per uur (€)', machine: 'Machinekost per stuk (€)', material: 'Materiaal per stuk (€)', overhead: 'Overhead op arbeid en machines (%)', margin: 'Marge (%)' },
      outputs: { workCost: 'Arbeid: het werk zelf', waitCost: 'Arbeid: wachten (balansverlies)', labour: 'Arbeid per stuk', overhead: 'Overhead', cost: 'Kostprijs per stuk', price: 'Verkoopprijs per stuk' },
      formulaTitle: 'Zo bouwt de kostprijs zich op',
      formula: [
        'Betaalde tijd per stuk = operators × cyclustijd van de traagste post',
        'Arbeid per stuk = betaalde tijd per stuk ÷ 3.600 × uurkost',
        'Waarvan wachten = (betaalde tijd − werkinhoud) ÷ 3.600 × uurkost',
        'Kostprijs = arbeid + machines + overhead + materiaal',
        'Verkoopprijs = kostprijs × (1 + marge)'
      ],
      exampleTitle: 'Voorbeeld: de fietslamp',
      example: 'Zeven operators werken op een lijn waarvan de traagste post 8 seconden nodig heeft. Dat is 56 seconden betaald per lamp. Het werk zelf duurt 44 seconden. Aan € 33 per uur kost het werk ongeveer € 0,40 per lamp en het wachten ongeveer € 0,11. Een rekenblad dat 44 seconden met het uurloon vermenigvuldigt, mist die 11 cent op elke lamp.',
      how: [
        { title: 'Vertrek van gemeten tijden', text: 'Werkinhoud en cyclustijd komen uit de tijdstudie en de lijnbalancering. Geschatte tijden geven een geschatte prijs.' },
        { title: 'Tel het wachten mee', text: 'Balansverlies is geen percentage in een rapport. Het is geld op elk stuk, en het verandert wanneer u de lijn herbalanceert.' },
        { title: 'Test scenario\'s', text: 'Wijzig de cyclustijd, het aantal operators of de uurkost en zie het effect op de prijs voordat u offreert.' }
      ],
      faq: [
        { q: 'Waarom hoort wachttijd bij de kostprijs?', a: 'Op een lijn met een vast tempo wordt elke operator betaald voor de hele cyclus, ook wanneer hij wacht op de traagste post. Dat betaalde wachten is een echte kost per stuk, en het verdwijnt uit een berekening op basis van alleen de werkinhoud.' },
        { q: 'Hoe verlaag ik de kostprijs zonder lagere lonen?', a: 'Verkort de cyclustijd van de traagste post door de lijn te balanceren, haal werk weg dat geen waarde toevoegt, en verminder fouten en herwerk. Elke seconde minder op de bottleneck verlaagt de arbeidskost van elk stuk.' },
        { q: 'Wat valt onder overhead?', a: 'Kosten die niet aan één stuk vastzitten: leiding, gebouwen, energie, ondersteunende diensten. Hier is overhead een percentage op arbeid en machines; gebruik het percentage van uw financiële afdeling.' },
        { q: 'Volstaat deze calculator om een prijs te offreren?', a: 'Hij geeft een degelijke eerste schatting. Voor een offerte wilt u gemeten tijden per variant en per post, en die houdt de Time Study-software bij in één dataset.' }
      ]
    }
  }
};

const fr: typeof en = {
  common: {
    hubSeoTitle: 'Calculateurs gratuits : takt time, équilibrage | P41',
    hubSeoDesc: 'Calculateurs gratuits pour la production : takt time, équilibrage de ligne avec perte d\'équilibrage et graphique Yamazumi, prix de revient par pièce.',
    hubTag: 'Outils gratuits',
    hubH1: 'Calculateurs pour l\'atelier',
    hubIntro: 'Trois calculateurs gratuits pour les questions que nous entendons le plus souvent en atelier : à quel rythme la ligne doit-elle tourner, combien de temps se perd en attente, et que coûte vraiment une pièce. Sans inscription, rien n\'est enregistré.',
    open: 'Ouvrir le calculateur',
    results: 'Résultat',
    formula: 'Formule',
    example: 'Exemple chiffré',
    faqTitle: 'Questions fréquentes',
    ctaTitle: 'Le même calcul sur votre ligne, avec des temps mesurés ?',
    ctaText: 'Le logiciel Time Study fait ces calculs à partir de vos propres études des temps, par poste et par opérateur, et les tient à jour dès qu\'une activité change.',
    ctaPrimary: 'Découvrir Time Study',
    ctaSecondary: 'Parler à P41',
    guideLink: 'Lire le guide complet',
    reset: 'Revenir à l\'exemple',
    addStation: 'Ajouter un poste',
    remove: 'Supprimer',
    station: 'Poste',
    overTakt: 'au-dessus du takt',
    underTakt: 'dans le takt',
    takt: 'Takt',
    breadcrumbTools: 'Outils',
    note: 'Calculé dans votre navigateur. Rien n\'est envoyé ni enregistré.'
  },
  tools: {
    takt: {
      seoTitle: 'Calcul du takt time : calculateur gratuit | P41',
      seoDesc: 'Calculez le takt time à partir du temps de travail disponible et de la demande client. Calculateur gratuit avec formule, exemple chiffré et questions fréquentes.',
      name: 'Calculateur de takt time',
      h1: 'Calculer le takt time',
      answer: 'Le takt time est le rythme auquel vous devez terminer une pièce pour répondre à la demande du client. Divisez le temps de travail net disponible par le nombre de pièces demandées sur cette période. Si un poste a besoin de plus de temps que le takt time, la commande sera en retard.',
      inputs: { demand: 'Demande client (pièces)', days: 'Jours ouvrés', shifts: 'Équipes par jour', hours: 'Heures par équipe', breaks: 'Pauses et arrêts planifiés par équipe (minutes)' },
      outputs: { takt: 'Takt time', perHour: 'Pièces nécessaires par heure', perDay: 'Pièces nécessaires par jour', available: 'Temps net disponible' },
      formulaTitle: 'Comment se calcule le takt time',
      formula: [
        'Temps net disponible = jours × équipes × (heures par équipe × 60 − minutes de pause) × 60 secondes',
        'Takt time = temps net disponible ÷ demande client'
      ],
      exampleTitle: 'Exemple : 48 000 lampes de vélo en 20 jours',
      example: 'Une équipe de 8 heures, moins 2 heures de pauses, démarrage, nettoyage et réunions, laisse 6 heures productives, soit 21 600 secondes par jour. Sur 20 jours, cela fait 432 000 secondes. 432 000 ÷ 48 000 lampes = 9,0 secondes. C\'est le takt time. La ligne, elle, tournait à 11,3 secondes par lampe, imposées par l\'emballage : la commande demandait donc 25 jours au lieu de 20. Après l\'équilibrage, la ligne tournait à 7,2 secondes : 16 jours, avec près de quatre jours de marge.',
      how: [
        { title: 'Prenez le temps net, pas le temps d\'horloge', text: 'Retirez les pauses et les arrêts planifiés du temps disponible. Laissez les arrêts imprévus : ce sont des pertes à rendre visibles, pas à cacher.' },
        { title: 'Prenez la demande réelle', text: 'Utilisez ce que le client commande sur la période, pas ce que la ligne peut produire. Le client fixe le takt time, votre ligne fixe le temps de cycle.' },
        { title: 'Comparez avec chaque poste', text: 'Placez le temps de cycle de chaque poste à côté du takt time. Le poste le plus lent impose le rythme de toute la ligne.' }
      ],
      faq: [
        { q: 'Quelle est la différence entre takt time et temps de cycle ?', a: 'Le takt time est le rythme demandé par le client. Le temps de cycle est le temps réellement nécessaire à un poste ou un opérateur par pièce. Si le temps de cycle du poste le plus lent dépasse le takt time, vous ne suivrez pas la demande sans modifier la ligne.' },
        { q: 'Faut-il inclure les pauses dans le temps disponible ?', a: 'Non. Retirez les pauses et les arrêts planifiés. Laissez les arrêts imprévus, pour que l\'écart entre le takt time et la production réelle montre vos pertes.' },
        { q: 'Et si mon takt time est plus court que mon poste le plus lent ?', a: 'Il faut alors équilibrer la ligne : déplacer du travail du poste le plus lent vers des postes qui ont du temps libre, ajouter une deuxième personne au goulot, ou ajouter du temps (une équipe en plus). Le calculateur d\'équilibrage montre combien de temps se perd en attente.' },
        { q: 'Le takt time peut-il changer ?', a: 'Oui. Quand la demande ou le temps disponible change, le takt time change aussi. Recalculez-le pour chaque commande ou période de planification.' }
      ]
    },
    balance: {
      seoTitle: 'Calculateur d\'équilibrage de ligne avec Yamazumi | P41',
      seoDesc: 'Calculateur gratuit d\'équilibrage de ligne : saisissez les temps par poste et le takt time pour voir le goulot, la perte d\'équilibrage et le nombre minimal de postes.',
      name: 'Calculateur d\'équilibrage',
      h1: 'Calculer l\'équilibrage de ligne',
      answer: 'L\'équilibrage de ligne répartit le travail entre les postes pour que chacun demande à peu près le même temps, juste sous le takt time. Le poste le plus lent impose le rythme ; tous les autres attendent. La perte d\'équilibrage est la part du temps payé perdue dans cette attente.',
      inputs: { takt: 'Takt time (secondes)', stations: 'Temps par poste (secondes)' },
      outputs: { work: 'Contenu de travail total', bottleneck: 'Poste le plus lent (temps de cycle)', efficiency: 'Rendement d\'équilibrage', loss: 'Perte d\'équilibrage', minStations: 'Nombre minimal de postes', perHour: 'Production par heure à ce rythme' },
      formulaTitle: 'Comment se calcule la perte d\'équilibrage',
      formula: [
        'Rendement d\'équilibrage = contenu de travail total ÷ (nombre de postes × temps du poste le plus lent)',
        'Perte d\'équilibrage = 1 − rendement d\'équilibrage',
        'Nombre minimal de postes = contenu de travail total ÷ takt time, arrondi au supérieur'
      ],
      exampleTitle: 'Exemple : sept postes, une longue file',
      example: 'La ligne d\'exemple compte sept postes et un takt time de 9,0 secondes. L\'emballage demande 11,3 secondes par lampe ; les autres postes entre 2,4 et 6,2 secondes. Le contenu de travail total est de 40 secondes, mais 7 × 11,3 = 79,1 secondes sont payées par lampe. Le rendement d\'équilibrage est de 51 % : près de la moitié du temps payé part en attente. En déplaçant des tâches d\'emballage et en plaçant l\'opérateur qui attendait à l\'emballage, le poste le plus lent est descendu à 7,2 secondes, et la perte d\'équilibrage à environ 21 %.',
      how: [
        { title: 'Mesurez chaque poste', text: 'Utilisez des temps issus d\'une étude des temps, pas des estimations. Un équilibrage fondé sur des suppositions déplace le problème au lieu de le résoudre.' },
        { title: 'Regardez la barre la plus haute', text: 'Dans le graphique Yamazumi, la barre la plus haute est le goulot. Chaque seconde retirée de cette barre accélère toute la ligne.' },
        { title: 'Déplacez le travail, pas l\'échéance', text: 'Faites passer des tâches de la barre la plus haute vers les plus basses, en respectant l\'ordre des opérations, jusqu\'à ce que chaque barre soit sous la ligne du takt.' }
      ],
      faq: [
        { q: 'Qu\'est-ce qu\'un bon rendement d\'équilibrage ?', a: 'Cela dépend du produit et du nombre de postes, mais au-delà de 85 % la ligne est bien équilibrée. En dessous de 70 %, une grande part du temps payé part en attente et un rééquilibrage est vite rentable.' },
        { q: 'Qu\'est-ce qu\'un graphique Yamazumi ?', a: 'Un graphique à barres empilées, une barre par poste ou par opérateur, construite à partir de leurs tâches, avec le takt time en ligne horizontale. Il montre d\'un coup d\'œil quel poste est le goulot et où il reste du temps.' },
        { q: 'Pourquoi le nombre minimal de postes est-il théorique ?', a: 'Il suppose que le travail peut être réparti librement. En réalité, les tâches ont un ordre, certaines exigent un outil ou un emplacement précis, et d\'autres ne se divisent pas. Le nombre réel est souvent supérieur d\'un poste.' },
        { q: 'La perte d\'équilibrage coûte-t-elle de l\'argent ?', a: 'Oui. Le temps d\'attente est du temps payé. Le calculateur de prix de revient montre quelle part de votre coût de main-d\'œuvre par pièce correspond à de l\'attente.' }
      ]
    },
    cost: {
      seoTitle: 'Calcul du prix de revient par pièce en production | P41',
      seoDesc: 'Calculez le prix de revient par pièce d\'une ligne d\'assemblage : main-d\'œuvre, attente due à la perte d\'équilibrage, machines, matières, frais généraux et marge.',
      name: 'Calculateur de prix de revient',
      h1: 'Calculer le prix de revient par pièce',
      answer: 'Le coût de main-d\'œuvre d\'une pièce n\'est pas le contenu de travail multiplié par le taux horaire. Sur une ligne, chacun est payé pour le temps de cycle du poste le plus lent : l\'attente fait donc partie du coût. Ajoutez machines, matières, frais généraux et marge pour obtenir un prix que vous pouvez défendre.',
      inputs: { work: 'Contenu de travail par pièce (secondes)', operators: 'Opérateurs sur la ligne', cycle: 'Temps de cycle du poste le plus lent (secondes)', rate: 'Coût horaire de main-d\'œuvre (€)', machine: 'Coût machine par pièce (€)', material: 'Matières par pièce (€)', overhead: 'Frais généraux sur main-d\'œuvre et machines (%)', margin: 'Marge (%)' },
      outputs: { workCost: 'Main-d\'œuvre : le travail lui-même', waitCost: 'Main-d\'œuvre : attente (perte d\'équilibrage)', labour: 'Main-d\'œuvre par pièce', overhead: 'Frais généraux', cost: 'Prix de revient par pièce', price: 'Prix de vente par pièce' },
      formulaTitle: 'Comment se construit le prix de revient',
      formula: [
        'Temps payé par pièce = opérateurs × temps de cycle du poste le plus lent',
        'Main-d\'œuvre par pièce = temps payé par pièce ÷ 3 600 × coût horaire',
        'Dont attente = (temps payé − contenu de travail) ÷ 3 600 × coût horaire',
        'Prix de revient = main-d\'œuvre + machines + frais généraux + matières',
        'Prix de vente = prix de revient × (1 + marge)'
      ],
      exampleTitle: 'Exemple : la lampe de vélo',
      example: 'Sept opérateurs travaillent sur une ligne dont le poste le plus lent demande 8 secondes. Cela fait 56 secondes payées par lampe. Le travail lui-même prend 44 secondes. À 33 € de l\'heure, le travail coûte environ 0,40 € par lampe et l\'attente environ 0,11 €. Un tableur qui multiplie 44 secondes par le taux horaire oublie ces 11 centimes sur chaque lampe.',
      how: [
        { title: 'Partez de temps mesurés', text: 'Le contenu de travail et le temps de cycle viennent de l\'étude des temps et de l\'équilibrage de ligne. Des temps estimés donnent un prix estimé.' },
        { title: 'Comptez l\'attente', text: 'La perte d\'équilibrage n\'est pas un pourcentage dans un rapport. C\'est de l\'argent sur chaque pièce, et elle change quand vous rééquilibrez la ligne.' },
        { title: 'Testez des scénarios', text: 'Modifiez le temps de cycle, le nombre d\'opérateurs ou le taux horaire et voyez l\'effet sur le prix avant de chiffrer.' }
      ],
      faq: [
        { q: 'Pourquoi le temps d\'attente fait-il partie du prix de revient ?', a: 'Sur une ligne cadencée, chaque opérateur est payé pour tout le cycle, même quand il attend le poste le plus lent. Cette attente payée est un vrai coût par pièce, qui disparaît d\'un calcul basé sur le seul contenu de travail.' },
        { q: 'Comment baisser le prix de revient sans baisser les salaires ?', a: 'Réduisez le temps de cycle du poste le plus lent en équilibrant la ligne, supprimez le travail sans valeur ajoutée, et diminuez les erreurs et les retouches. Chaque seconde gagnée sur le goulot baisse le coût de main-d\'œuvre de chaque pièce.' },
        { q: 'Que mettre dans les frais généraux ?', a: 'Les coûts qui ne sont pas liés à une pièce : encadrement, bâtiments, énergie, fonctions support. Ici, les frais généraux sont un pourcentage sur la main-d\'œuvre et les machines ; utilisez le taux de votre service financier.' },
        { q: 'Ce calculateur suffit-il pour remettre une offre ?', a: 'Il donne une première estimation solide. Pour une offre, il vous faut des temps mesurés par variante et par poste, ce que le logiciel Time Study conserve dans un seul jeu de données.' }
      ]
    }
  }
};

const de: typeof en = {
  common: {
    hubSeoTitle: 'Kostenlose Rechner: Taktzeit, Austaktung, Stückkosten | P41',
    hubSeoDesc: 'Kostenlose Rechner für die Fertigung: Taktzeit, Austaktung mit Abtaktverlust und Yamazumi-Diagramm sowie Stückkosten inklusive Wartezeit.',
    hubTag: 'Kostenlose Tools',
    hubH1: 'Rechner für die Fertigung',
    hubIntro: 'Drei kostenlose Rechner für die Fragen, die wir in der Fertigung am häufigsten hören: Wie schnell muss die Linie laufen, wie viel Zeit geht durch Warten verloren, und was kostet ein Stück wirklich? Ohne Anmeldung, es wird nichts gespeichert.',
    open: 'Rechner öffnen',
    results: 'Ergebnis',
    formula: 'Formel',
    example: 'Rechenbeispiel',
    faqTitle: 'Häufige Fragen',
    ctaTitle: 'Das Gleiche für Ihre Linie, mit gemessenen Zeiten?',
    ctaText: 'Die Software Time Study rechnet das aus Ihren eigenen Zeitstudien, je Station und je Mitarbeiter, und hält alles aktuell, sobald sich eine Tätigkeit ändert.',
    ctaPrimary: 'Time Study ansehen',
    ctaSecondary: 'Mit P41 sprechen',
    guideLink: 'Den ganzen Leitfaden lesen',
    reset: 'Zurück zum Beispiel',
    addStation: 'Station hinzufügen',
    remove: 'Entfernen',
    station: 'Station',
    overTakt: 'über Takt',
    underTakt: 'im Takt',
    takt: 'Takt',
    breadcrumbTools: 'Tools',
    note: 'Wird in Ihrem Browser berechnet. Es wird nichts gesendet oder gespeichert.'
  },
  tools: {
    takt: {
      seoTitle: 'Taktzeit berechnen: kostenloser Rechner mit Beispiel | P41',
      seoDesc: 'Berechnen Sie die Taktzeit aus verfügbarer Arbeitszeit und Kundenbedarf. Kostenloser Taktzeit-Rechner mit Formel, Rechenbeispiel und Antworten auf häufige Fragen.',
      name: 'Taktzeit-Rechner',
      h1: 'Taktzeit berechnen',
      answer: 'Die Taktzeit ist das Tempo, in dem Sie ein Stück fertigstellen müssen, um den Kundenbedarf zu decken. Teilen Sie die verfügbare Nettoarbeitszeit durch die Stückzahl, die der Kunde in dieser Zeit braucht. Braucht eine Station länger als die Taktzeit, wird der Auftrag zu spät fertig.',
      inputs: { demand: 'Kundenbedarf (Stück)', days: 'Arbeitstage', shifts: 'Schichten pro Tag', hours: 'Stunden pro Schicht', breaks: 'Pausen und geplante Stillstände pro Schicht (Minuten)' },
      outputs: { takt: 'Taktzeit', perHour: 'Benötigte Stück pro Stunde', perDay: 'Benötigte Stück pro Tag', available: 'Verfügbare Nettozeit' },
      formulaTitle: 'So wird die Taktzeit berechnet',
      formula: [
        'Verfügbare Nettozeit = Tage × Schichten × (Stunden pro Schicht × 60 − Pausenminuten) × 60 Sekunden',
        'Taktzeit = verfügbare Nettozeit ÷ Kundenbedarf'
      ],
      exampleTitle: 'Beispiel: 48.000 Fahrradlampen in 20 Tagen',
      example: 'Eine Schicht von 8 Stunden, abzüglich 2 Stunden für Pausen, Anlauf, Reinigung und Besprechungen, lässt 6 produktive Stunden oder 21.600 Sekunden pro Tag. In 20 Tagen sind das 432.000 Sekunden. 432.000 ÷ 48.000 Lampen = 9,0 Sekunden. Das ist die Taktzeit. Die Linie selbst lief mit 11,3 Sekunden pro Lampe, vorgegeben durch die Verpackung, und brauchte deshalb 25 statt 20 Tage. Nach der Austaktung lief sie mit 7,2 Sekunden: 16 Tage, mit fast vier Tagen Puffer.',
      how: [
        { title: 'Nettozeit statt Uhrzeit', text: 'Ziehen Sie Pausen und geplante Stillstände von der verfügbaren Zeit ab. Ungeplante Stillstände bleiben drin: Das sind Verluste, die Sie sehen und nicht verstecken wollen.' },
        { title: 'Den echten Bedarf nehmen', text: 'Nehmen Sie, was der Kunde für den Zeitraum bestellt, nicht was die Linie schaffen kann. Der Kunde bestimmt die Taktzeit, Ihre Linie die Zykluszeit.' },
        { title: 'Mit jeder Station vergleichen', text: 'Stellen Sie die Zykluszeit jeder Station neben die Taktzeit. Die langsamste Station bestimmt das Tempo der ganzen Linie.' }
      ],
      faq: [
        { q: 'Was ist der Unterschied zwischen Taktzeit und Zykluszeit?', a: 'Die Taktzeit ist das Tempo, das der Kunde verlangt. Die Zykluszeit ist die Zeit, die eine Station oder ein Mitarbeiter tatsächlich pro Stück braucht. Ist die Zykluszeit der langsamsten Station länger als die Taktzeit, decken Sie den Bedarf nicht, ohne die Linie zu ändern.' },
        { q: 'Zählen Pausen zur verfügbaren Zeit?', a: 'Nein. Ziehen Sie Pausen und geplante Stillstände ab. Ungeplante Stillstände bleiben drin, damit die Lücke zwischen Taktzeit und tatsächlicher Ausbringung Ihre Verluste zeigt.' },
        { q: 'Was tun, wenn die Taktzeit kürzer ist als meine langsamste Station?', a: 'Dann müssen Sie die Linie austakten: Arbeit von der langsamsten Station auf Stationen mit freier Zeit verschieben, eine zweite Person an den Engpass stellen oder Zeit hinzufügen (eine zusätzliche Schicht). Der Austaktungsrechner zeigt, wie viel Zeit durch Warten verloren geht.' },
        { q: 'Kann sich die Taktzeit ändern?', a: 'Ja. Ändern sich Bedarf oder verfügbare Zeit, ändert sich auch die Taktzeit. Berechnen Sie sie für jeden Auftrag oder Planungszeitraum neu.' }
      ]
    },
    balance: {
      seoTitle: 'Austaktung berechnen: Rechner mit Yamazumi-Diagramm | P41',
      seoDesc: 'Kostenloser Rechner zur Austaktung: Zeiten je Station und Taktzeit eingeben und Engpass, Abtaktverlust, Abtaktgrad und Mindestzahl an Stationen sehen.',
      name: 'Austaktungsrechner',
      h1: 'Austaktung berechnen',
      answer: 'Bei der Austaktung wird die Arbeit so auf die Stationen verteilt, dass jede etwa gleich lange braucht, knapp unter der Taktzeit. Die langsamste Station bestimmt das Tempo; alle anderen warten. Der Abtaktverlust ist der Anteil der bezahlten Zeit, der durch dieses Warten verloren geht.',
      inputs: { takt: 'Taktzeit (Sekunden)', stations: 'Zeit je Station (Sekunden)' },
      outputs: { work: 'Gesamter Arbeitsinhalt', bottleneck: 'Langsamste Station (Zykluszeit)', efficiency: 'Abtaktgrad', loss: 'Abtaktverlust', minStations: 'Mindestzahl an Stationen', perHour: 'Ausbringung pro Stunde in diesem Tempo' },
      formulaTitle: 'So wird der Abtaktverlust berechnet',
      formula: [
        'Abtaktgrad = gesamter Arbeitsinhalt ÷ (Anzahl Stationen × Zeit der langsamsten Station)',
        'Abtaktverlust = 1 − Abtaktgrad',
        'Mindestzahl an Stationen = gesamter Arbeitsinhalt ÷ Taktzeit, aufgerundet'
      ],
      exampleTitle: 'Beispiel: sieben Stationen, eine lange Schlange',
      example: 'Die Beispiellinie hat sieben Stationen und eine Taktzeit von 9,0 Sekunden. Die Verpackung braucht 11,3 Sekunden pro Lampe, die anderen Stationen zwischen 2,4 und 6,2 Sekunden. Der gesamte Arbeitsinhalt beträgt 40 Sekunden, bezahlt werden aber 7 × 11,3 = 79,1 Sekunden pro Lampe. Der Abtaktgrad liegt bei 51 %: Fast die Hälfte der bezahlten Zeit geht ins Warten. Durch das Verschieben von Verpackungsaufgaben und den Einsatz des wartenden Mitarbeiters an der Verpackung sank die langsamste Station auf 7,2 Sekunden und der Abtaktverlust auf rund 21 %.',
      how: [
        { title: 'Jede Station messen', text: 'Nehmen Sie Zeiten aus einer Zeitstudie, keine Schätzungen. Eine Austaktung auf Basis von Vermutungen verschiebt das Problem, statt es zu lösen.' },
        { title: 'Auf den höchsten Balken schauen', text: 'Im Yamazumi-Diagramm ist der höchste Balken der Engpass. Jede Sekunde, die Sie von diesem Balken abziehen, beschleunigt die ganze Linie.' },
        { title: 'Arbeit verschieben, nicht den Termin', text: 'Verschieben Sie Aufgaben vom höchsten zu den niedrigsten Balken, unter Beachtung der Arbeitsfolge, bis jeder Balken unter der Taktlinie liegt.' }
      ],
      faq: [
        { q: 'Was ist ein guter Abtaktgrad?', a: 'Das hängt vom Produkt und der Zahl der Stationen ab, aber über 85 % ist eine Linie gut ausgetaktet. Unter 70 % geht ein großer Teil der bezahlten Zeit ins Warten, und eine neue Austaktung lohnt sich meist schnell.' },
        { q: 'Was ist ein Yamazumi-Diagramm?', a: 'Ein gestapeltes Balkendiagramm mit einem Balken je Station oder Mitarbeiter, aufgebaut aus ihren Aufgaben, mit der Taktzeit als waagerechter Linie. Es zeigt auf einen Blick, welche Station der Engpass ist und wo Zeit übrig ist.' },
        { q: 'Warum ist die Mindestzahl an Stationen ein theoretischer Wert?', a: 'Sie setzt voraus, dass sich Arbeit frei verteilen lässt. In der Praxis haben Aufgaben eine Reihenfolge, manche brauchen ein bestimmtes Werkzeug oder einen festen Platz, und manche lassen sich nicht teilen. Die tatsächliche Zahl liegt oft eine Station höher.' },
        { q: 'Kostet Abtaktverlust Geld?', a: 'Ja. Wartezeit ist bezahlte Zeit. Der Stückkostenrechner zeigt, welcher Teil Ihrer Lohnkosten pro Stück Warten ist.' }
      ]
    },
    cost: {
      seoTitle: 'Stückkosten berechnen für die Fertigung | P41',
      seoDesc: 'Berechnen Sie die Stückkosten einer Montagelinie: Lohn, Wartezeit durch Abtaktverlust, Maschinen, Material, Gemeinkosten und Marge. Kostenlos, mit Beispiel.',
      name: 'Stückkostenrechner',
      h1: 'Stückkosten berechnen',
      answer: 'Die Lohnkosten eines Stücks sind nicht der Arbeitsinhalt mal Stundensatz. An einer Linie wird jeder für die Zykluszeit der langsamsten Station bezahlt, Wartezeit gehört also zu den Kosten. Mit Maschinen, Material, Gemeinkosten und Marge kommen Sie zu einem Preis, den Sie begründen können.',
      inputs: { work: 'Arbeitsinhalt pro Stück (Sekunden)', operators: 'Mitarbeiter an der Linie', cycle: 'Zykluszeit der langsamsten Station (Sekunden)', rate: 'Lohnkosten pro Stunde (€)', machine: 'Maschinenkosten pro Stück (€)', material: 'Material pro Stück (€)', overhead: 'Gemeinkosten auf Lohn und Maschinen (%)', margin: 'Marge (%)' },
      outputs: { workCost: 'Lohn: die Arbeit selbst', waitCost: 'Lohn: Warten (Abtaktverlust)', labour: 'Lohn pro Stück', overhead: 'Gemeinkosten', cost: 'Stückkosten', price: 'Verkaufspreis pro Stück' },
      formulaTitle: 'So setzen sich die Stückkosten zusammen',
      formula: [
        'Bezahlte Zeit pro Stück = Mitarbeiter × Zykluszeit der langsamsten Station',
        'Lohn pro Stück = bezahlte Zeit pro Stück ÷ 3.600 × Stundensatz',
        'Davon Warten = (bezahlte Zeit − Arbeitsinhalt) ÷ 3.600 × Stundensatz',
        'Stückkosten = Lohn + Maschinen + Gemeinkosten + Material',
        'Verkaufspreis = Stückkosten × (1 + Marge)'
      ],
      exampleTitle: 'Beispiel: die Fahrradlampe',
      example: 'Sieben Mitarbeiter arbeiten an einer Linie, deren langsamste Station 8 Sekunden braucht. Das sind 56 bezahlte Sekunden pro Lampe. Die Arbeit selbst dauert 44 Sekunden. Bei 33 € pro Stunde kostet die Arbeit rund 0,40 € pro Lampe und das Warten rund 0,11 €. Eine Tabelle, die 44 Sekunden mit dem Stundensatz multipliziert, übersieht diese 11 Cent bei jeder Lampe.',
      how: [
        { title: 'Von gemessenen Zeiten ausgehen', text: 'Arbeitsinhalt und Zykluszeit kommen aus der Zeitstudie und der Austaktung. Geschätzte Zeiten ergeben einen geschätzten Preis.' },
        { title: 'Das Warten mitrechnen', text: 'Abtaktverlust ist kein Prozentwert in einem Bericht. Er ist Geld auf jedem Stück und ändert sich, wenn Sie die Linie neu austakten.' },
        { title: 'Szenarien testen', text: 'Ändern Sie Zykluszeit, Mitarbeiterzahl oder Stundensatz und sehen Sie die Wirkung auf den Preis, bevor Sie ein Angebot machen.' }
      ],
      faq: [
        { q: 'Warum gehört Wartezeit zu den Stückkosten?', a: 'An einer getakteten Linie wird jeder Mitarbeiter für den ganzen Zyklus bezahlt, auch wenn er auf die langsamste Station wartet. Dieses bezahlte Warten sind echte Kosten pro Stück, die in einer Rechnung nur mit dem Arbeitsinhalt verschwinden.' },
        { q: 'Wie senke ich die Stückkosten ohne niedrigere Löhne?', a: 'Verkürzen Sie die Zykluszeit der langsamsten Station durch Austaktung, streichen Sie Arbeit ohne Wertschöpfung und reduzieren Sie Fehler und Nacharbeit. Jede Sekunde weniger am Engpass senkt die Lohnkosten jedes Stücks.' },
        { q: 'Was gehört zu den Gemeinkosten?', a: 'Kosten, die nicht an ein Stück gebunden sind: Führung, Gebäude, Energie, unterstützende Bereiche. Hier sind die Gemeinkosten ein Prozentsatz auf Lohn und Maschinen; nehmen Sie den Satz Ihrer Finanzabteilung.' },
        { q: 'Reicht dieser Rechner für ein Angebot?', a: 'Er liefert eine solide erste Schätzung. Für ein Angebot brauchen Sie gemessene Zeiten je Variante und je Station, und genau die hält die Software Time Study in einem Datensatz.' }
      ]
    }
  }
};

export const TOOLS_CONTENT: Record<Lang, typeof en> = { en, nl, fr, de };

/** The guide that explains each calculator in depth. */
export const TOOL_GUIDE: Record<ToolKey, string> = {
  takt: '/guides/takt-cycle-lead-time',
  balance: '/guides/line-balancing',
  cost: '/guides/line-balancing'
};

export const TOOL_KEY_BY_SEO: Record<string, ToolKey> = { 'tool:takt': 'takt', 'tool:balance': 'balance', 'tool:cost': 'cost' };

const crumbs = (lang: Lang, url: string, name: string, toolsName: string) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'P41', item: lang === 'en' ? 'https://www.p41.be/' : `https://www.p41.be/${lang}` },
    { '@type': 'ListItem', position: 2, name: toolsName, item: lang === 'en' ? 'https://www.p41.be/tools' : `https://www.p41.be/${lang}/tools` },
    { '@type': 'ListItem', position: 3, name, item: url }
  ]
});

export function toolJsonLd(key: ToolKey, lang: Lang, url: string): object {
  const c = TOOLS_CONTENT[lang];
  const t = c.tools[key];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': url + '#app',
        name: t.h1,
        url,
        description: t.seoDesc,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web browser',
        inLanguage: lang,
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: 0, priceCurrency: 'EUR' },
        provider: { '@id': 'https://www.p41.be/#organization' }
      },
      {
        '@type': 'FAQPage',
        '@id': url + '#faq',
        inLanguage: lang,
        mainEntity: t.faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
      },
      crumbs(lang, url, t.name, c.common.breadcrumbTools)
    ]
  };
}

export function toolsHubJsonLd(lang: Lang, url: string): object {
  const c = TOOLS_CONTENT[lang];
  const base = lang === 'en' ? 'https://www.p41.be' : `https://www.p41.be/${lang}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': url,
    name: c.common.hubH1,
    description: c.common.hubSeoDesc,
    inLanguage: lang,
    url,
    isPartOf: { '@id': 'https://www.p41.be/#website' },
    hasPart: (Object.keys(TOOL_PATHS) as ToolKey[]).map(k => ({ '@type': 'WebApplication', name: c.tools[k].h1, url: base + TOOL_PATHS[k] }))
  };
}
