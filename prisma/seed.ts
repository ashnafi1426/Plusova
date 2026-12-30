import { PrismaClient, Industry, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

/**
 * Safe to run on a live database: it only adds starter content that is missing.
 * It never deletes or overwrites anything edited in the admin area.
 */
export async function main(): Promise<void> {
  const ownerEmail = process.env.SEED_OWNER_EMAIL ?? "owner@plusova.com";
  const ownerPassword = process.env.SEED_OWNER_PASSWORD ?? "ChangeMe123!";
  const passwordHash = await bcrypt.hash(ownerPassword, 12);

  await prisma.user.upsert({
    where: { email: ownerEmail },
    update: {},
    create: {
      email: ownerEmail,
      name: "Plusova Owner",
      passwordHash,
      role: Role.OWNER,
      isActive: true,
    },
  });

  const settingsData = {
    companyName: "Plusova Media Solution",
    tagline: "We grow your business with websites, branding and digital marketing.",
    aboutShort:
      "Plusova Media Solution is a media company in Addis Ababa that helps Ethiopian businesses reach more customers by building their websites, crafting their brands, and growing their social media.",
    phonePrimary: "0969 90 90 69",
    phoneSecondary: "0969 90 90 70",
    email: "plusovamedia@gmail.com",
    whatsappNumber: "+251969909069",
    telegramHandle: "@plusova",
    address: "Addis Ababa, Ethiopia",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.556!2d38.789!3d8.997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOMKwNTknNDkuMiJOIDM4wrA0NycyMC40IkU!5e0!3m2!1sen!2set!4v1700000000000",
    openingHours: [
      { days: "Monday - Friday", hours: "8:30 AM - 6:00 PM" },
      { days: "Saturday", hours: "9:00 AM - 2:00 PM" },
    ],
    facebookUrl: "https://www.youtube.com/c/plusovamediasolution",
    tiktokUrl: "https://www.tiktok.com/@plusovamedia",
    instagramUrl: "https://www.instagram.com/plusova_media/",
    defaultOgImageUrl: "/uploads/site/default-og.jpg",
    aboutImageUrl: "/brand/plusova-yt-banner.jpg",
    proofStats: [
      { label: "TikTok Followers", value: "37", suffix: "K+" },
      { label: "TikTok Likes", value: "221", suffix: "K+" },
      { label: "Telegram Subscribers", value: "1.2", suffix: "K+" },
      { label: "YouTube Subscribers", value: "1", suffix: "K+" },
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
      slug: "website-design-and-development",
      name: "Website Design & Development",
      shortDescription:
        "A modern site with everything customers need to know about your business — fast, mobile-friendly, and built to convert.",
      description:
        "We make you a website that has every information about your business with friendly and amazing looks. It boosts your online presence and helps Ethiopian customers find and contact you easily.",
      includedItems: [
        "Works well on phones",
        "Pages for your services and products",
        "Easy ways for customers to contact you",
      ],
      audience: "Ethiopian businesses ready to look credible online and turn visitors into enquiries.",
      startingPrice: null,
      iconName: "Globe",
      imageUrl: "/uploads/projects/yt-3lJndplF3p0.jpg",
      faq: [
        {
          question: "What kind of websites do you build?",
          answer: "Modern business websites, service showcases, and landing pages tailored for Ethiopian businesses.",
        },
        {
          question: "Will my website work well on mobile phones?",
          answer: "Yes, every site is designed mobile-first so customers on phones can browse and message you fast.",
        },
      ],
      sortOrder: 1,
      isPublished: true,
    },
    {
      slug: "branding-and-creative-identity",
      name: "Branding",
      shortDescription:
        "A look your customers recognise and remember — logos, banners, brochures, business cards, and brand videos.",
      description:
        "We create a brand identity that your clients want and trust, then support it with logo design, banners, brochures, business cards, and brand videos.",
      includedItems: ["Logo design", "Banners and brochures", "Business cards and video"],
      audience: "Startups and growing companies that want a consistent, memorable visual identity.",
      startingPrice: null,
      iconName: "Palette",
      imageUrl: "/uploads/projects/yt-7TkshvV4JiA.jpg",
      faq: [
        {
          question: "What is included in a branding package?",
          answer: "Logo design, color and typography direction, banners, brochures, business cards, and brand video.",
        },
      ],
      sortOrder: 2,
      isPublished: true,
    },
    {
      slug: "digital-marketing",
      name: "Digital Marketing",
      shortDescription:
        "Content and social media that grow your reach across TikTok, YouTube, Instagram, and Telegram.",
      description:
        "Let us help you skyrocket your business by providing trustworthy digital marketing services — short-form videos, social media content, and audience growth strategies.",
      includedItems: ["Social media content", "Short videos", "Audience growth"],
      audience: "Businesses wanting consistent visibility and real customer growth on TikTok, YouTube, and Telegram.",
      startingPrice: null,
      iconName: "TrendingUp",
      imageUrl: "/uploads/projects/yt-0-vwsvUpjbA.jpg",
      faq: [
        {
          question: "Which platforms do you focus on?",
          answer: "TikTok (@plusovamedia), YouTube, Instagram, and Telegram channels tailored to Ethiopian audiences.",
        },
      ],
      sortOrder: 3,
      isPublished: true,
    },
    {
      slug: "business-training",
      name: "Business Training",
      shortDescription:
        "Practical training on finding customers, building your business name, and growing on social media.",
      description:
        "Hands-on business and marketing training for Ethiopian entrepreneurs — covering customer acquisition, brand positioning, time management, and social media growth.",
      includedItems: [
        "Finding customers",
        "Building your business name",
        "Growing on social media",
      ],
      audience: "Entrepreneurs and teams who want practical skills to grow their own business.",
      startingPrice: null,
      iconName: "Users",
      imageUrl: "/uploads/projects/yt-oD7zmR7CMfw.jpg",
      faq: [
        {
          question: "How do I join the next training session?",
          answer: "Message us on Telegram (@plusova) or call 0969909069 to ask about the next upcoming cohort.",
        },
      ],
      sortOrder: 4,
      isPublished: true,
    },
  ];

  const serviceBySlug = new Map<string, string>();
  for (const s of servicesData) {
    const row = await prisma.service.upsert({
      where: { slug: s.slug },
      update: {},
      create: s,
      select: { id: true, slug: true },
    });
    serviceBySlug.set(row.slug, row.id);
  }

  const projectsData = [
    {
      slug: "three-secrets-of-business-success",
      title: "3ቱ የስኬት ሚስጥሮች — Business Success Series",
      clientName: "Plusova Business Academy",
      industry: Industry.OTHER,
      summary:
        "Flagship YouTube & TikTok business education episode breaking down the 3 core pillars of sustainable business growth in Ethiopia.",
      problem:
        "Many Ethiopian entrepreneurs have great products but lack structured strategy to scale consistently.",
      solution:
        "Produced an accessible Amharic video lesson combining practical frameworks, branding principles, and digital marketing steps.",
      videoUrl: null,
      videoPublicId: null,
      posterUrl: "/uploads/projects/yt-0-vwsvUpjbA.jpg",
      galleryUrls: ["/uploads/projects/yt-0-vwsvUpjbA.jpg"],
      clientQuote: "Practical business insights tailored for Ethiopian entrepreneurs.",
      clientPermission: true,
      isPublished: true,
      isFeatured: true,
      sortOrder: 1,
      publishedAt: new Date("2026-02-17T10:52:57Z"),
      serviceSlugs: ["digital-marketing", "business-training"],
      results: [
        { label: "Platform", value: "YouTube & TikTok", sortOrder: 1 },
        { label: "Language", value: "Amharic", sortOrder: 2 },
      ],
    },
    {
      slug: "time-management-in-business",
      title: "ጊዜን በአግባቡ መጠቀም በቢዝነስ ላይ",
      clientName: "Plusova Business Academy",
      industry: Industry.OTHER,
      summary:
        "Actionable guide on time management and operational focus for business owners in Addis Ababa.",
      problem:
        "Founders get stuck in daily tasks instead of focusing on customer acquisition and brand growth.",
      solution:
        "Created a focused video & social campaign teaching prioritization and delegation for growing businesses.",
      videoUrl: null,
      videoPublicId: null,
      posterUrl: "/uploads/projects/yt-oD7zmR7CMfw.jpg",
      galleryUrls: ["/uploads/projects/yt-oD7zmR7CMfw.jpg"],
      clientQuote: null,
      clientPermission: true,
      isPublished: true,
      isFeatured: true,
      sortOrder: 2,
      publishedAt: new Date("2026-02-15T09:12:31Z"),
      serviceSlugs: ["business-training", "digital-marketing"],
      results: [
        { label: "Platform", value: "YouTube", sortOrder: 1 },
        { label: "Format", value: "Business Lesson", sortOrder: 2 },
      ],
    },
    {
      slug: "make-your-business-famous",
      title: "ቢዝነሶን ታዋቂ ያድርጉ — Brand Visibility",
      clientName: "Plusova Media Solution",
      industry: Industry.RETAIL,
      summary:
        "How Ethiopian businesses can stand out with a memorable brand, website, and consistent social media presence.",
      problem:
        "Good businesses remain invisible online because customers cannot find them or recognize their brand.",
      solution:
        "Showcased Plusova's end-to-end approach: Research, Brand, Website, and Social Promotion.",
      videoUrl: null,
      videoPublicId: null,
      posterUrl: "/uploads/projects/yt-3lJndplF3p0.jpg",
      galleryUrls: ["/uploads/projects/yt-3lJndplF3p0.jpg"],
      clientQuote: null,
      clientPermission: true,
      isPublished: true,
      isFeatured: true,
      sortOrder: 3,
      publishedAt: new Date("2026-02-12T14:47:58Z"),
      serviceSlugs: ["website-design-and-development", "branding-and-creative-identity"],
      results: [
        { label: "Platform", value: "YouTube & TikTok", sortOrder: 1 },
        { label: "Focus", value: "Brand & Web", sortOrder: 2 },
      ],
    },
    {
      slug: "logo-design-showcase",
      title: "Brand Identity & Logo Design Showcase",
      clientName: "Plusova Creative Studio",
      industry: Industry.RETAIL,
      summary:
        "Custom logo design and visual identity systems crafted for modern Ethiopian brands.",
      problem:
        "Businesses lacked a consistent visual mark across packaging, social media, and print.",
      solution:
        "Designed clean, scalable logos paired with brand colors, business cards, and promotional banners.",
      videoUrl: null,
      videoPublicId: null,
      posterUrl: "/uploads/projects/yt-7TkshvV4JiA.jpg",
      galleryUrls: [
        "/uploads/projects/yt-7TkshvV4JiA.jpg",
        "/uploads/projects/yt-As3w3pWKQxA.jpg",
      ],
      clientQuote: null,
      clientPermission: true,
      isPublished: true,
      isFeatured: true,
      sortOrder: 4,
      publishedAt: new Date("2026-02-10T07:53:00Z"),
      serviceSlugs: ["branding-and-creative-identity"],
      results: [
        { label: "Deliverable", value: "Logo & Identity", sortOrder: 1 },
        { label: "Platform", value: "YouTube", sortOrder: 2 },
      ],
    },
    {
      slug: "next-step-in-business",
      title: "Next Step in Business — Growth Strategy",
      clientName: "Plusova Media Solution",
      industry: Industry.OTHER,
      summary:
        "Strategic roadmap for taking an Ethiopian business from local word-of-mouth to digital scale.",
      problem:
        "Businesses relying only on foot traffic miss thousands of daily online customers.",
      solution:
        "Combined website presence, TikTok storytelling, and Telegram community building.",
      videoUrl: null,
      videoPublicId: null,
      posterUrl: "/uploads/projects/yt-5kQ_YZWrViY.jpg",
      galleryUrls: ["/uploads/projects/yt-5kQ_YZWrViY.jpg"],
      clientQuote: null,
      clientPermission: true,
      isPublished: true,
      isFeatured: false,
      sortOrder: 5,
      publishedAt: new Date("2026-02-16T07:25:22Z"),
      serviceSlugs: ["digital-marketing", "website-design-and-development"],
      results: [
        { label: "TikTok", value: "@plusovamedia", sortOrder: 1 },
        { label: "Community", value: "37K+ Followers", sortOrder: 2 },
      ],
    },
    {
      slug: "grow-three-selected-businesses",
      title: "የተመረጡ 3 ቢዝነሶችን አብረን እናሳድግ",
      clientName: "Plusova Partner Program",
      industry: Industry.OTHER,
      summary:
        "Collaborative growth initiative helping selected Ethiopian businesses build their website, brand, and marketing.",
      problem:
        "Promising businesses needed an all-in-one partner to launch their digital presence.",
      solution:
        "Delivered website development, branding assets, and short-form video promotion.",
      videoUrl: null,
      videoPublicId: null,
      posterUrl: "/uploads/projects/yt-S21S-S3z8fg.jpg",
      galleryUrls: ["/uploads/projects/yt-S21S-S3z8fg.jpg"],
      clientQuote: null,
      clientPermission: true,
      isPublished: true,
      isFeatured: false,
      sortOrder: 6,
      publishedAt: new Date("2026-02-09T07:37:43Z"),
      serviceSlugs: ["website-design-and-development", "digital-marketing"],
      results: [
        { label: "Program", value: "Business Growth", sortOrder: 1 },
        { label: "Location", value: "Addis Ababa", sortOrder: 2 },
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
        "Plusova Media Solution built our website and gave our brand a clear, professional look that customers immediately trust.",
      personName: "Ethiopian Business Partner",
      role: "Founder",
      businessName: "Addis Ababa Retail Partner",
      photoUrl: "/uploads/projects/yt-3lJndplF3p0.jpg",
      videoUrl: null,
      projectId: projectBySlug.get("make-your-business-famous") ?? null,
      isPublished: true,
      sortOrder: 1,
    },
    {
      id: "seed-testimonial-2",
      quote:
        "Their branding, logo design, and short-form video strategy helped us reach new customers across TikTok and Telegram.",
      personName: "Plusova Training Graduate",
      role: "Managing Director",
      businessName: "Plusova Business Community",
      photoUrl: "/uploads/projects/yt-0-vwsvUpjbA.jpg",
      videoUrl: null,
      projectId: projectBySlug.get("three-secrets-of-business-success") ?? null,
      isPublished: true,
      sortOrder: 2,
    },
    {
      id: "seed-testimonial-3",
      quote:
        "Clear process from research to branding, website launch, and ongoing digital marketing.",
      personName: "Growth Program Client",
      role: "Business Owner",
      businessName: "Addis Service Brand",
      photoUrl: "/uploads/projects/yt-S21S-S3z8fg.jpg",
      videoUrl: null,
      projectId: projectBySlug.get("grow-three-selected-businesses") ?? null,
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
      name: "Plusova Strategy & Web Team",
      role: "Websites & Business Growth",
      bio: "Builds modern, mobile-friendly websites and digital strategies for Ethiopian businesses in Addis Ababa.",
      photoUrl: "/brand/plusova-yt-avatar.jpg",
      tiktokUrl: "https://www.tiktok.com/@plusovamedia",
      telegramUrl: "https://t.me/plusova",
      instagramUrl: "https://www.instagram.com/plusova_media/",
      sortOrder: 1,
      isPublished: true,
    },
    {
      id: "seed-team-2",
      name: "Plusova Branding Studio",
      role: "Logos, Print & Visual Identity",
      bio: "Crafts memorable logos, banners, brochures, business cards, and brand videos.",
      photoUrl: "/brand/plusova-tt-avatar.jpg",
      tiktokUrl: "https://www.tiktok.com/@plusovamedia",
      telegramUrl: "https://t.me/plusovamedia",
      instagramUrl: "https://www.instagram.com/plusova_media/",
      sortOrder: 2,
      isPublished: true,
    },
    {
      id: "seed-team-3",
      name: "Plusova Media & Training",
      role: "Social Media & Business Education",
      bio: "Produces Amharic business lessons and short-form content reaching 37K+ followers on TikTok and 1K+ on YouTube.",
      photoUrl: "/brand/plusova-yt-avatar.jpg",
      tiktokUrl: "https://www.tiktok.com/@plusovamedia",
      telegramUrl: "https://t.me/plusovamedia",
      instagramUrl: "https://www.instagram.com/plusova_media/",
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
