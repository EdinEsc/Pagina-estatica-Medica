/**
 * Navigation Configuration
 * Main menu structure with nested submenus
 */

export const NAV_ITEMS = [
  {
    label: 'Home',
    href: '/',
    hasSubmenu: true,
    submenu: [
      { label: 'Main Home', href: '/' },
      { label: 'Emergency Care', href: '/emergency-care' },
      { label: 'About Us', href: '/about-us' },
      { label: 'Services Showcase', href: '/services-showcase' },
      { label: 'Our Doctors', href: '/our-doctors' },
      { label: 'Testimonials', href: '/testimonials' },
      { label: 'Book Appointment', href: '/book-appointment' },
      { label: 'Latest News', href: '/latest-news' },
      { label: 'Contact Info', href: '/contact-info' },
    ],
  },
  {
    label: 'Pages',
    href: '/#',
    hasSubmenu: true,
    submenu: [
      { label: 'About Us', href: '/about' },
      { label: 'Our Services', href: '/our-services' },
      { label: 'Our Process', href: '/our-process' },
      { label: 'Our Plans', href: '/our-plan' },
      {
        label: 'Our Doctors',
        href: '/#',
        hasSubmenu: true,
        submenu: [
          { label: 'Doctor Profile', href: '/doctor/1' },
          { label: 'Our Doctor Details', href: '/doctors' },
        ],
      },
      { label: 'Make Appointments', href: '/make-appointment' },
      { label: 'FAQ', href: '/faq' },
      { label: '404', href: '/404.html' },
    ],
  },
  {
    label: 'Services',
    href: '/#',
    hasSubmenu: true,
    submenu: [
      { label: 'Angioplasty Services', href: '/services/angioplasty' },
      { label: 'Cardiology Services', href: '/services/cardiology' },
      { label: 'Dental Services', href: '/services/dental' },
      { label: 'Endocrinology Services', href: '/services/endocrinology' },
      { label: 'Eye Care Services', href: '/services/eye-care' },
      { label: 'Neurology Services', href: '/services/neurology' },
      { label: 'Orthopaedics Services', href: '/services/orthopaedics' },
      { label: 'RMI Services', href: '/services/rmi' },
    ],
  },
  {
    label: 'Projects',
    href: '/#',
    hasSubmenu: true,
    submenu: [
      {
        label: 'Types',
        href: '/#',
        hasSubmenu: true,
        submenu: [
          { label: 'Standard', href: '/projects/standard' },
          { label: 'Masonry', href: '/projects/masonry' },
        ],
      },
      {
        label: 'Columns',
        href: '/#',
        hasSubmenu: true,
        submenu: [
          { label: '2 Column', href: '/projects/2-column' },
          { label: '3 Column', href: '/projects/3-column' },
          { label: '3 Column Wide', href: '/projects/3-column-wide' },
          { label: '4 Column Wide', href: '/projects/4-column-wide' },
        ],
      },
      {
        label: 'Slider',
        href: '/#',
        hasSubmenu: true,
        submenu: [
          { label: '2 Column Slider', href: '/projects/2-column-slider' },
          { label: '3 Column Slider', href: '/projects/3-column-slider' },
          { label: '3 Column Slider Wide', href: '/projects/3-column-slider-wide' },
          { label: '4 Column Slider', href: '/projects/4-column-slider' },
          { label: '4 Column Slider Wide', href: '/projects/4-column-slider-wide' },
        ],
      },
      { label: 'Projects Details', href: '/projects/home-visit' },
    ],
  },
  {
    label: 'Blog',
    href: '/#',
    hasSubmenu: true,
    submenu: [
      {
        label: 'Grid Style',
        href: '/#',
        hasSubmenu: true,
        submenu: [
          { label: '1 Column Blog', href: '/blog/1-column' },
          { label: '2 Column Blog', href: '/blog/2-column' },
          { label: '3 Column Blog', href: '/blog/3-column' },
        ],
      },
      {
        label: 'Blog Sidebar',
        href: '/#',
        hasSubmenu: true,
        submenu: [
          { label: 'Left Sidebar', href: '/blog/left-sidebar' },
          { label: 'Right Sidebar', href: '/blog/right-sidebar' },
        ],
      },
      { label: 'Blog Single', href: '/blog/get-the-exercise-limited-mobility' },
    ],
  },
  {
    label: 'Contact Us',
    href: '/contact',
    hasSubmenu: false,
  },
];