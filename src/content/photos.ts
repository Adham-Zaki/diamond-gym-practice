import { photoRegistrySchema } from "./schemas";
import { parseContent } from "@/lib/content/parse";

/**
 * Photo registry: one entry per real Diamond Gym photograph (masters in assets/photos/).
 *
 * To add a photo:
 *  1. Export it as JPEG (>= 1600px long edge; >= 2400px for hero candidates).
 *  2. Save it as assets/photos/<collection>/<id>.jpg (kebab-case id).
 *  3. Add one entry below with the SAME id (alt text in both languages, focal point).
 *  4. Run `pnpm images` (also runs before dev/build/typecheck).
 *
 * ART DIRECTION: gym-floor photos stay in the hero and equipment details; coach portraits support
 * the hero/about story; activity photos are matched to Box, Football and Gymnastics. Five supplied
 * architectural renders are included in the gallery as concepts and visibly labeled as such.
 * Promotional flyers and a tiny duplicate are omitted because they do not work as clean photos.
 *
 * Arabic alt text is a draft and needs native review (P-09).
 */
export const photos = parseContent(
  photoRegistrySchema,
  [
    {
      id: "hero-main",
      collection: "hero",
      alt: {
        en: "Training floor with machines along tall windows and a black turf track",
        ar: "صالة التدريب بأجهزة بجانب نوافذ عالية ومسار أسود",
      },
      focal: { x: 0.45, y: 0.55 },
      gallery: true,
      featured: true,
      order: 1,
    },
    {
      id: "hero-secondary",
      collection: "hero",
      alt: {
        en: "Dumbbell rack and mirrors beside weight machines",
        ar: "حامل الدمبل والمرايا بجانب أجهزة الأوزان",
      },
      focal: { x: 0.5, y: 0.5 },
      gallery: true,
      order: 17,
    },
    {
      id: "hero-detail",
      collection: "hero",
      alt: {
        en: "Diamond Gym logo on a metal mesh wall",
        ar: "شعار دايموند جيم على جدار شبكي معدني",
      },
      focal: { x: 0.33, y: 0.42 },
      gallery: true,
      order: 15,
    },
    {
      id: "about-portrait",
      collection: "about",
      alt: {
        en: "Weight plates stored on a rack beside a concrete column",
        ar: "أقراص أوزان على حامل بجانب عمود خرساني",
      },
      focal: { x: 0.35, y: 0.55 },
      gallery: true,
      order: 16,
    },
    {
      id: "about-landscape",
      collection: "about",
      alt: {
        en: "Chest press machine beside a window",
        ar: "جهاز ضغط الصدر بجانب نافذة",
      },
      focal: { x: 0.45, y: 0.5 },
      gallery: true,
      order: 4,
    },
    {
      id: "about-detail",
      collection: "about",
      alt: {
        en: "Leg curl machine on the training floor",
        ar: "جهاز سحب الرجل في صالة التدريب",
      },
      focal: { x: 0.5, y: 0.45 },
      gallery: true,
      order: 13,
    },
    {
      id: "program-fitness",
      collection: "programs",
      alt: {
        en: "Strength machines in the training hall",
        ar: "أجهزة القوة في قاعة التدريب",
      },
      focal: { x: 0.55, y: 0.5 },
      gallery: true,
      order: 12,
    },
    {
      id: "coach-portrait",
      collection: "coaches",
      alt: {
        en: "Diamond Gym coach standing on the training floor",
        ar: "مدرب من دايموند جيم يقف داخل صالة التدريب",
      },
      focal: { x: 0.52, y: 0.34 },
      mobileFocal: { x: 0.52, y: 0.35 },
      gallery: true,
      order: 6,
    },
    {
      id: "coaching-team",
      collection: "coaches",
      alt: {
        en: "Diamond Gym coaching team together in the training hall",
        ar: "فريق مدربي دايموند جيم معًا داخل صالة التدريب",
      },
      focal: { x: 0.5, y: 0.4 },
      mobileFocal: { x: 0.5, y: 0.4 },
      gallery: true,
      order: 9,
    },
    {
      id: "program-box",
      collection: "programs",
      alt: {
        en: "Boxing trainees gathered with their coach inside the gym",
        ar: "متدربو البوكس مع مدربهم داخل الصالة",
      },
      focal: { x: 0.5, y: 0.42 },
      gallery: true,
      order: 2,
    },
    {
      id: "program-football",
      collection: "programs",
      alt: {
        en: "Young football players huddle together on the turf",
        ar: "لاعبو كرة قدم صغار يتجمعون على أرضية الملعب",
      },
      focal: { x: 0.5, y: 0.43 },
      gallery: true,
      order: 7,
    },
    {
      id: "program-gymnastics",
      collection: "programs",
      alt: {
        en: "A young gymnast reaches upward during practice",
        ar: "لاعبة جمباز صغيرة تمد ذراعيها إلى أعلى أثناء التمرين",
      },
      focal: { x: 0.5, y: 0.3 },
      gallery: true,
      order: 10,
    },
    {
      id: "render-training-floor",
      collection: "renders",
      alt: {
        en: "Concept render of a planned Diamond Gym training floor",
        ar: "تصميم تصوري لصالة التدريب المقترحة في دايموند جيم",
      },
      caption: {
        en: "Concept render — planned training floor, not a photograph of the current gym.",
        ar: "تصميم تصوري لصالة التدريب المقترحة، وليس صورة فوتوغرافية للصالة الحالية.",
      },
      focal: { x: 0.5, y: 0.52 },
      gallery: true,
      order: 3,
    },
    {
      id: "render-reception-lounge",
      collection: "renders",
      alt: {
        en: "Concept render of the planned Diamond Gym reception lounge",
        ar: "تصميم تصوري لمنطقة الاستقبال المقترحة في دايموند جيم",
      },
      caption: {
        en: "Concept render — reception lounge proposal, not a photograph of the current gym.",
        ar: "تصميم تصوري لمنطقة الاستقبال المقترحة، وليس صورة فوتوغرافية للصالة الحالية.",
      },
      focal: { x: 0.5, y: 0.5 },
      gallery: true,
      order: 5,
    },
    {
      id: "render-locker-room",
      collection: "renders",
      alt: {
        en: "Concept render of the planned Diamond Gym locker room",
        ar: "تصميم تصوري لغرفة تبديل الملابس المقترحة في دايموند جيم",
      },
      caption: {
        en: "Concept render — proposed locker room, not a photograph of the current gym.",
        ar: "تصميم تصوري لغرفة تبديل الملابس المقترحة، وليس صورة فوتوغرافية للصالة الحالية.",
      },
      focal: { x: 0.5, y: 0.5 },
      gallery: true,
      order: 8,
    },
    {
      id: "render-locker-entry",
      collection: "renders",
      alt: {
        en: "Concept render of the planned locker room entrance",
        ar: "تصميم تصوري لمدخل غرفة تبديل الملابس المقترح",
      },
      caption: {
        en: "Concept render — proposed locker room entrance, not a photograph of the current gym.",
        ar: "تصميم تصوري لمدخل غرفة تبديل الملابس المقترح، وليس صورة فوتوغرافية للصالة الحالية.",
      },
      focal: { x: 0.5, y: 0.5 },
      gallery: true,
      order: 11,
    },
    {
      id: "render-reception-desk",
      collection: "renders",
      alt: {
        en: "Concept render of the planned Diamond Gym reception desk",
        ar: "تصميم تصوري لمكتب الاستقبال المقترح في دايموند جيم",
      },
      caption: {
        en: "Concept render — reception desk proposal, not a photograph of the current gym.",
        ar: "تصميم تصوري لمكتب الاستقبال المقترح، وليس صورة فوتوغرافية للصالة الحالية.",
      },
      focal: { x: 0.5, y: 0.55 },
      gallery: true,
      order: 14,
    },
  ],
  "src/content/photos.ts",
);
