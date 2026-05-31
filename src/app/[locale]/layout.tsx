import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import GoogleTranslate from '@/components/GoogleTranslate'

export const metadata: Metadata = {
  title: 'Medicate - Health & Medical Template',
}

export default async function LocaleLayout({
  children,
  params: {locale}
}: {
  children: React.ReactNode;
  params: {locale: string};
}) {
  return (
    <html lang={locale}>
      <head>
        <link rel="stylesheet" href="/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/css/owl.carousel.min.css" />
        <link rel="stylesheet" href="/css/progressbar.css" />
        <link rel="stylesheet" href="/css/animations.min.css" />
        <link rel="stylesheet" href="/css/magnific-popup.min.css" />
        <link rel="stylesheet" href="/fonts/font-awesome/css/all.min.css" />
        <link rel="stylesheet" href="/fonts/flaticon/flaticon.css" />
        <link rel="stylesheet" href="/css/ionicons.min.css" />
        <link rel="stylesheet" href="/fonts/themify-icons/themify-icons.css" />
        <link rel="stylesheet" href="/css/style.css" />
        <link rel="stylesheet" href="/css/responsive.css" />
        <link rel="stylesheet" href="/rev/fonts/pe-icon-7-stroke/css/pe-icon-7-stroke.css" />
        <link rel="stylesheet" href="/rev/fonts/font-awesome/css/font-awesome.css" />
        <link rel="stylesheet" href="/rev/css/rs6.css" />
      </head>
      <body>
        <GoogleTranslate />
        <Header />
        {children}
        <Footer />

        <script src="/js/jquery.min.js"></script>
        <script src="/js/bootstrap.min.js"></script>
        <script src="/js/owl.carousel.min.js"></script>
        <script src="/js/progressbar.js"></script>
        <script src="/js/isotope.pkgd.min.js"></script>
        <script src="/js/jquery.countTo.min.js"></script>
        <script src="/js/jquery.magnific-popup.min.js"></script>
        <script src="/js/wow.min.js"></script>
        <script src="/rev/js/rbtools.min.js"></script>
        <script src="/rev/js/rs6.min.js"></script>
        <script src="/js/rev-custom.js"></script>
        <script src="/js/custom.js"></script>
      </body>
    </html>
  )
}