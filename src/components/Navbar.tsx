import React from 'react';
import {
  Home,
  BookOpen,
  Scroll,
  Compass,
  Sparkles,
  Calculator,
  FolderHeart,
  Moon,
  Baby,
  HeartHandshake,
  Star,
  Repeat,
  Calendar,
  Award,
  Library,
  Video
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useApp } from '../context/AppContext';

export type NavTab =
  | 'home'
  | 'duas'
  | 'quran'
  | 'kids'
  | 'ramadan'
  | 'namaz'
  | 'hadith'
  | 'daily'
  | 'tools'
  | 'names99'
  | 'tasbeeh'
  | 'calendar'
  | 'quiz'
  | 'books'
  | 'videos'
  | 'folders';

interface NavbarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const { currentTheme } = useTheme();
  const { language, folders } = useApp();

  const navItems: { id: NavTab; labelUrdu: string; labelEn: string; icon: React.ElementType }[] = [
    { id: 'home', labelUrdu: 'ہوم', labelEn: 'Home', icon: Home },
    { id: 'duas', labelUrdu: 'دعائیں', labelEn: 'Duas', icon: HeartHandshake },
    { id: 'quran', labelUrdu: 'قرآن', labelEn: 'Quran', icon: BookOpen },
    { id: 'kids', labelUrdu: 'بچوں کی تعلیم', labelEn: 'Kids', icon: Baby },
    { id: 'ramadan', labelUrdu: 'رمضان', labelEn: 'Ramadan', icon: Moon },
    { id: 'namaz', labelUrdu: 'نماز و قبلہ', labelEn: 'Prayer', icon: Compass },
    { id: 'hadith', labelUrdu: 'احادیث', labelEn: 'Hadith', icon: Scroll },
    { id: 'daily', labelUrdu: 'معلومات', labelEn: 'Wisdom', icon: Sparkles },
    { id: 'tools', labelUrdu: 'زکوٰۃ', labelEn: 'Zakat', icon: Calculator },
    { id: 'names99', labelUrdu: '99 نام', labelEn: '99 Names', icon: Star },
    { id: 'tasbeeh', labelUrdu: 'تسبیح', labelEn: 'Tasbeeh', icon: Repeat },
    { id: 'calendar', labelUrdu: 'کیلنڈر', labelEn: 'Calendar', icon: Calendar },
    { id: 'quiz', labelUrdu: 'کوئز', labelEn: 'Quiz', icon: Award },
    { id: 'books', labelUrdu: 'کتب', labelEn: 'Books', icon: Library },
    { id: 'videos', labelUrdu: 'ویڈیوز', labelEn: 'Videos', icon: Video },
    { id: 'folders', labelUrdu: 'فولڈرز', labelEn: 'Folders', icon: FolderHeart },
  ];

  return (
    <>
      {/* Desktop Navigation Top Bar (Single Horizontal Line, Exact Requested Palette) */}
      <nav
        className="hidden md:block bg-[#FFFFFF] border-y border-[#E8E1D3] sticky top-[72px] z-30 shadow-[0_2px_10px_rgba(38,54,75,0.04)]"
        aria-label={language === 'ur' ? 'مرکزی نیویگیشن مینو' : 'Main navigation menu'}
      >
        <div className="max-w-[1440px] mx-auto px-3 sm:px-5">
          <div className="flex flex-nowrap items-center justify-between gap-1 overflow-x-auto py-2.5 scrollbar-none">
            {navItems.map((item, idx) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <React.Fragment key={item.id}>
                  <button
                    onClick={() => setActiveTab(item.id)}
                    className={`nav-menu-item group flex items-center gap-1.5 px-3 py-2 rounded-xl border transition-all duration-150 whitespace-nowrap flex-shrink-0 cursor-pointer font-semibold ${
                      isActive
                        ? 'bg-[#123F35] text-[#FFFFFF] border-[#123F35] shadow-sm'
                        : 'bg-transparent text-[#174C3A] border-transparent hover:bg-[#D4AF67]/12 hover:border-[#C49A45]/55 hover:text-[#C49A45]'
                    }`}
                  >
                    <Icon
                      className={`w-[18px] h-[18px] flex-shrink-0 transition-colors ${
                        isActive ? 'text-[#FFFFFF]' : 'text-[#174C3A] group-hover:text-[#C49A45]'
                      }`}
                    />
                    <span className={language === 'ur' ? 'nav-urdu-label -my-1.5 inline-block' : ''}>
                      {language === 'ur' ? item.labelUrdu : item.labelEn}
                    </span>
                    {item.id === 'folders' && (
                      <span
                        className={`small-label px-1.5 rounded-full font-bold tabular-nums leading-tight ${
                          isActive
                            ? 'bg-[#FFFFFF]/20 text-[#FFFFFF]'
                            : 'bg-[#D4AF67]/20 text-[#174C3A] group-hover:text-[#C49A45] border border-[#D4AF67]/50'
                        }`}
                      >
                        {folders.length}
                      </span>
                    )}
                  </button>
                  {idx < navItems.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="h-5 w-px bg-[#E8E1D3] flex-shrink-0"
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Mobile Top Quick Horizontal Category Strip (Single Line, Exact Requested Palette) */}
      <div
        className="md:hidden bg-[#FFFFFF] border-y border-[#E8E1D3] overflow-x-auto scrollbar-none px-2.5 py-2 flex flex-nowrap items-center gap-1.5"
        aria-label={language === 'ur' ? 'موبائل مینو' : 'Mobile navigation menu'}
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`nav-menu-item group flex items-center gap-1.5 px-3 py-1.5 rounded-xl border whitespace-nowrap transition-all duration-150 flex-shrink-0 cursor-pointer font-semibold ${
                isActive
                  ? 'bg-[#123F35] text-[#FFFFFF] border-[#123F35] shadow-xs'
                  : 'bg-[#FFFFFF] text-[#174C3A] border-[#E8E1D3] hover:bg-[#D4AF67]/12 hover:border-[#C49A45] hover:text-[#C49A45]'
              }`}
            >
              <Icon
                className={`w-[17px] h-[17px] flex-shrink-0 transition-colors ${
                  isActive ? 'text-[#FFFFFF]' : 'text-[#174C3A] group-hover:text-[#C49A45]'
                }`}
              />
              <span className={language === 'ur' ? 'nav-urdu-label -my-1.5 inline-block' : ''}>
                {language === 'ur' ? item.labelUrdu : item.labelEn}
              </span>
            </button>
          );
        })}
      </div>

      {/* Mobile Bottom Fixed Bar (Most Critical 5 Tabs) */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 bg-[#FFFFFF] border-t border-[#E8E1D3] z-50 shadow-[0_-4px_16px_rgba(38,54,75,0.06)]"
      >
        <div className="grid grid-cols-5 items-center justify-around px-1 py-1 safe-bottom">
          {[
            navItems.find((n) => n.id === 'home')!,
            navItems.find((n) => n.id === 'duas')!,
            navItems.find((n) => n.id === 'quran')!,
            navItems.find((n) => n.id === 'namaz')!,
            navItems.find((n) => n.id === 'folders')!,
          ].map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className="group flex flex-col items-center justify-center py-1.5 px-0.5 rounded-lg transition-colors cursor-pointer relative"
              >
                <div
                  className={`p-1.5 rounded-xl transition-all ${
                    isActive
                      ? 'bg-[#123F35] text-[#FFFFFF] shadow-xs'
                      : 'text-[#174C3A] group-hover:text-[#C49A45] hover:bg-[#D4AF67]/15'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <span
                  className={`text-[11.5px] mt-0.5 font-semibold whitespace-nowrap transition-colors ${
                    language === 'ur' ? 'nav-urdu-label !leading-[1.9] -my-0.5' : ''
                  } ${
                    isActive ? 'text-[#174C3A]' : 'text-[#174C3A] group-hover:text-[#C49A45]'
                  }`}
                >
                  {language === 'ur' ? item.labelUrdu : item.labelEn}
                </span>
                {item.id === 'folders' && folders.length > 0 && (
                  <span className="absolute top-1 right-3.5 w-2 h-2 rounded-full bg-[#D4AF67] ring-2 ring-[#FFFFFF]" />
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
