import * as React from 'react';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v13-appRouter';
import CssBaseline from '@mui/material/CssBaseline';
import NProgressWrapper from '@/libs/nprogress.wrapper';
import InitColorSchemeScript from '@mui/material/InitColorSchemeScript';
import StyledComponentsRegistry from '@/libs/registry';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import CustomThemeProvider from '@/themes/theme.provider';
import NextAuthWrapper from '@/libs/next.auth.wrapper';
import Scroll from '@/libs/scroll';
import { ToastProvider } from '@/utils/toast';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale, namespace: 'metadata.home' });

  return {
    title: t('title'),
    description: t('description'),
    openGraph: {
      title: t('openGraph.title'),
      description: t('openGraph.description'),
      url: t('openGraph.url'),
      type: 'website',
      images: [
        {
          url: t('openGraph.images.url'),
          width: 1200,
          height: 630,
          alt: t('openGraph.images.alt')
        }
      ],
      locale: locale === 'vi' ? 'vi_VN' : 'en_US',
      siteName: 'JobLand'
    }
  };
}

export default async function RootLayout({
  children,
  params: { locale }
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {

  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <InitColorSchemeScript />
      </head>
      <body>
        <NextIntlClientProvider messages={messages}>
          <NProgressWrapper>
            <NextAuthWrapper>
              <AppRouterCacheProvider options={{ enableCssLayer: true }}>
                <CustomThemeProvider>
                  {/* CssBaseline kickstart an elegant, consistent, and simple baseline to build upon. */}
                  <CssBaseline />
                  <Scroll />
                  <StyledComponentsRegistry>
                    <ToastProvider>
                      {children}
                    </ToastProvider>
                  </StyledComponentsRegistry>
                </CustomThemeProvider>
              </AppRouterCacheProvider>
            </NextAuthWrapper>
          </NProgressWrapper>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
