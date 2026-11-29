import type { ProductKey } from './relatedContent';

export interface FaqItem {
  question: string;
  answer: string;
}

/** Gedeelde vraag die op iedere productpagina onder de eigen vragen staat. */
const placementFaq: FaqItem = {
  question: 'Plaatsen jullie ook?',
  answer:
    'We maken en leveren uw maatwerk. Plaatsing op locatie is in overleg mogelijk. Dat stemmen we per project af.',
};

const faqsByProduct: Record<ProductKey, FaqItem[]> = {
  vastGlasKozijn: [
    {
      question: 'Kan ik bij een vast glas kozijn ventileren?',
      answer:
        'Een vast raam kan niet open. Wilt u kunnen ventileren, dan maken we boven het glas een ventilatierooster, of combineren we het vaste glas met een draaikiepraam in hetzelfde kozijn.',
    },
    {
      question: 'Wanneer kiest u voor vast glas?',
      answer:
        'Vast glas past op plekken waar u het raam niet hoeft te openen, zoals naast een deur, boven een raam of bij een groot glasvlak. Zonder draaiende delen en beslag krijgt u meer glas en een rustig gevelbeeld.',
    },
    {
      question: 'Zit het glas aan de binnen- of buitenkant van het kozijn?',
      answer: 'We werken met binnenbeglazing. De glaslatten zitten dan aan de binnenkant van het kozijn.',
    },
    {
      question: 'Kan het glas later vervangen worden?',
      answer:
        'Ja. Ook voor een bestaand kozijn kunt u bij ons nieuw glas bestellen. Of HR++ of triple glas past, hangt af van de dikte van het kozijn.',
    },
  ],
  draaikiepraam: [
    {
      question: 'Wat is het verschil tussen een draaikiepraam en een draairaam?',
      answer:
        'Een draaikiepraam draait altijd naar binnen. Met de raamkruk zet u het raam op een kier of draait u het helemaal open. Een draairaam draait naar buiten en heeft geen kiepstand.',
    },
    {
      question: 'Kan een draaikiepraam in mijn bestaande kozijn?',
      answer:
        'Nee. Een draaikiepraam draait naar binnen en vraagt een kozijn dat daarvoor gemaakt is. Veel bestaande kozijnen zijn gemaakt voor ramen die naar buiten draaien. Een draaikiepraam maken we daarom altijd samen met een nieuw kozijn.',
    },
    {
      question: 'Kan ik triple glas kiezen?',
      answer: 'Ja. In een nieuw draaikiepkozijn kunt u kiezen voor HR++ of triple glas.',
    },
  ],
  draairaam: [
    {
      question: 'Draait een draairaam naar binnen of naar buiten?',
      answer: 'Een draairaam draait naar buiten. Het opent in één beweging, zonder kiepstand.',
    },
    {
      question: 'Wanneer kiest u een draairaam?',
      answer:
        'Een draairaam heeft geen kiepbeslag en oogt daardoor rustig. Dat past goed bij karakteristieke woningen. Wilt u het raam ook op een kier kunnen zetten, kies dan een draaikiepraam.',
    },
    {
      question: 'Kan ik alleen het raam vervangen?',
      answer:
        'Ja. Is uw kozijn nog in goede staat, dan maken we een nieuw draairaam op maat voor het bestaande kozijn.',
    },
  ],
  deurkozijn: [
    {
      question: 'Kan een deurkozijn met zijlicht of bovenlicht?',
      answer:
        'Ja. We kunnen het deurkozijn uitvoeren met vast glas als zijlicht of bovenlicht. Zo komt er meer daglicht in de ruimte achter de deur.',
    },
    {
      question: 'Leveren jullie het deurkozijn afgewerkt?',
      answer:
        'Ja, als u dat wilt. We spuiten het kozijn in onze eigen spuiterij, zetten het glas erin en monteren passend beslag.',
    },
    {
      question: 'Moet het kozijn mee vervangen worden?',
      answer:
        'Niet altijd. Is uw kozijn nog van goede kwaliteit, dan kan een nieuwe deur in het bestaande kozijn. Anders maken we deur en kozijn samen.',
    },
  ],
  binnendeurkozijn: [
    {
      question: 'Stomp of opdek: welk binnendeurkozijn heb ik nodig?',
      answer:
        'We maken beide. Een stompe deur valt helemaal in het kozijn en geeft een strak beeld. Een opdekdeur valt met een sponning over het kozijn heen. Het type deur bepaalt welk kozijn u nodig heeft.',
    },
    {
      question: 'Kan een binnendeurkozijn met bovenlicht?',
      answer: 'Ja. Een bovenlicht boven de deur brengt extra daglicht in bijvoorbeeld een hal of overloop.',
    },
    {
      question: 'Welke gegevens heeft u nodig voor een offerte?',
      answer:
        'Geef de maat van de deuropening, de wanddikte en de draairichting door, en of u een stompe of opdekdeur wilt. Heeft u nog geen exacte maten, dan kunnen we zelf inmeten.',
    },
  ],
  voordeur: [
    {
      question: 'Kan ik zelf de indeling, kleur en het glas kiezen?',
      answer:
        'Ja. U bepaalt de vlakverdeling, de kleur en of er glas in de deur komt. Ook zijlichten naast de deur zijn mogelijk.',
    },
    {
      question: 'Kan een nieuwe voordeur in mijn bestaande kozijn?',
      answer:
        'Ja, als het kozijn nog van goede kwaliteit is. Is dat niet zo, dan maken we de deur samen met een nieuw kozijn.',
    },
    {
      question: 'Welk hang- en sluitwerk is mogelijk?',
      answer:
        'We hebben een groot assortiment hang- en sluitwerk. Samen met u kiezen we beslag dat past bij de deur en uw wensen.',
    },
  ],
  achterdeur: [
    {
      question: 'Draait een achterdeur naar binnen of naar buiten?',
      answer:
        'Meestal draait een achterdeur naar buiten. In bijzondere situaties maken we hem naar binnen draaiend.',
    },
    {
      question: 'Kan er glas in de achterdeur?',
      answer: 'Ja. Een glasopening met HR++ of triple glas brengt extra daglicht in de ruimte achter de deur.',
    },
    {
      question: 'Kan een nieuwe achterdeur in mijn bestaande kozijn?',
      answer:
        'Ja, als het kozijn nog van goede kwaliteit is. Is dat niet zo, dan maken we de deur samen met een nieuw kozijn.',
    },
  ],
  garagedeur: [
    {
      question: 'Welke garagedeuren maken jullie?',
      answer: 'We maken openslaande houten garagedeuren, op maat voor de opening van uw garage.',
    },
    {
      question: 'Kan er een loopdeur in de garagedeur?',
      answer: 'Ja. Met een loopdeur gaat u naar binnen zonder de hele garagedeur te openen.',
    },
    {
      question: 'Kan de garagedeur elektrisch bediend worden?',
      answer: 'Elektrische bediening leveren we zelf niet, maar we kunnen het wel voor u regelen.',
    },
    {
      question: 'Kan er glas in de garagedeur?',
      answer: 'Ja. Glasopeningen met HR++ of triple glas brengen daglicht in de garage.',
    },
  ],
  binnendeur: [
    {
      question: 'Stomp of opdek?',
      answer:
        'We maken beide. Een stompe deur valt helemaal in het kozijn. Een opdekdeur valt met een sponning over het kozijn heen. Het kozijn stemmen we af op het type deur.',
    },
    {
      question: 'Welk glas kan in een binnendeur?',
      answer: 'U kiest helder, mat of decoratief glas, of een dichte deur zonder glas.',
    },
    {
      question: 'Maken jullie ook dubbele binnendeuren?',
      answer: 'Ja. Voor een woning in Heerenveen maakten we bijvoorbeeld dubbele witte binnendeuren met glas.',
    },
  ],
  schuifpui: [
    {
      question: 'Welke uitvoeringen zijn er?',
      answer:
        'We maken schuifpuien in een 2-, 3- of 4-delige uitvoering, afgestemd op de gevelopening en de gewenste doorgang.',
    },
    {
      question: 'Wat voor schuifpui maken jullie?',
      answer:
        'We maken houten hefschuifpuien. Als u de greep omzet, komt de schuivende vleugel iets omhoog en schuift hij licht over de rail. Gesloten zakt hij terug in de afdichting.',
    },
    {
      question: 'Kan mijn oude schuifpui vervangen worden?',
      answer:
        'Ja. We maken de nieuwe schuifpui precies op maat voor de bestaande opening, zodat hij past op de plek van de oude pui. Soms zijn kleine aanpassingen nodig.',
    },
    {
      question: 'Wat bepaalt de prijs van een houten schuifpui?',
      answer:
        'De prijs hangt af van het formaat, de uitvoering, het glas, de afwerking en het beslag. Stuur ons de maten of een tekening, dan maken we een offerte op maat.',
    },
  ],
  vouwwand: [
    {
      question: 'Kan een vouwwand met een loopdeur?',
      answer:
        'Ja. Eén van de panelen kan een loopdeur zijn. Zo hoeft u niet steeds de hele vouwwand te openen.',
    },
    {
      question: 'Vouwwand of schuifpui: wat past beter?',
      answer:
        'Bij een vouwwand vouwen de panelen opzij, waardoor bijna de hele opening vrij komt. Bij een schuifpui schuiven de delen langs elkaar en blijft een deel van de opening dicht.',
    },
    {
      question: 'Hoeveel panelen heeft een vouwwand?',
      answer:
        'Het aantal panelen stemmen we af op de breedte van de gevelopening en hoe u de vouwwand wilt gebruiken.',
    },
  ],
  beglazing: [
    {
      question: 'Kan ik alleen nieuw glas bestellen?',
      answer:
        'Ja. U kunt nieuw glas bestellen voor uw bestaande houten kozijn, zonder dat u een nieuw kozijn nodig heeft.',
    },
    {
      question: 'Past triple glas in mijn bestaande kozijn?',
      answer:
        'Niet altijd. Oudere kozijnen zijn vaak dunner dan kozijnen van nu, waardoor triple glas niet past. In een nieuw kozijn kan het wel. We bekijken per kozijn wat mogelijk is.',
    },
    {
      question: 'Wat is het verschil tussen HR++ en triple glas?',
      answer:
        'HR++ glas bestaat uit twee glasbladen, triple glas uit drie. Triple glas is daardoor dikker en zwaarder, en daarom niet in elk kozijn te plaatsen.',
    },
  ],
};

export const getProductFaqs = (key: ProductKey): FaqItem[] => [...faqsByProduct[key], placementFaq];

/** Extra algemene vragen bovenaan de FAQ op /kozijnen/, naast de gedeelde vragen. */
export const kozijnenGeneralFaqs: FaqItem[] = [
  {
    question: 'Welke houtsoort gebruiken jullie voor kozijnen?',
    answer: 'Voor buitenkozijnen gebruiken we mahonie, voor binnenkozijnen meranti.',
  },
  {
    question: 'Hoe onderhoud ik houten kozijnen?',
    answer:
      'Maak uw houten kozijnen elk jaar goed schoon. Dat is het beste onderhoud, en zo gaan ze lang mee.',
  },
];
