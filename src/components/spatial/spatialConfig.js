import heroImg from '../../assets/images/hero_workspace_clean_1796724570235.jpg';
import swipeImg from '../../assets/images/project_swiperide_showcase_1796723907065.jpg';
import urbanImg from '../../assets/images/urbanserve_showcase_v2_1796884789098.jpg';
import archImg from '../../assets/images/project_abstract_layers_1796724326180.jpg';
import mangaImg from '../../assets/images/ao_ashi_manga_collection_1796725699743.jpg';
import contactImg from '../../assets/images/contact_welcome_desk_1796724325050.jpg';

export const SPATIAL_CHAPTERS = [
  {
    id: 'overture',
    roman: 'I',
    index: '01',
    title: 'Overture',
    subtitle: 'AI-Native Full-Stack Craft',
    meta: 'Kottayam · BCA 2026',
    tone: 'dark',
    cameraZ: 7.4,
    worldZ: 0,
    previewImage: heroImg,
    previewCaption: 'Studio Workstation · Alfin Sebastian',
  },
  {
    id: 'swiperide',
    roman: 'II',
    index: '02',
    title: 'SwipeRide',
    subtitle: 'Hybrid Night Mobility & Telemetry',
    meta: 'MERN · Socket.io · S3',
    tone: 'dark',
    cameraZ: -92,
    worldZ: -110,
    previewImage: swipeImg,
    previewCaption: 'Concept Showcase · Hybrid Ride-Matching',
  },
  {
    id: 'urbanserve',
    roman: 'III',
    index: '03',
    title: 'UrbanServe',
    subtitle: 'Warm Paper Atrium & 3NF Constellation',
    meta: 'PHP 8 · 11-Table MySQL',
    tone: 'light',
    cameraZ: -222,
    worldZ: -240,
    previewImage: urbanImg,
    previewCaption: 'Concept Showcase · Local Service Marketplace',
  },
  {
    id: 'architecture',
    roman: 'IV',
    index: '04',
    title: 'Systems & Stack',
    subtitle: 'Exploded 7-Layer Spatial Cross-Section',
    meta: '7 Layers · 6 Domains',
    tone: 'dark',
    cameraZ: -352,
    worldZ: -370,
    previewImage: archImg,
    previewCaption: '7-Layer Architecture Cross-Section',
  },
  {
    id: 'archive',
    roman: 'V',
    index: '05',
    title: 'Archive & Pitch',
    subtitle: '2020–2026, Credentials & Ao Ashi Vision',
    meta: '7 Certs · Tactical Pitch',
    tone: 'light',
    cameraZ: -482,
    worldZ: -500,
    previewImage: mangaImg,
    previewCaption: 'Tactical Sports Manga & Field Craft',
  },
  {
    id: 'dispatch',
    roman: 'VI',
    index: '06',
    title: 'Colophon',
    subtitle: 'Direct Opportunity Dispatch',
    meta: 'FormSubmit · Resume',
    tone: 'dark',
    cameraZ: -602,
    worldZ: -620,
    previewImage: contactImg,
    previewCaption: 'Studio Dispatch Desk · Open to Work',
  },
];

export function getChapterById(id) {
  return SPATIAL_CHAPTERS.find((c) => c.id === id) || SPATIAL_CHAPTERS[0];
}
