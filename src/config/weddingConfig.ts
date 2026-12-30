/**
 * લગ્ન આમંત્રણની બધી વિગતો અહીંથી સરળતાથી બદલી શકાય છે.
 * (All wedding details, couple names, dates, venues, and image URLs can be edited here.)
 */

export interface WeddingEvent {
  id: string;
  orderLabel: string;
  title: string;
  subtitle: string;
  date: string;
  day: string;
  time: string;
  venue: string;
  address: string;
  attireNote?: string;
  mapsUrl?: string;
  /** ISO-like local date strings (YYYY-MM-DDTHH:mm:ss) for Google Calendar & .ics export */
  startISO: string;
  endISO: string;
  imageUrl?: string;
  imageAlt?: string;
  videoUrl?: string;
  accentStyle: 'mehendi' | 'mandap' | 'bhojan' | 'jaan' | 'sangeet' | 'vivah' | 'reception';
}

export const WEDDING_CONFIG = {
  blessing: '॥ શ્રી ગણેશાય નમઃ ॥',
  heroBlessing: '॥ જય શ્રી ચામુંડા માં ॥',
  coverTopBlessing: 'જય શ્રી ચામુંડા માં',
  coverBottomBlessing: 'જય વિશ્વકર્મા દાદા',
  openingTapPrompt: 'આમંત્રણ ખોલવા અહીં ટચ કરો',
  openingPullHint: 'રિબિન ખેંચો →',
  openingPullSubHint: 'રિબિન ખેંચીને આમંત્રણ ખોલો',
  scrollHint: 'નીચે સ્ક્રોલ કરો',
  weddingHeaderLabel: 'શુભ લગ્નોત્સવ',
  weddingDateSummary: '૧૧ માર્ચ, ૨૦૨૭',
  weddingCitySummary: 'સુરત, ગુજરાત',
  guestSalutation: 'સ્નેહી સ્વજનશ્રી, .....................',

  couple: {
    groomFirstName: 'ગૌરાંગ',
    brideFirstName: 'પ્રિયા',
    connector: 'સંગ',
    groomFullName: 'ચિ. ગૌરાંગ',
    brideFullName: 'ચિ.પ્રિયા',
    groomParents: 'અ. સૌ. ભાનુબેન તથા શ્રી વિનુભાઈ બાલાભાઈ રાઠોડ ના સુપુત્ર',
    brideParents: 'શ્રી ------------------- સુપુત્રી',
    playfulPopText: 'અત્યારે નહીં!!!',
    playfulSubNote: 'પહેલા શુભ મુહૂર્ત તો આવવા દો...',
    invitationMessage: 'અમારા શુભ લગ્ન પ્રસંગે આપ સૌને સ્નેહભર્યું આમંત્રણ છે.',
    invitationSubMessage:
      'સહર્ષ ખુશાલી સાથ જાણવાનું કે અમારા કુળદેવ ચામુંડા માતાજી ની અસીમ કૃપા તથા પરિવારના વડીલોના આશીર્વાદ અને આપ સૌના સ્નેહપૂર્ણ સાથ સાથે અમારા નવા જીવનની શુભ શરૂઆત કરવા જઈ રહ્યા છીએ.',
  },

  /**
   * કસ્ટમ ઈમેજ બદલવી હોય તો નીચેના URL બદલી દો.
   * (Replace with your own PNG/JPG URLs anytime; leave empty string to use the built-in SVG placeholder.)
   */
  media: {
    coverBrocadeBgUrl: '/src/assets/images/soft_champagne_brocade_bg_1798610516521.jpg',
    coverGanpati3dUrl: '/src/assets/images/ganpati_cover_3d_cutout.png',
    coverGanpati3dAlt: 'શ્રી ગણેશજી (ગણપતિ દાદા) — 3D શાહી છબી',
    chamundaMaaImageUrl: '/src/assets/images/chamunda_maa_3d_cutout.png',
    chamundaMaaImageAlt: 'શ્રી ચામુંડા માતા — 3D શાહી છબી',
    coverGaneshaMandalaUrl: '/src/assets/images/ganpati_cover_3d_cutout.png',
    ganeshaImageUrl: '/src/assets/images/ganpati_cover_3d_cutout.png',
    ganeshaImageAlt: 'શ્રી ગણેશજી (ગણપતિ દાદા) — 3D શાહી છબી',
    heroBannerUrl: '/src/assets/images/wedding_hero_banner_1798607052577.jpg',
    heroBannerAlt: 'સફેદ મોગરા અને રેશમી પડદાઓથી સજેલો પરંપરાગત લગ્ન મંડપ અને હવેલી',
    /** Set a custom transparent PNG URL here to replace the built-in SVG wedding ring */
    customRingPngUrl: '',
    /** Left groom hand image (3D royal render, transparent cutout PNG) */
    groomHandImageUrl: '/src/assets/images/hands_groom_3d_left_cutout.png',
    groomHandImageAlt: 'વરરાજાનો 3D હાથ',
    /** Right bride hand image (3D royal mehendi hand, transparent cutout PNG) */
    brideHandImageUrl: '/src/assets/images/hands_bride_3d_right_cutout.png',
    brideHandImageAlt: 'કન્યાનો મહેંદીથી સજેલો 3D હાથ',
    /** Custom royal 3D likeness portraits (transparent cutout PNGs) for the couple reveal cards */
    groomPortraitUrl: '/src/assets/images/groom_safo_3d_cutout.png',
    groomPortraitAlt: 'શાહી સાફામાં સજ્જ વરરાજા ચિ. ગૌરાંગની 3D છબી',
    bridePortraitUrl: '/src/assets/images/bride_avatar_3d_cutout.png',
    bridePortraitAlt: 'કન્યા ચિ. સૌ. પ્રિયાની 3D શાહી છબી',
    venueImageUrl: '/src/assets/images/event_mandap_venue_1798607054430.jpg',
    venueImageAlt: 'શ્રી રાજમહલ હેરિટેજ ગાર્ડન અને લગ્ન મંડપ',
  },

  sectionTitles: {
    revealEyebrow: 'વર-વધૂ પરિચય',
    timelineEyebrow: 'શુભ કાર્યક્રમ રૂપરેખા',
    timelineHeading: 'લગ્નના શુભ પ્રસંગો',
    timelineSubheading:
      'સ્નેહ, સંગીત અને પરંપરાના સંગમ સાથે ઉજવાતા માંગલિક પ્રસંગોમાં આપ સૌનું હાર્દિક સ્વાગત છે.',
    venueEyebrow: 'શુભ સ્થળ',
    venueHeading: 'લગ્ન સ્થળ અને દિશા નિર્દેશ',
  },

  events: [
    {
      id: 'sangeet',
      orderLabel: 'પ્રથમ પ્રસંગ',
      title: 'સંગીત સંધ્યા',
      subtitle: 'સુર, તાલ અને ગરબાની ઝળહળતી સાંજ',
      date: '૧૦ માર્ચ, ૨૦૨૭',
      day: 'બુધવાર',
      time: 'સાંજે ૦૯:૩૦ વાગ્યે',
      venue: 'શુભમ એવન્યુ-A',
      address: 'નંદ બંગલોઝ પાસે, ઉપલી કોલોની, મોટા વરાછા, સુરત – ૩૯૪૧૦૧',
      mapsUrl: 'https://maps.app.goo.gl/1wXCvtEGqD8Pbfna6?g_st=atm',
      startISO: '2027-03-10T21:30:00',
      endISO: '2027-03-10T23:59:00',
      videoUrl: '/assets/videos/sangeet_garba_loop.mp4',
      imageUrl: '/assets/videos/sangeet_garba_poster.jpg',
      imageAlt: 'ઝળહળતા દીવડા અને રોશની વચ્ચે ગરબા રમતા મહેમાનો — સંગીત સંધ્યા',
      accentStyle: 'sangeet',
    },
    {
      id: 'mandap-muhurat',
      orderLabel: 'દ્વિતીય પ્રસંગ',
      title: 'મંડપ મુહૂર્ત',
      subtitle: 'શુભ મુહૂર્ત અને મંગલ વિધિનો પ્રારંભ',
      date: '૧૧ માર્ચ, ૨૦૨૭',
      day: 'ગુરુવાર',
      time: 'સવારે ૦૬:૩૦ વાગ્યે',
      venue: 'શુભમ એવન્યુ-A',
      address: 'નંદ બંગલોઝ પાસે, ઉપલી કોલોની, મોટા વરાછા, સુરત – ૩૯૪૧૦૧',
      mapsUrl: 'https://maps.app.goo.gl/1wXCvtEGqD8Pbfna6?g_st=atm',
      startISO: '2027-03-11T06:30:00',
      endISO: '2027-03-11T08:30:00',
      imageUrl: '/assets/images/mandap_muhurat_ceremony.jpg',
      imageAlt: 'ફૂલોથી સજેલો માંગલિક મંડપ, કળશ, દીવડો અને સવારનો સોનેરી તડકો — મંડપ મુહૂર્ત',
      accentStyle: 'mandap',
    },
    {
      id: 'bhojan-samarambh',
      orderLabel: 'તૃતીય પ્રસંગ',
      title: 'ભોજન સમારંભ',
      subtitle: 'સ્નેહભોજન અને આનંદમય મિલન',
      date: '૧૧ માર્ચ, ૨૦૨૭',
      day: 'ગુરુવાર',
      time: 'બપોરે ૧૧:૩૦ વાગ્યે',
      venue: 'શુભમ એવન્યુ-A',
      address: 'નંદ બંગલોઝ પાસે, ઉપલી કોલોની, મોટા વરાછા, સુરત – ૩૯૪૧૦૧',
      mapsUrl: 'https://maps.app.goo.gl/1wXCvtEGqD8Pbfna6?g_st=atm',
      startISO: '2027-03-11T11:30:00',
      endISO: '2027-03-11T14:30:00',
      imageUrl: '/assets/images/gujarati_wedding_feast.jpg',
      imageAlt: 'કાંસાની થાળી, પરંપરાગત ગુજરાતી વ્યંજનો અને ફૂલોની સજાવટ — ભોજન સમારંભ',
      accentStyle: 'bhojan',
    },
    {
      id: 'jaan-prasthan',
      orderLabel: 'ચતુર્થ પ્રસંગ',
      title: 'જાન પ્રસ્થાન',
      subtitle: 'ઢોલ-નગારા અને વાજતેગાજતે જાનનું શુભ પ્રસ્થાન',
      date: '૧૧ માર્ચ, ૨૦૨૭',
      day: 'ગુરુવાર',
      time: 'બપોરે ૦૩:૩૦ વાગ્યે',
      venue: 'શુભમ એવન્યુ-A',
      address: 'નંદ બંગલોઝ પાસે, ઉપલી કોલોની, મોટા વરાછા, સુરત – ૩૯૪૧૦૧',
      mapsUrl: 'https://maps.app.goo.gl/1wXCvtEGqD8Pbfna6?g_st=atm',
      startISO: '2027-03-11T15:30:00',
      endISO: '2027-03-11T17:30:00',
      imageUrl: '/assets/images/gujarati_jaan_baraat.jpg',
      imageAlt: 'શણગારેલી ઘોડી, ઢોલ-નગારા અને પુષ્પવર્ષા સાથે જાન પ્રસ્થાન',
      accentStyle: 'jaan',
    },
    {
      id: 'vivah',
      orderLabel: 'મુખ્ય પ્રસંગ',
      title: 'શુભ લગ્ન / હસ્તમેળાપ',
      subtitle: 'સપ્તપદીના પવિત્ર વચનો અને શુભ આશીર્વાદ',
      date: '૧૧ માર્ચ, ૨૦૨૭',
      day: 'ગુરુવાર',
      time: 'સાંજે ૦૫:૧૫ વાગ્યે (હસ્તમેળાપ: ૦૬:૪૫ વાગ્યે)',
      venue: 'Shukan Party Plot (શુકન પાર્ટી પ્લોટ)',
      address: 'સુરત, ગુજરાત',
      mapsUrl: 'https://maps.app.goo.gl/UTSkqQT2czXP7p11A?g_st=atm',
      startISO: '2027-03-11T17:15:00',
      endISO: '2027-03-11T20:00:00',
      imageUrl: '/src/assets/images/event_mandap_venue_1798607054430.jpg',
      imageAlt: 'ફૂલોથી સજેલો મુખ્ય લગ્ન મંડપ',
      accentStyle: 'vivah',
    },
  ] satisfies WeddingEvent[],

  venue: {
    name: 'Shukan Party Plot (શુકન પાર્ટી પ્લોટ)',
    addressLine1: 'બ્રહ્માંડ રોડ, નાની વેડ, ડભોલી,',
    addressLine2: 'સુરત, ગુજરાત – ૩૯૫૦૦૭',
    landmark: 'બ્રહ્માંડ રેસીડેન્સી પાસે,પ્રમુખ દર્શન સોસાયટી, સુરત',
    parkingNote: 'મહેમાનો માટે પાર્કિંગની સુવિધા ઉપલબ્ધ છે.',
    googleMapsUrl:
      'https://maps.app.goo.gl/UTSkqQT2czXP7p11A?g_st=atm',
  },

  actions: {
    mapsButton: 'લોકેશન જુઓ (Google Maps)',
    calendarButton: 'કેલેન્ડરમાં સેવ કરો',
    whatsappButton: 'WhatsApp પર શેર કરો',
    saveSingleEvent: 'કેલેન્ડરમાં ઉમેરો',
    googleCalendarOption: 'Google કેલેન્ડરમાં ખોલો',
    icsDownloadOption: 'કેલેન્ડર ફાઈલ ડાઉનલોડ કરો (.ics)',
    copyLinkOption: 'આમંત્રણ લિંક કોપી કરો',
    copiedFeedback: 'લિંક કોપી થઈ ગઈ છે',
    closeLabel: 'બંધ કરો',
  },

  calendarMain: {
    title: 'ગૌરાંગ સંગ પ્રિયા — શુભ લગ્ન (હસ્તમેળાપ)',
    description:
      '॥ શ્રી ગણેશાય નમઃ ॥ ગૌરાંગ અને પ્રિયાના શુભ લગ્ન પ્રસંગે આપ સૌને સ્નેહભર્યું આમંત્રણ છે. તારીખ: ૧૧ માર્ચ, ૨૦૨૭. સ્થળ: રાજમહલ હેરિટેજ ગાર્ડન એન્ડ પેલેસ, વેસુ, ડુમસ રોડ, સુરત.',
    location: 'Shukan Party Plot (શુકન પાર્ટી પ્લોટ),બ્રહ્માંડ રોડ,બ્રહ્માંડ રેસીડેન્સી પાસે, નાની વેડ,પ્રમુખ દર્શન સોસાયટી, ડભોલી, સુરત, ગુજરાત',
    startISO: '2027-03-11T09:15:00',
    endISO: '2027-03-11T12:30:00',
  },

  hosts: {
    waitingMessage: 'આપના શુભ આગમનની પ્રતીક્ષામાં',
    label: 'સ્નેહાધીન',
    families: 'રાઠોડ પરિવાર',
    contactNote: 'સંપર્ક: +91 9142 14046 · +91 96649 08345',
    copyright: 'સ્નેહ અને આશીર્વાદ સાથે બનાવેલું ડિજિટલ લગ્ન આમંત્રણ',
  },
} as const;

export function buildWhatsAppShareUrl(pageUrl: string): string {
  const { blessing, couple, weddingDateSummary, venue } = WEDDING_CONFIG;
  const message = [
    blessing,
    '',
    `${couple.groomFirstName} ${couple.connector} ${couple.brideFirstName}ના શુભ લગ્ન પ્રસંગે આપ સૌને સ્નેહભર્યું આમંત્રણ છે.`,
    '',
    `તારીખ: ${weddingDateSummary}`,
    `સ્થળ: ${venue.name}, ${venue.addressLine1}, સુરત`,
    '',
    `આમંત્રણ જોવા માટે નીચેની લિંક ખોલો:`,
    pageUrl,
  ].join('\n');

  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}
