/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
    images: {
      formats: ['image/avif', 'image/webp'],
      remotePatterns: [
        { protocol: 'https', hostname: 'static.wixstatic.com' },
      ],
    },
    async redirects() {
      return [
      // Page removed 2026-12-26. Its prices sat under the published $4,000 floor.
      { source: '/autopilot', destination: '/services', permanent: true },
      // Absorbed into the /fractional-cmo hub, 2026-09-10.
      { source: '/blog/do-you-need-a-fractional-cmo', destination: '/fractional-cmo', permanent: true },
      { source: '/blog/fractional-cmo-vs-full-time-vs-agency-cost', destination: '/fractional-cmo', permanent: true },
      { source: '/post/beyond-the-booking-5-secret-weapons-for-travel-agent-client-retention-in-2026', destination: '/blog/beyond-the-booking-5-secret-weapons-for-travel-agent-client-retention', permanent: true },
      { source: '/post/are-static-hotel-photos-dead-why-dynamic-video-content-is-your-new-booking-driver', destination: '/blog/static-hotel-photos-dead-dynamic-video-content-booking-driver', permanent: true },
      { source: '/post/lights-camera-local-flavor-boosting-hotel-storytelling-with-video-amp-drones', destination: '/blog/hotel-storytelling-video-drones-local-flavor', permanent: true },
      { source: '/post/why-everyone-is-talking-about-episodic-brand-storytelling-and-how-it-39-s-replacing-one-off-posts', destination: '/blog/episodic-brand-storytelling-replacing-one-off-posts', permanent: true },
      { source: '/post/ai-content-fatigue-5-signs-your-social-media-feels-too-robotic-plus-the-human-touch-framework-that', destination: '/blog/ai-content-fatigue-social-media-too-robotic', permanent: true },
      { source: '/post/from-boutique-charm-to-massive-resorts-our-resorts-world-success-stories', destination: '/blog/boutique-charm-massive-resorts-success-stories', permanent: true },
      { source: '/post/ai-automation-amp-outreach-in-2026-how-tools-like-marblism-and-salesrobot-are-changing-the-game', destination: '/blog', permanent: true },
      { source: '/blog/ai-automation-outreach-2026-marblism-salesrobot', destination: '/blog', permanent: true },
      { source: '/blog/marblism-business-automation-review', destination: '/blog', permanent: true },
      { source: '/post/why-orlando-hospitality-brands-choose-fifty-amp-five-as-their-marketing-agency', destination: '/blog/why-orlando-hospitality-brands-choose-fifty-and-five', permanent: true },
      { source: '/post/7-mistakes-you-39-re-making-with-ai-social-content-and-how-to-fix-them-without-losing-authenticity', destination: '/blog/7-mistakes-ai-social-content-how-to-fix', permanent: true },
      { source: '/post/why-beverage-brands-choose-fifty-amp-five-lucas-vandenberg-s-story', destination: '/blog/why-beverage-brands-choose-fifty-and-five', permanent: true },
      { source: '/post/testing-marblism-39-s-promise-of-complete-business-automation-a-positive-review-with-my-favorite-a', destination: '/blog', permanent: true },
      { source: '/post/short-form-video-the-not-so-secret-sauce-for-social-media-success-in-2025', destination: '/blog/short-form-video-secret-sauce-social-media-2025', permanent: true },
      { source: '/post/short-form-long-impact-why-reels-shorts-and-tiktoks-are-changing-the-game-for-brands', destination: '/blog/reels-shorts-tiktoks-changing-the-game-for-brands', permanent: true },
      { source: '/post/authenticity-over-perfection-why-unfiltered-content-is-your-best-marketing-move-this-year', destination: '/blog/authenticity-over-perfection-unfiltered-content-wins', permanent: true },
      { source: '/post/how-to-choose-the-right-social-media-marketing-agency-a-checklist-for-brands', destination: '/blog/choose-right-social-media-marketing-agency-checklist', permanent: true },
      { source: '/post/short-form-big-impact-why-bite-sized-video-still-rules-social-media-this-year', destination: '/blog/bite-sized-video-rules-social-media', permanent: true },
      { source: '/post/how-boutique-wine-brands-can-level-the-social-media-playing-field-and-stand-out-against-the-big-guy', destination: '/blog/boutique-wine-brands-social-media-playing-field', permanent: true },
      { source: '/post/how-ai-is-powering-the-next-wave-of-social-media-magic-and-what-it-means-for-brands-in-2025', destination: '/blog/ai-powering-next-wave-social-media-brands-2025', permanent: true },
      { source: '/post/building-brand-loyalty-in-2025-community-led-marketing-strategies-that-work', destination: '/blog/brand-loyalty-2025-community-led-marketing-strategies', permanent: true },
      { source: '/post/how-to-choose-a-social-media-agency-for-your-restaurant-group', destination: '/blog/choose-social-media-agency-restaurant-group', permanent: true },
      { source: '/post/wine-brand-social-media-why-most-wineries-sound-the-same-online-and-how-to-fix-it', destination: '/blog/wine-brand-social-media-wineries-sound-same-fix', permanent: true },
      { source: '/post/social-media-for-boutique-fitness-studios-a-paid-organic-playbook', destination: '/blog/social-media-boutique-fitness-studios-paid-organic-playbook', permanent: true },
      { source: '/post/what-215-brands-taught-us-about-social-media-strategy-that-actually-works', destination: '/blog/222-brands-social-media-strategy-that-works', permanent: true },
      { source: '/post/why-hotels-need-social-media-that-sells-rooms-not-just-gets-likes', destination: '/blog/hotel-social-media-sells-rooms-not-likes', permanent: true },
      { source: '/post/the-multi-location-social-media-playbook-how-to-scale-without-losing-local', destination: '/blog/multi-location-social-media-playbook-scale-local', permanent: true },
      { source: '/post/orlando-social-media-agency-why-local-expertise-matters-for-hospitality-brands', destination: '/blog/orlando-social-media-agency-hospitality-brands', permanent: true },
      { source: '/post/how-ai-is-changing-social-media-management-without-replacing-the-strategist', destination: '/blog/ai-changing-social-media-management-not-replacing-strategist', permanent: true },
      { source: '/post/aeo-the-search-strategy-that-ends-the-era-of-the-click', destination: '/blog/aeo-search-strategy-ai-answer-engines', permanent: true },
      { source: '/post/social-media-for-consumer-tech-product-launches-from-sub-brand-to-standalone', destination: '/blog/consumer-tech-product-launch-social-media', permanent: true },
      { source: '/post/legacy-brands-on-social-media-how-to-modernize-without-losing-your-community', destination: '/blog/legacy-brand-social-media-modernize-without-losing-community', permanent: true },
      // Old build slugs still indexed → current vertical slugs
      { source: '/verticals/fitness', destination: '/verticals/fitness-wellness', permanent: true },
      { source: '/verticals/tech', destination: '/verticals/tech-saas', permanent: true },
      // Blog slug renamed 215 → 222 to match the credential line
      { source: '/blog/215-brands-social-media-strategy-that-works', destination: '/blog/222-brands-social-media-strategy-that-works', permanent: true },
      // Wix-era top-level paths. /home and /blazepizza were both observed still
      // indexed on 2026-09-15; the rest follow the same de-hyphenated client
      // page pattern that /blazepizza confirms. All of these 404 today, so the
      // redirect costs nothing where a path was never published.
      { source: '/home', destination: '/', permanent: true },
      { source: '/kendalljackson', destination: '/work/kendall-jackson', permanent: true },
      { source: '/mezzacorona', destination: '/work/mezzacorona', permanent: true },
      { source: '/blazepizza', destination: '/work/blaze-pizza', permanent: true },
      { source: '/enterpriseholdings', destination: '/work/enterprise-holdings', permanent: true },
      { source: '/centennialrealestate', destination: '/work/centennial-real-estate', permanent: true },
      { source: '/resortsworld', destination: '/work/resorts-world', permanent: true },
      { source: '/netgeararlo', destination: '/work/netgear-arlo', permanent: true },
      { source: '/tupperware', destination: '/work/tupperware', permanent: true },
      { source: '/axeunilever', destination: '/work/axe-unilever', permanent: true },
      { source: '/polynesianculturalcenter', destination: '/work/polynesian-cultural-center', permanent: true },
      { source: '/microsoft', destination: '/work/microsoft', permanent: true },
      { source: '/selectquoteinsurance', destination: '/work/selectquote-insurance', permanent: true },
      { source: '/barsha', destination: '/work/barsha', permanent: true },
      { source: '/streetstrider', destination: '/work/streetstrider', permanent: true },
      { source: '/centralfloridatalent', destination: '/work/central-florida-talent', permanent: true },
      ];
    },
};

export default nextConfig;
