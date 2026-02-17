'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { useParams } from 'next/navigation';
import Image from 'next/image';

const languages = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español' },
  { code: 'fr', name: 'Français' },
  { code: 'de', name: 'Deutsch' },
  { code: 'it', name: 'Italiano' },
  { code: 'pt', name: 'Português' },
  { code: 'nl', name: 'Nederlands' },
  { code: 'ru', name: 'Русский' },
  { code: 'ar', name: 'العربية' },
  { code: 'zh', name: '中文' },
  { code: 'ja', name: '日本語' },
  { code: 'ko', name: '한국어' },
  { code: 'hi', name: 'हिन्दी' },
  { code: 'ur', name: 'اردو' },
  { code: 'tr', name: 'Türkçe' },
  { code: 'sv', name: 'Svenska' },
  { code: 'pl', name: 'Polski' },
  { code: 'el', name: 'Ελληνικά' },
  { code: 'he', name: 'עברית' },
  { code: 'th', name: 'ไทย' },
];

export default function Navbar() {
  const t = useTranslations('nav');
  const { data: session } = useSession();
  const params = useParams();
  const locale = params?.locale || 'en';
  const [isOpen, setIsOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);

  const currentLang = languages.find(l => l.code === locale);

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href={`/${locale}`} className="flex items-center">
              <div className="relative w-10 h-10">
                <Image
                  src="/logo.svg"
                  alt="PoseComm Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="ml-2 text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                PoseComm
              </span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link href={`/${locale}`} className="text-gray-700 hover:text-blue-600 transition">
              {t('home')}
            </Link>
            
            <div className="relative">
              <button
                onClick={() => setSolutionsOpen(!solutionsOpen)}
                className="text-gray-700 hover:text-blue-600 transition flex items-center"
              >
                {t('solutions')}
                <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {solutionsOpen && (
                <div className="absolute top-full mt-2 w-48 bg-white rounded-md shadow-lg py-2">
                  <Link href={`/${locale}/solutions/retail`} className="block px-4 py-2 text-gray-700 hover:bg-blue-50">
                    {t('retail')}
                  </Link>
                  <Link href={`/${locale}/solutions/restaurant`} className="block px-4 py-2 text-gray-700 hover:bg-blue-50">
                    {t('restaurant')}
                  </Link>
                  <Link href={`/${locale}/solutions/ecommerce`} className="block px-4 py-2 text-gray-700 hover:bg-blue-50">
                    {t('ecommerce')}
                  </Link>
                </div>
              )}
            </div>

            <Link href={`/${locale}/pricing`} className="text-gray-700 hover:text-blue-600 transition">
              {t('pricing')}
            </Link>
            <Link href={`/${locale}/about`} className="text-gray-700 hover:text-blue-600 transition">
              {t('about')}
            </Link>
            <Link href={`/${locale}/contact`} className="text-gray-700 hover:text-blue-600 transition">
              {t('contact')}
            </Link>

            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="text-gray-700 hover:text-blue-600 transition flex items-center"
              >
                {currentLang?.name}
                <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {langOpen && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-2 max-h-96 overflow-y-auto">
                  {languages.map((lang) => (
                    <Link
                      key={lang.code}
                      href={`/${lang.code}`}
                      className="block px-4 py-2 text-gray-700 hover:bg-blue-50"
                      onClick={() => setLangOpen(false)}
                    >
                      {lang.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {session ? (
              <div className="flex items-center space-x-4">
                <Link
                  href={`/${locale}/${session.user.role === 'ADMIN' ? 'admin' : 'dashboard'}`}
                  className="text-gray-700 hover:text-blue-600 transition"
                >
                  {t('dashboard')}
                </Link>
                <button
                  onClick={() => signOut({ callbackUrl: `/${locale}` })}
                  className="text-gray-700 hover:text-blue-600 transition"
                >
                  {t('logout')}
                </button>
              </div>
            ) : (
              <>
                <Link href={`/${locale}/login`} className="text-gray-700 hover:text-blue-600 transition">
                  {t('adminLogin')}
                </Link>
                <Link
                  href={`/${locale}/signup`}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition"
                >
                  {t('signup')}
                </Link>
              </>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link href={`/${locale}`} className="block px-3 py-2 text-gray-700 hover:bg-blue-50 rounded">
              {t('home')}
            </Link>
            <Link href={`/${locale}/solutions/retail`} className="block px-3 py-2 text-gray-700 hover:bg-blue-50 rounded">
              {t('retail')}
            </Link>
            <Link href={`/${locale}/solutions/restaurant`} className="block px-3 py-2 text-gray-700 hover:bg-blue-50 rounded">
              {t('restaurant')}
            </Link>
            <Link href={`/${locale}/solutions/ecommerce`} className="block px-3 py-2 text-gray-700 hover:bg-blue-50 rounded">
              {t('ecommerce')}
            </Link>
            <Link href={`/${locale}/pricing`} className="block px-3 py-2 text-gray-700 hover:bg-blue-50 rounded">
              {t('pricing')}
            </Link>
            <Link href={`/${locale}/about`} className="block px-3 py-2 text-gray-700 hover:bg-blue-50 rounded">
              {t('about')}
            </Link>
            <Link href={`/${locale}/contact`} className="block px-3 py-2 text-gray-700 hover:bg-blue-50 rounded">
              {t('contact')}
            </Link>
            {session ? (
              <>
                <Link
                  href={`/${locale}/${session.user.role === 'ADMIN' ? 'admin' : 'dashboard'}`}
                  className="block px-3 py-2 text-gray-700 hover:bg-blue-50 rounded"
                >
                  {t('dashboard')}
                </Link>
                <button
                  onClick={() => signOut({ callbackUrl: `/${locale}` })}
                  className="block w-full text-left px-3 py-2 text-gray-700 hover:bg-blue-50 rounded"
                >
                  {t('logout')}
                </button>
              </>
            ) : (
              <>
                <Link href={`/${locale}/login`} className="block px-3 py-2 text-gray-700 hover:bg-blue-50 rounded">
                  {t('login')}
                </Link>
                <Link href={`/${locale}/signup`} className="block px-3 py-2 text-gray-700 hover:bg-blue-50 rounded">
                  {t('signup')}
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
