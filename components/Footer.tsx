'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useParams } from 'next/navigation';

export default function Footer() {
  const t = useTranslations('footer');
  const params = useParams();
  const locale = params?.locale || 'en';

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white text-xl font-bold mb-4">PoseComm</h3>
            <p className="text-gray-400">{t('tagline')}</p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">{t('product')}</h4>
            <ul className="space-y-2">
              <li>
                <Link href={`/${locale}`} className="hover:text-white transition">
                  {t('features')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/pricing`} className="hover:text-white transition">
                  {t('pricing')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}`} className="hover:text-white transition">
                  {t('security')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">{t('company')}</h4>
            <ul className="space-y-2">
              <li>
                <Link href={`/${locale}/about`} className="hover:text-white transition">
                  {t('about')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}`} className="hover:text-white transition">
                  {t('careers')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/contact`} className="hover:text-white transition">
                  {t('contact')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">{t('support')}</h4>
            <ul className="space-y-2">
              <li>
                <Link href={`/${locale}`} className="hover:text-white transition">
                  {t('documentation')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}`} className="hover:text-white transition">
                  {t('apiReference')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}`} className="hover:text-white transition">
                  {t('status')}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} PoseComm. {t('rights')}</p>
        </div>
      </div>
    </footer>
  );
}
