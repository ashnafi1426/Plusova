import { PrismaClient, Industry, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

/**
 * Safe to run on a live database: it only adds starter content that is missing.
 * It never deletes or overwrites anything edited in the admin area.
 */
export async function main(): Promise<void> {
  const ownerEmail = process.env.SEED_OWNER_EMAIL ?? "owner@keydigital.et";
  const ownerPassword = process.env.SEED_OWNER_PASSWORD ?? "ChangeMe123!";
  const passwordHash = await bcrypt.hash(ownerPassword, 12);

  await prisma.user.upsert({
    where: { email: ownerEmail },
    update: {},
    create: {
      email: ownerEmail,
      name: "Key Digital Owner",
      passwordHash,
      role: Role.OWNER,
      isActive: true,
    },
  });

  const settingsData = {
    companyName: "Key Digital Marketing",
    tagline: "Give Ethiopian businesses world-class content and digital presence.",
    aboutShort:
      "KEY Digital Marketing was built with one vision: give Ethiopian businesses the same world-class content and digital presence that global brands enjoy.",
    phonePrimary: "+251 939 052 226",
    phoneSecondary: "+251 906 451 506",
    email: "hello@keydigital.et",
    whatsappNumber: "+251939052226",
    telegramHandle: "@keydigitalmarking",
    address: "Ethiopia",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.556!2d38.789!3d8.997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOMKwNTknNDkuMiJOIDM4wrA0NycyMC40IkU!5e0!3m2!1sen!2set!4v1700000000000",
    openingHours: [
      { days: "Monday - Friday", hours: "8:30 AM - 6:00 PM" },
      { days: "Saturday", hours: "9:00 AM - 2:00 PM" },
    ],
    facebookUrl: "https://facebook.com/keydigitalmarking",
    tiktokUrl: "https://www.tiktok.com/@keydigitalmarking",
    instagramUrl: "https://instagram.com/keydigitalmarking",
    defaultOgImageUrl: "/uploads/site/default-og.jpg",
    aboutImageUrl: "/uploads/site/about-studio.jpg",
    proofStats: [
      { label: "Brands Elevated", value: "50", suffix: "+" },
      { label: "Videos Produced", value: "200", suffix: "+" },
      { label: "Views Generated", value: "5", suffix: "M+" },
      { label: "Years of Excellence", value: "3", suffix: "+" },
    ],
  };

  await prisma.siteSettings.upsert({
    where: { id: "singleton" },
    update: {},
    create: {
      id: "singleton",
      ...settingsData,
    },
  });

  const servicesData = [
    {
      slug: "commercial-and-brand-video",
      name: "Commercial & Brand Video",
      shortDescription:
        "Cinematic-grade video production for Ethiopian brands. From concept to camera — we capture stories that resonate and convert.",
      description:
        "Cinematic-grade video production for Ethiopian brands. From concept to camera — we capture stories that resonate and convert. Ideal for 4K production, brand films, and product shoots.",
      includedItems: ["4K Production", "Brand Films", "Product Shoots"],
      audience: "Ethiopian brands looking for cinematic brand films and product shoots.",
      startingPrice: null,
      iconName: "Video",
      imageUrl: "/uploads/services/commercial-video.jpg",
      faq: [
        {
          question: "What does Commercial & Brand Video include?",
          answer: "Concept development, 4K filming, brand storytelling, and product-focused shoots.",
        },
        {
          question: "Do you bring lighting and camera equipment?",
          answer: "Yes, we handle full camera, lighting, and audio production.",
        },
      ],
      sortOrder: 1,
      isPublished: true,
    },
    {
      slug: "on-location-filming",
      name: "On-Location Filming",
      shortDescription:
        "We go where the story is. Dynamic on-location shoots that bring your brand to life in real environments.",
      description:
        "We go where the story is. Dynamic on-location shoots that bring your brand to life in real environments — covering on-location business shoots, sports, and live events.",
      includedItems: ["On-Location", "Sports", "Events"],
      audience: "Businesses, events, and sports brands that need dynamic on-site coverage.",
      startingPrice: null,
      iconName: "Video",
      imageUrl: "/uploads/services/on-location-filming.jpg",
      faq: [
        {
          question: "Do you travel to our shop or event venue?",
          answer: "Yes, we film directly on location where your customers and team are.",
        },
      ],
      sortOrder: 2,
      isPublished: true,
    },
    {
      slug: "social-media-management",
      name: "Social Media Management",
      shortDescription:
        "Full-service management of your social presence — consistent posting, community building, and growth analytics.",
      description:
        "Full-service management of your social presence — consistent posting, community building, and growth analytics across TikTok and Instagram.",
      includedItems: ["TikTok", "Instagram", "Strategy"],
      audience: "Brands that want consistent posting, community building, and measurable social growth.",
      startingPrice: null,
      iconName: "Share2",
      imageUrl: "/uploads/services/social-media-management.jpg",
      faq: [
        {
          question: "Which platforms do you manage?",
          answer: "We focus on TikTok, Instagram, and platform-specific growth strategy.",
        },
      ],
      sortOrder: 3,
      isPublished: true,
    },
    {
      slug: "gimbal-and-stabilized-video",
      name: "Gimbal & Stabilized Video",
      shortDescription:
        "Buttery-smooth, professional stabilized footage using state-of-the-art gimbal technology for cinematic results.",
      description:
        "Buttery-smooth, professional stabilized footage using state-of-the-art gimbal technology for cinematic results.",
      includedItems: ["Gimbal", "Smooth Motion", "Cinematic"],
      audience: "Brands wanting smooth, cinematic motion shots for products, spaces, and promos.",
      startingPrice: null,
      iconName: "Video",
      imageUrl: "/uploads/services/gimbal-stabilized-video.jpg",
      faq: [
        {
          question: "Why use gimbal stabilization?",
          answer: "It delivers smooth, cinematic movement for walkthroughs, fashion, and commercial promos.",
        },
      ],
      sortOrder: 4,
      isPublished: true,
    },
    {
      slug: "video-editing-and-post-production",
      name: "Video Editing & Post-Production",
      shortDescription:
        "Premium editing, color grading, and motion graphics that transform raw footage into scroll-stopping content.",
      description:
        "Premium editing, color grading, and motion graphics that transform raw footage into scroll-stopping content.",
      includedItems: ["Color Grading", "Motion Graphics", "Sound Design"],
      audience: "Brands and creators who want raw footage turned into scroll-stopping Reels and TikToks.",
      startingPrice: null,
      iconName: "Palette",
      imageUrl: "/uploads/services/video-editing-post.jpg",
      faq: [
        {
          question: "What is included in post-production?",
          answer: "Pacing, color grading, motion graphics, and sound design tailored for social feeds.",
        },
      ],
      sortOrder: 5,
      isPublished: true,
    },
    {
      slug: "full-package",
      name: "Full Package",
      shortDescription:
        "Everything — production, editing, management, and strategy. One agency. Zero compromise.",
      description:
        "Everything — production, editing, management, and strategy. One agency. Zero compromise.",
      includedItems: ["Production", "Editing", "Management", "Strategy"],
      audience: "Ambitious Ethiopian businesses ready for an all-in-one creative and growth partner.",
      startingPrice: null,
      iconName: "TrendingUp",
      imageUrl: "/uploads/site/about-studio.jpg",
      faq: [
        {
          question: "What is in the Full Package?",
          answer: "Complete video production, post-production editing, social media management, and growth strategy.",
        },
      ],
      sortOrder: 6,
      isPublished: true,
    },
  ];

  const serviceBySlug = new Map<string, string>();
  for (const s of servicesData) {
    const record = await prisma.service.upsert({
      where: { slug: s.slug },
      update: {},
      create: s,
    });
    serviceBySlug.set(s.slug, record.id);
  }

  const projectsData = [
    {
      slug: "brand-story-local-business-campaign",
      title: "Brand Story — Content Production",
      clientName: "Local Business Campaign",
      industry: Industry.RETAIL,
      summary:
        "A cinematic brand story crafted to capture the essence of an Ethiopian local business. Shot and edited to drive maximum social media engagement on TikTok and Reels.",
      problem:
        "Local Ethiopian businesses needed cinematic vertical storytelling that stands out in fast-moving TikTok and Instagram feeds.",
      solution:
        "Shot on location and edited in 9:16 vertical format with strategic engagement hooks for TikTok and Instagram Reels.",
      videoUrl: "/uploads/projects/brand-story-video.mp4",
      videoPublicId: "local:projects/brand-story-video.mp4",
      posterUrl: "/uploads/projects/bini-hair-poster.png",
      galleryUrls: ["/uploads/projects/bini-hair-poster.png"],
      clientQuote: null,
      clientPermission: true,
      isPublished: true,
      isFeatured: true,
      sortOrder: 1,
      publishedAt: new Date("2026-01-15T10:00:00Z"),
      serviceSlugs: ["commercial-and-brand-video", "on-location-filming"],
      results: [
        { label: "Format", value: "9:16", sortOrder: 1 },
        { label: "Platform", value: "TikTok", sortOrder: 2 },
        { label: "Focus", value: "Brand Story", sortOrder: 3 },
      ],
    },
    {
      slug: "product-showcase-social-media-campaign",
      title: "Product Showcase — Video Editing",
      clientName: "Social Media Campaign",
      industry: Industry.BEAUTY,
      summary:
        "High-impact product video with premium post-production. Designed for viral potential on Instagram Reels and TikTok, combining storytelling with strategic engagement hooks.",
      problem:
        "Product posts needed sharper pacing, color grading, and motion hooks to hold attention past the first 3 seconds.",
      solution:
        "Delivered high-impact post-production editing, sound design, and color grading built for Instagram Reels and TikTok.",
      videoUrl: "/uploads/projects/product-showcase-video.mp4",
      videoPublicId: "local:projects/product-showcase-video.mp4",
      posterUrl: "/uploads/projects/4u-cosmetics-poster.png",
      galleryUrls: ["/uploads/projects/4u-cosmetics-poster.png"],
      clientQuote: null,
      clientPermission: true,
      isPublished: true,
      isFeatured: true,
      sortOrder: 2,
      publishedAt: new Date("2026-02-01T10:00:00Z"),
      serviceSlugs: ["video-editing-and-post-production", "commercial-and-brand-video"],
      results: [
        { label: "Format", value: "Reels", sortOrder: 1 },
        { label: "Focus", value: "Product", sortOrder: 2 },
        { label: "Craft", value: "Post-Prod", sortOrder: 3 },
      ],
    },
    {
      slug: "client-growth-brand-campaign",
      title: "Client Growth — Social Media",
      clientName: "Brand Campaign",
      industry: Industry.RETAIL,
      summary:
        "A dynamic social media campaign video built for maximum reach and engagement, showcasing the power of strategic content creation for Ethiopian brands.",
      problem:
        "Brands needed consistent, high-energy TikTok campaigns that turn views into followers and store enquiries.",
      solution:
        "Produced and managed a strategic TikTok and social media video campaign focused on reach and conversion.",
      videoUrl: "/uploads/projects/client-growth-video.mp4",
      videoPublicId: "local:projects/client-growth-video.mp4",
      posterUrl: "/uploads/projects/sari-cosmetics-poster.png",
      galleryUrls: ["/uploads/projects/sari-cosmetics-poster.png"],
      clientQuote: null,
      clientPermission: true,
      isPublished: true,
      isFeatured: true,
      sortOrder: 3,
      publishedAt: new Date("2026-02-20T10:00:00Z"),
      serviceSlugs: ["social-media-management", "full-package"],
      results: [
        { label: "Platform", value: "TikTok", sortOrder: 1 },
        { label: "Goal", value: "Growth", sortOrder: 2 },
        { label: "Type", value: "Campaign", sortOrder: 3 },
      ],
    },
    {
      slug: "bini-hair-and-makeup",
      title: "Bini Hair & Makeup (@makeup_by_bini)",
      clientName: "Bini Hair & Makeup",
      industry: Industry.BEAUTY,
      summary:
        "TikTok and short-form beauty showcase for @makeup_by_bini, highlighting hair and makeup transformations.",
      problem:
        "Needed a consistent, high-trust visual presence on TikTok to attract new bridal and salon clients.",
      solution:
        "Produced vertical transformation Reels and managed social content strategy for @makeup_by_bini.",
      videoUrl: null,
      videoPublicId: null,
      posterUrl: "/uploads/projects/bini-hair-poster.png",
      galleryUrls: ["/uploads/projects/bini-hair-poster.png"],
      clientQuote: null,
      clientPermission: true,
      isPublished: true,
      isFeatured: false,
      sortOrder: 4,
      publishedAt: new Date("2026-03-01T10:00:00Z"),
      serviceSlugs: ["social-media-management", "commercial-and-brand-video"],
      results: [
        { label: "TikTok", value: "@makeup_by_bini", sortOrder: 1 },
        { label: "Category", value: "Beauty", sortOrder: 2 },
      ],
    },
    {
      slug: "4u-cosmetics",
      title: "4U Cosmetics (@4ucosmetics1)",
      clientName: "4U Cosmetics",
      industry: Industry.BEAUTY,
      summary:
        "Product-focused TikTok content and brand storytelling for @4ucosmetics1.",
      problem:
        "Needed engaging product showcase videos to build brand trust and drive customer enquiries.",
      solution:
        "Created crisp vertical product videos and managed ongoing social presence for @4ucosmetics1.",
      videoUrl: null,
      videoPublicId: null,
      posterUrl: "/uploads/projects/4u-cosmetics-poster.png",
      galleryUrls: ["/uploads/projects/4u-cosmetics-poster.png"],
      clientQuote: null,
      clientPermission: true,
      isPublished: true,
      isFeatured: false,
      sortOrder: 5,
      publishedAt: new Date("2026-03-02T10:00:00Z"),
      serviceSlugs: ["commercial-and-brand-video", "video-editing-and-post-production"],
      results: [
        { label: "TikTok", value: "@4ucosmetics1", sortOrder: 1 },
        { label: "Category", value: "Cosmetics", sortOrder: 2 },
      ],
    },
    {
      slug: "sari-cosmetics",
      title: "Sari Cosmetics (@sari.cosmetics0)",
      clientName: "Sari Cosmetics",
      industry: Industry.BEAUTY,
      summary:
        "Social media content and vertical product videos for @sari.cosmetics0.",
      problem:
        "Wanted stronger reach and product visibility on TikTok among local beauty shoppers.",
      solution:
        "Filmed and edited vertical product showcases tailored for @sari.cosmetics0.",
      videoUrl: null,
      videoPublicId: null,
      posterUrl: "/uploads/projects/sari-cosmetics-poster.png",
      galleryUrls: ["/uploads/projects/sari-cosmetics-poster.png"],
      clientQuote: null,
      clientPermission: true,
      isPublished: true,
      isFeatured: false,
      sortOrder: 6,
      publishedAt: new Date("2026-03-03T10:00:00Z"),
      serviceSlugs: ["social-media-management", "video-editing-and-post-production"],
      results: [
        { label: "TikTok", value: "@sari.cosmetics0", sortOrder: 1 },
        { label: "Category", value: "Cosmetics", sortOrder: 2 },
      ],
    },
    {
      slug: "luxora-hair",
      title: "Luxora Hair (@luxora_hair2)",
      clientName: "Luxora Hair",
      industry: Industry.BEAUTY,
      summary:
        "Cinematic vertical hair showcase and TikTok growth campaign for @luxora_hair2.",
      problem:
        "Needed premium visual presentation that reflects product quality and builds buyer confidence.",
      solution:
        "Delivered stabilized 9:16 video production and social media management for @luxora_hair2.",
      videoUrl: null,
      videoPublicId: null,
      posterUrl: "/uploads/projects/luxora-hair-poster.png",
      galleryUrls: ["/uploads/projects/luxora-hair-poster.png"],
      clientQuote: null,
      clientPermission: true,
      isPublished: true,
      isFeatured: false,
      sortOrder: 7,
      publishedAt: new Date("2026-03-04T10:00:00Z"),
      serviceSlugs: ["gimbal-and-stabilized-video", "social-media-management"],
      results: [
        { label: "TikTok", value: "@luxora_hair2", sortOrder: 1 },
        { label: "Category", value: "Hair & Beauty", sortOrder: 2 },
      ],
    },
    {
      slug: "abyssinia-addis",
      title: "Abyssinia Addis (@abyssinia_addis)",
      clientName: "Abyssinia Addis",
      industry: Industry.RETAIL,
      summary:
        "Brand storytelling and TikTok presence for @abyssinia_addis.",
      problem:
        "Needed consistent, high-quality Ethiopian brand content on TikTok.",
      solution:
        "Produced on-location brand videos and social campaigns for @abyssinia_addis.",
      videoUrl: null,
      videoPublicId: null,
      posterUrl: "/uploads/projects/abyssinia-addis-poster.png",
      galleryUrls: ["/uploads/projects/abyssinia-addis-poster.png"],
      clientQuote: null,
      clientPermission: true,
      isPublished: true,
      isFeatured: false,
      sortOrder: 8,
      publishedAt: new Date("2026-03-05T10:00:00Z"),
      serviceSlugs: ["on-location-filming", "full-package"],
      results: [
        { label: "TikTok", value: "@abyssinia_addis", sortOrder: 1 },
        { label: "Category", value: "Brand", sortOrder: 2 },
      ],
    },
    {
      slug: "rhoobot19",
      title: "ሮቦት መንፈሳዊ (@rhoobot19)",
      clientName: "ሮቦት መንፈሳዊ",
      industry: Industry.OTHER,
      summary:
        "TikTok content production and channel growth for @rhoobot19.",
      problem:
        "Needed high-retention video editing and consistent publishing to grow audience reach.",
      solution:
        "Delivered vertical video editing and channel strategy for @rhoobot19.",
      videoUrl: null,
      videoPublicId: null,
      posterUrl: "/uploads/projects/rhoobot19-poster.png",
      galleryUrls: ["/uploads/projects/rhoobot19-poster.png"],
      clientQuote: null,
      clientPermission: true,
      isPublished: true,
      isFeatured: false,
      sortOrder: 9,
      publishedAt: new Date("2026-03-06T10:00:00Z"),
      serviceSlugs: ["video-editing-and-post-production", "social-media-management"],
      results: [
        { label: "TikTok", value: "@rhoobot19", sortOrder: 1 },
        { label: "Platform", value: "TikTok", sortOrder: 2 },
      ],
    },
    {
      slug: "amanmtad3",
      title: "አሜን ልባድ (@amanmtad3)",
      clientName: "አሜን ልባድ",
      industry: Industry.RETAIL,
      summary:
        "Vertical video production and TikTok showcase for @amanmtad3.",
      problem:
        "Wanted engaging short-form videos to reach more customers on TikTok.",
      solution:
        "Filmed and edited vertical content tailored for @amanmtad3.",
      videoUrl: null,
      videoPublicId: null,
      posterUrl: "/uploads/projects/amanmtad3-poster.png",
      galleryUrls: ["/uploads/projects/amanmtad3-poster.png"],
      clientQuote: null,
      clientPermission: true,
      isPublished: true,
      isFeatured: false,
      sortOrder: 10,
      publishedAt: new Date("2026-03-07T10:00:00Z"),
      serviceSlugs: ["commercial-and-brand-video", "on-location-filming"],
      results: [
        { label: "TikTok", value: "@amanmtad3", sortOrder: 1 },
        { label: "Platform", value: "TikTok", sortOrder: 2 },
      ],
    },
  ];

  const projectBySlug = new Map<string, string>();
  for (const p of projectsData) {
    const { serviceSlugs, results, ...projectFields } = p;
    const existing = await prisma.project.findUnique({
      where: { slug: projectFields.slug },
      select: { id: true },
    });
    if (existing) {
      projectBySlug.set(projectFields.slug, existing.id);
      continue;
    }

    const project = await prisma.project.create({ data: projectFields });
    projectBySlug.set(project.slug, project.id);

    await prisma.projectResult.createMany({
      data: results.map((r) => ({ ...r, projectId: project.id })),
    });

    const serviceLinks = serviceSlugs
      .map((slug) => serviceBySlug.get(slug))
      .filter((id): id is string => Boolean(id))
      .map((serviceId) => ({ projectId: project.id, serviceId }));
    if (serviceLinks.length > 0) {
      await prisma.projectService.createMany({ data: serviceLinks });
    }
  }

  const testimonialsData = [
    {
      id: "seed-testimonial-1",
      quote:
        "KEY Digital Marketing helped us build a strong, consistent TikTok presence that brings new bridal and salon clients every week.",
      personName: "Bini",
      role: "Founder",
      businessName: "Bini Hair & Makeup (@makeup_by_bini)",
      photoUrl: "/uploads/projects/bini-hair-poster.png",
      videoUrl: "/uploads/projects/brand-story-video.mp4",
      projectId: projectBySlug.get("bini-hair-and-makeup") ?? null,
      isPublished: true,
      sortOrder: 1,
    },
    {
      id: "seed-testimonial-2",
      quote:
        "High-impact product videos and editing that stand out in the feed and bring real customer enquiries.",
      personName: "4U Cosmetics Team",
      role: "Brand Partner",
      businessName: "4U Cosmetics (@4ucosmetics1)",
      photoUrl: "/uploads/projects/4u-cosmetics-poster.png",
      videoUrl: "/uploads/projects/product-showcase-video.mp4",
      projectId: projectBySlug.get("4u-cosmetics") ?? null,
      isPublished: true,
      sortOrder: 2,
    },
    {
      id: "seed-testimonial-3",
      quote:
        "From on-location filming to final editing and TikTok growth strategy, the KEY team delivers world-class content.",
      personName: "Abyssinia Addis",
      role: "Partner Brand",
      businessName: "Abyssinia Addis (@abyssinia_addis)",
      photoUrl: "/uploads/projects/abyssinia-addis-poster.png",
      videoUrl: "/uploads/projects/client-growth-video.mp4",
      projectId: projectBySlug.get("abyssinia-addis") ?? null,
      isPublished: true,
      sortOrder: 3,
    },
  ];

  for (const t of testimonialsData) {
    await prisma.testimonial.upsert({
      where: { id: t.id },
      update: {},
      create: t,
    });
  }

  const teamData = [
    {
      id: "seed-team-1",
      name: "Bruk Yosef",
      role: "Founder & Creative Director",
      bio: "Leads campaign strategy, creative direction, and brand growth for Ethiopian businesses.",
      photoUrl: "/uploads/team/bruk-yosef.jpg",
      linkedinUrl: null,
      instagramUrl: null,
      sortOrder: 1,
      isPublished: true,
    },
    {
      id: "seed-team-2",
      name: "KEY Creative Team",
      role: "Video Production & Editing",
      bio: "Directs 9:16 vertical shoots, visual storytelling, and high-retention editing.",
      photoUrl: "/uploads/team/key-founders.jpg",
      linkedinUrl: null,
      instagramUrl: null,
      sortOrder: 2,
      isPublished: true,
    },
    {
      id: "seed-team-3",
      name: "KEY Growth Team",
      role: "Paid Ads & Web Performance",
      bio: "Builds fast mobile-first landing pages, tracking setups, and conversion funnels.",
      photoUrl: "/uploads/team/key-growth-team.jpg",
      linkedinUrl: null,
      instagramUrl: null,
      sortOrder: 3,
      isPublished: true,
    },
  ];

  for (const m of teamData) {
    await prisma.teamMember.upsert({
      where: { id: m.id },
      update: {},
      create: m,
    });
  }
}

main()
  .catch((error) => {
    console.error("Failed to seed database:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
