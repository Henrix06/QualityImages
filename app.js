const { createApp, ref, computed, onMounted } = Vue;

createApp({
  setup() {
    const isScrolled = ref(false);
    const menuOpen = ref(false);
    const lightbox = ref(null);

    const whatsappNumber = '263772789072';
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=Hi%20Quality%20Images%2C%20I%27d%20like%20to%20book%20a%20session!`;

    const tabs = ['All', 'Portraits', 'Weddings', 'Events', 'Commercial'];

    // Full gallery — all compressed images, no categories
    const portfolio = [
      { id: 2,  title: 'Elegant Shoot',     src: 'images/compressed/quality_images-18.jpg' },
      { id: 3,  title: 'Outdoor Session',   src: 'images/compressed/img_1060.jpg' },
      { id: 4,  title: 'Wedding Day',       src: 'images/compressed/quality_images._0772_789_072._-25__landscape.jpg' },
      { id: 5,  title: 'Bridal Portraits',  src: 'images/compressed/quality_images._0772789072__1_of_1_.jpg' },
      { id: 6,  title: 'Couple Session',    src: 'images/compressed/quality_images_0772_789_072-23_3.jpg' },
      { id: 7,  title: 'Event Coverage',    src: 'images/compressed/quality_images_0772789072__55_of_179_.jpg' },
      { id: 8,  title: 'Commercial Shoot',  src: 'images/compressed/quality_images.0772789072__4_of_5_dope.jpg' },
      { id: 9,  title: 'Fashion Editorial', src: 'images/compressed/quality_lmages._0772789072-51.jpg' },
      { id: 10, title: 'Portrait Session',  src: 'images/compressed/_t0a9213.jpg' },
      { id: 11, title: 'Studio Glam',       src: 'images/compressed/007_quality_lmages___100__-.jpg' },
      { id: 12, title: 'Creative Shoot',    src: 'images/compressed/007_quality_lmages___100__.jpg' },
      { id: 13, title: 'Lifestyle Session', src: 'images/compressed/0t0a6065.jpg' },
      { id: 14, title: 'Landscape Shoot',   src: 'images/compressed/2qdope.jpg' },
      { id: 15, title: 'Dramatic Portrait', src: 'images/compressed/7-recovered___100__.jpg' },
      { id: 16, title: 'Bold & Beautiful',  src: 'images/compressed/7-recovered___100_.jpg' },
      { id: 17, title: 'Natural Light',     src: 'images/compressed/dsc_0132__2_.jpg' },
      { id: 18, title: 'Candid Moment',     src: 'images/compressed/dsc_0438.jpg' },
      { id: 19, title: 'Event Highlights',  src: 'images/compressed/dsc_0538.jpg' },
      { id: 20, title: 'Studio Session',    src: 'images/compressed/dsc_064300o.jpg' },
      { id: 21, title: 'Outdoor Portrait',  src: 'images/compressed/dsc_0894.jpg' },
      { id: 22, title: 'Golden Hour',       src: 'images/compressed/dsc_0913.jpg' },
      { id: 23, title: 'Fine Art Portrait', src: 'images/compressed/dsc_1084.jpg' },
      { id: 24, title: 'Scenic Shoot',      src: 'images/compressed/dsc_1621.jpg' },
      { id: 25, title: 'Location Shoot',    src: 'images/compressed/dsc_1676.jpg' },
      { id: 26, title: 'Editorial',         src: 'images/compressed/dsc_7847bxi.jpg' },
      { id: 27, title: 'Portrait',          src: 'images/compressed/img_1505.jpg' },
      { id: 28, title: 'Lifestyle',         src: 'images/compressed/img_4068.jpg' },
      { id: 29, title: 'Glam Session',      src: 'images/compressed/img_6941.jpg' },
      { id: 30, title: 'Studio Glam',       src: 'images/compressed/img_8923axlatestb.jpg' },
      { id: 31, title: 'Wide Angle',        src: 'images/compressed/qlllllty100.jpg' },
      { id: 32, title: 'Wedding Ceremony',  src: 'images/compressed/quality_images_0772_789_072-5.jpg' },
      { id: 33, title: 'Bridal Session',    src: 'images/compressed/quality_images_0772_789_072-9.jpg' },
      { id: 34, title: 'Wedding Guests',    src: 'images/compressed/quality_images_0772789072__152_of_281_.jpg' },
      { id: 35, title: 'Reception',         src: 'images/compressed/quality_images_0772789072__188_of_778_.jpg' },
      { id: 36, title: 'Wedding Details',   src: 'images/compressed/quality_images_0772789072-14.jpg' },
      { id: 37, title: 'Portrait',          src: 'images/compressed/quality_images-6.jpg' },
      { id: 38, title: 'Group Shot',        src: 'images/compressed/quality_images.__211_of_334_.jpg' },
      { id: 39, title: 'Portrait',          src: 'images/compressed/quality_images.__283_of_334_.jpg' },
      { id: 40, title: 'Portrait',          src: 'images/compressed/quality_images.__285_of_334_.jpg' },
      { id: 41, title: 'Portrait',          src: 'images/compressed/quality_images.__304_of_334_.jpg' },
      { id: 42, title: 'Creative Portrait', src: 'images/compressed/quality_images.__93_of_136_b.jpg' },
      { id: 43, title: 'Outdoor Session',   src: 'images/compressed/quality_images._0772_789_072._-12.jpg' },
      { id: 44, title: 'Portrait',          src: 'images/compressed/quality_lmages-_0772789072-20a.jpg' },
      { id: 45, title: 'Portrait',          src: 'images/compressed/quality_lmages-_0772789072-34.jpg' },
      { id: 46, title: 'Portrait',          src: 'images/compressed/quality_lmages._0772789072-538.jpg' },
      { id: 47, title: 'Portrait',          src: 'images/compressed/quality_images.0772789072-87.jpg' },
      { id: 48, title: 'Scenic',            src: 'images/compressed/v.jpg' },
      { id: 49, title: 'Portrait',          src: 'images/compressed/z.psdbn.jpg' },
    ];

    // Hero cycles through landscape images
    const heroImages = [
      'images/compressed/2qdope.jpg',
      'images/compressed/qlllllty100.jpg',
      'images/compressed/quality_images_0772_789_072-23_3.jpg',
      'images/compressed/dsc_1621.jpg',
      'images/compressed/quality_images._0772789072__1_of_1_.jpg',
    ];
    const heroIndex = ref(0);
    const heroSrc = computed(() => heroImages[heroIndex.value]);

    const filteredPortfolio = computed(() => portfolio);

    const services = [
      { icon: 'fas fa-user',        title: 'Portrait Sessions',   desc: 'Professional individual and family portraits in studio or on location.' },
      { icon: 'fas fa-ring',        title: 'Wedding Photography', desc: 'Full-day coverage capturing every precious moment of your special day.' },
      { icon: 'fas fa-calendar',    title: 'Events & Functions',  desc: 'Corporate events, birthdays, graduations and social gatherings.' },
      { icon: 'fas fa-briefcase',   title: 'Commercial & Brand',  desc: 'Product photography and brand imagery that sells your story.' },
      { icon: 'fas fa-baby',        title: 'Newborn & Maternity', desc: "Gentle, timeless photography for life's most precious milestones." },
      { icon: 'fas fa-film',        title: 'Videography',         desc: 'Cinematic video production to complement your photography package.' },
    ];

    const stats = [
      { value: '500+', label: 'Happy Clients' },
      { value: '12+',  label: 'Years Experience' },
      { value: '1200+',label: 'Sessions Completed' },
      { value: '25+',  label: 'Awards Won' },
    ];

    function scrollTo(id) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }

    function openWhatsApp() { window.open(whatsappLink, '_blank'); }
    function openLightbox(item) { lightbox.value = item; }

    onMounted(() => {
      window.addEventListener('scroll', () => {
        isScrolled.value = window.scrollY > 50;
      });
      // Cycle hero background every 5s
      setInterval(() => {
        heroIndex.value = (heroIndex.value + 1) % heroImages.length;
      }, 5000);
    });

    return {
      isScrolled, menuOpen, lightbox,
      whatsappLink, heroSrc,
      portfolio, services, stats,
      scrollTo, openWhatsApp, openLightbox,
    };
  }
}).mount('#app');
