import React, { useState } from 'react';
import {
  FolderHeart,
  Plus,
  Trash2,
  Edit3,
  BookOpen,
  Scroll,
  Coins,
  FileText,
  Search,
  Download,
  Share2,
  ChevronLeft,
  ChevronRight,
  Folder as FolderIcon,
  Sparkles,
  Check
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';
import { Folder, FolderItem } from '../../types';

export const FoldersView: React.FC = () => {
  const {
    folders,
    folderItems,
    createFolder,
    deleteFolder,
    removeItemFromFolder,
    updateItemNotes,
    language,
    showToast
  } = useApp();
  const { currentTheme, fontSizeScale } = useTheme();

  const [activeFolderId, setActiveFolderId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isCreatingFolder, setIsCreatingFolder] = useState<boolean>(false);
  const [newFolderNameUrdu, setNewFolderNameUrdu] = useState<string>('');
  const [newFolderNameEn, setNewFolderNameEn] = useState<string>('');
  const [newFolderDesc, setNewFolderDesc] = useState<string>('');
  const [newFolderColor, setNewFolderColor] = useState<string>('#087F5B');

  // Editing notes state
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [editingNoteText, setEditingNoteText] = useState<string>('');

  const colors = ['#087F5B', '#17324D', '#C9A44C', '#2B6CB0', '#5E7432', '#9D5A22'];

  const handleCreateNewFolder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFolderNameUrdu && !newFolderNameEn) return;
    const created = createFolder(
      newFolderNameEn || newFolderNameUrdu,
      newFolderNameUrdu || newFolderNameEn,
      newFolderDesc || 'Personal Islamic Folder',
      newFolderColor
    );
    setIsCreatingFolder(false);
    setNewFolderNameUrdu('');
    setNewFolderNameEn('');
    setNewFolderDesc('');
    setActiveFolderId(created.id);
  };

  const handleExportData = () => {
    const data = {
      exportedAt: new Date().toISOString(),
      folders,
      items: folderItems
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `noor-islamic-folders-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    showToast(language === 'ur' ? 'تمام فولڈرز کا بیک اپ ڈاؤن لوڈ ہو گیا!' : 'Folders backup downloaded!');
  };

  const activeFolder = folders.find((f) => f.id === activeFolderId);
  const activeItems = folderItems.filter((i) => {
    const inFolder = activeFolderId ? i.folderId === activeFolderId : true;
    const matchesSearch =
      searchQuery === '' ||
      i.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (i.arabicText && i.arabicText.includes(searchQuery)) ||
      (i.translation && i.translation.includes(searchQuery)) ||
      (i.userNotes && i.userNotes.includes(searchQuery));
    return inFolder && matchesSearch;
  });

  const getItemIcon = (type: FolderItem['type']) => {
    switch (type) {
      case 'ayat':
        return <BookOpen className="w-4 h-4 text-[#087F5B]" />;
      case 'hadith':
        return <Scroll className="w-4 h-4 text-[#C9A44C]" />;
      case 'dua':
        return <Sparkles className="w-4 h-4 text-[#26364A]" />;
      case 'zakat':
        return <Coins className="w-4 h-4 text-[#C9A44C]" />;
      default:
        return <FileText className="w-4 h-4 text-[#333333]" />;
    }
  };

  return (
    <div className="space-y-7 pb-20">
      {/* View Header */}
      <div className="noor-card islamic-pattern-hero flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-5 sm:p-6 overflow-hidden">
        <div>
          <div className="flex items-center gap-2">
            {activeFolderId && (
              <button
                onClick={() => setActiveFolderId(null)}
                className="p-1.5 rounded-lg btn-secondary-noor text-[#26364A] cursor-pointer"
                title="Back to all folders"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className={`font-bold text-[#174C3A] tracking-tight ${language === 'ur' ? 'font-urdu' : ''}`}>
              {activeFolder
                ? (language === 'ur' ? activeFolder.nameUrdu : activeFolder.name)
                : (language === 'ur' ? 'میرے محفوظ شدہ فولڈرز' : 'My Organized Folders')}
            </h2>
          </div>
          <p className={`text-body text-[#333333] mt-0.5 ${language === 'ur' ? 'font-urdu' : ''}`}>
            {activeFolder
              ? activeFolder.description
              : (language === 'ur'
                ? 'اپنی پسند کے مطابق قرآنی آیات، احادیث، دعائیں اور زکوٰۃ کے حسابات کو الگ الگ فولڈرز میں ترتیب دیں۔'
                : 'Organize verses, hadiths, duas, and notes into your personalized folders.')}
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          {!activeFolderId && (
            <button
              onClick={() => setIsCreatingFolder(true)}
              className="px-4 py-2 rounded-xl btn-primary-noor btn-text flex items-center gap-1.5 cursor-pointer"
              style={{ backgroundColor: currentTheme.primary }}
            >
              <Plus className="w-4 h-4" />
              <span>{language === 'ur' ? 'نیا فولڈر بنائیں' : 'New Folder'}</span>
            </button>
          )}

          <button
            onClick={handleExportData}
            className="px-3.5 py-2 rounded-xl btn-secondary-noor btn-text cursor-pointer flex items-center gap-1.5"
            title="Download JSON Backup"
          >
            <Download className="w-4 h-4 text-[#087F5B]" />
            <span className="hidden sm:inline">{language === 'ur' ? 'بیک اپ' : 'Backup'}</span>
          </button>
        </div>
      </div>

      {/* CREATE NEW FOLDER FORM DIALOG */}
      {isCreatingFolder && (
        <form
          onSubmit={handleCreateNewFolder}
          className="noor-card p-5 shadow-lg space-y-4 animate-in fade-in"
          style={{ borderColor: 'rgba(201, 164, 76, 0.55)' }}
        >
          <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: currentTheme.borderColor }}>
            <h3 className="font-bold text-[#C49A45]">
              {language === 'ur' ? 'نیا فولڈر شامل کریں' : 'Create New Collection Folder'}
            </h3>
            <button
              type="button"
              onClick={() => setIsCreatingFolder(false)}
              className="small-label text-[#333333] hover:text-[#26364A] cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="small-label text-[#333333] font-semibold block mb-1">
                فولڈر کا نام (اردو):
              </label>
              <input
                type="text"
                required
                value={newFolderNameUrdu}
                onChange={(e) => setNewFolderNameUrdu(e.target.value)}
                placeholder="مثال: صبح کے اذکار، سورہ کہف وغیرہ"
                className="w-full text-body p-2.5 rounded-xl border border-[#E6DFD1] bg-[#FBF8F1] text-[#26364A] focus:outline-none focus:ring-1 focus:ring-[#087F5B]"
              />
            </div>
            <div>
              <label className="small-label text-[#333333] font-semibold block mb-1">
                Folder Name (English):
              </label>
              <input
                type="text"
                value={newFolderNameEn}
                onChange={(e) => setNewFolderNameEn(e.target.value)}
                placeholder="e.g. Morning Adhkar"
                className="w-full text-body p-2.5 rounded-xl border border-[#E6DFD1] bg-[#FBF8F1] text-[#26364A] focus:outline-none focus:ring-1 focus:ring-[#087F5B]"
              />
            </div>
          </div>

          <div>
            <label className="small-label text-[#333333] font-semibold block mb-1">
              {language === 'ur' ? 'مختصر تفصیل:' : 'Description:'}
            </label>
            <input
              type="text"
              value={newFolderDesc}
              onChange={(e) => setNewFolderDesc(e.target.value)}
              placeholder={language === 'ur' ? 'اس فولڈر کے مقاصد...' : 'Purpose of this folder...'}
              className="w-full text-body p-2.5 rounded-xl border border-[#E6DFD1] bg-[#FBF8F1] text-[#26364A] focus:outline-none focus:ring-1 focus:ring-[#087F5B]"
            />
          </div>

          <div>
            <label className="small-label text-[#333333] font-semibold block mb-1.5">
              {language === 'ur' ? 'فولڈر کا رنگ منتخب کریں:' : 'Color Tag:'}
            </label>
            <div className="flex items-center gap-2">
              {colors.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setNewFolderColor(c)}
                  className={`w-7 h-7 rounded-full transition-transform cursor-pointer ${
                    newFolderColor === c ? 'scale-110 ring-2 ring-[#C9A44C]' : 'opacity-80'
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t" style={{ borderColor: currentTheme.borderColor }}>
            <button
              type="button"
              onClick={() => setIsCreatingFolder(false)}
              className="px-4 py-2 rounded-xl btn-secondary-noor btn-text cursor-pointer"
            >
              {language === 'ur' ? 'منسوخ' : 'Cancel'}
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl btn-primary-noor btn-text cursor-pointer"
              style={{ backgroundColor: currentTheme.primary }}
            >
              {language === 'ur' ? 'تخلیق کریں' : 'Create Folder'}
            </button>
          </div>
        </form>
      )}

      {/* OVERVIEW OF ALL FOLDERS (When no folder is opened) */}
      {!activeFolderId && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {folders.map((f) => {
            const countInThis = folderItems.filter((i) => i.folderId === f.id).length;
            return (
              <div
                key={f.id}
                onClick={() => setActiveFolderId(f.id)}
                className="noor-card noor-card-interactive p-5 cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-xs"
                      style={{ backgroundColor: f.color, boxShadow: '0 0 0 2px rgba(201, 164, 76, 0.35)' }}
                    >
                      <FolderHeart className="w-5 h-5" />
                    </div>
                    <span className="small-label font-bold px-2.5 py-1 rounded-full gold-pill">
                      {countInThis} {language === 'ur' ? 'اشیاء' : 'items'}
                    </span>
                  </div>

                  <h3 className={`font-bold text-[#1D5945] group-hover:text-[#174C3A] transition-colors ${language === 'ur' ? 'font-urdu' : ''}`}>
                    {language === 'ur' ? f.nameUrdu : f.name}
                  </h3>
                  <p className={`text-body text-[#333333] mt-1 line-clamp-2 ${language === 'ur' ? 'font-urdu' : ''}`}>
                    {f.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t flex items-center justify-between small-label text-[#333333]" style={{ borderColor: currentTheme.borderColor }}>
                  <span>{language === 'ur' ? 'کھولنے کے لیے کلک کریں' : 'Click to view'}</span>
                  <ChevronRight className="w-4 h-4 text-[#087F5B] group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* INSIDE AN ACTIVE FOLDER */}
      {activeFolder && (
        <div className="space-y-4">
          {/* Active Folder Actions Bar */}
          <div className="noor-card p-3 flex items-center justify-between gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#333333]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={language === 'ur' ? 'اس فولڈر میں تلاش کریں...' : 'Search inside folder...'}
                className="w-full pl-9 pr-3 py-2 text-body rounded-xl border border-[#E6DFD1] bg-[#FBF8F1] text-[#26364A] focus:outline-none focus:ring-1 focus:ring-[#087F5B]"
              />
            </div>

            <button
              onClick={() => {
                if (window.confirm(language === 'ur' ? 'کیا آپ واقعی یہ فولڈر حذف کرنا چاہتے ہیں؟' : 'Are you sure you want to delete this folder?')) {
                  deleteFolder(activeFolder.id);
                  setActiveFolderId(null);
                }
              }}
              className="p-2.5 rounded-xl border border-red-200 text-red-700 hover:bg-red-50 btn-text flex items-center gap-1 transition-colors cursor-pointer"
              title="Delete folder"
            >
              <Trash2 className="w-4 h-4" />
              <span className="hidden sm:inline">{language === 'ur' ? 'فولڈر حذف کریں' : 'Delete'}</span>
            </button>
          </div>

          {/* Items in folder */}
          {activeItems.length === 0 ? (
            <div className="noor-card text-center py-12 p-6 text-[#333333]">
              <FolderIcon className="w-8 h-8 mx-auto text-[#E6DFD1] mb-2" />
              <p className="text-body">
                {language === 'ur'
                  ? 'اس فولڈر میں فی الحال کوئی مواد موجود نہیں ہے۔ تلاوت یا احادیث کے سیکشن سے کسی بھی آیت یا دعا کو یہاں محفوظ کر سکتے ہیں!'
                  : 'This folder is currently empty. You can save ayats, hadiths, and duas here from other tabs!'}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {activeItems.map((item) => (
                <div
                  key={item.id}
                  className="noor-card p-5 space-y-3"
                >
                  {/* Item Header */}
                  <div className="flex items-center justify-between gap-2 border-b pb-2.5" style={{ borderColor: currentTheme.borderColor }}>
                    <div className="flex items-center gap-2 min-w-0 flex-wrap">
                      <div className="p-1.5 rounded-lg bg-[#EDF4F0] flex-shrink-0">
                        {getItemIcon(item.type)}
                      </div>
                      <h4 className="font-bold text-[#243447] truncate">
                        {item.title}
                      </h4>
                      {item.source && (
                        <span className="small-label gold-pill px-2.5 py-0.5 rounded-full">
                          {item.source}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => removeItemFromFolder(item.id)}
                      className="p-1.5 text-[#333333] hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors cursor-pointer flex-shrink-0"
                      title="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Arabic */}
                  {item.arabicText && (
                    <div className="bg-[#FBF8F1] border border-[#E6DFD1] p-4 rounded-2xl text-right">
                      <p
                        className="arabic-dua text-[#26364A]"
                        style={fontSizeScale === 1 ? undefined : { fontSize: `${1.625 * fontSizeScale}rem` }}
                        dir="rtl"
                      >
                        {item.arabicText}
                      </p>
                    </div>
                  )}

                  {/* Translation */}
                  {item.translation && (
                    <p className={language === 'ur' ? 'urdu-translation text-[#26364A] text-right' : 'text-body text-[#333333]'} dir={language === 'ur' ? 'rtl' : 'ltr'}>
                      {item.translation}
                    </p>
                  )}

                  {/* Personal Notes / Reflection */}
                  <div className="pt-2 border-t" style={{ borderColor: currentTheme.borderColor }}>
                    {editingItemId === item.id ? (
                      <div className="space-y-2">
                        <textarea
                          value={editingNoteText}
                          onChange={(e) => setEditingNoteText(e.target.value)}
                          placeholder={language === 'ur' ? 'اپنی یاددہانی یا نیت لکھیں...' : 'Add your thoughts or note...'}
                          rows={2}
                          className="w-full text-body p-2.5 rounded-xl border border-[#E6DFD1] bg-[#FBF8F1] text-[#26364A] focus:outline-none focus:ring-1 focus:ring-[#087F5B]"
                        />
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => setEditingItemId(null)}
                            className="px-3 py-1.5 btn-text btn-secondary-noor rounded-lg cursor-pointer"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={() => {
                              updateItemNotes(item.id, editingNoteText);
                              setEditingItemId(null);
                            }}
                            className="px-3.5 py-1.5 btn-text btn-primary-noor rounded-lg flex items-center gap-1 cursor-pointer"
                            style={{ backgroundColor: currentTheme.primary }}
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Save Note</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between gap-2 text-body">
                        <div className="text-[#333333] italic">
                          {item.userNotes ? (
                            <span>💡 {item.userNotes}</span>
                          ) : (
                            <span className="small-label text-[#333333]">{language === 'ur' ? 'کوئی نوٹ نہیں لکھا گیا' : 'No personal note'}</span>
                          )}
                        </div>
                        <button
                          onClick={() => {
                            setEditingItemId(item.id);
                            setEditingNoteText(item.userNotes || '');
                          }}
                          className="small-label font-medium text-[#087F5B] hover:underline flex items-center gap-1 cursor-pointer flex-shrink-0"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>{item.userNotes ? (language === 'ur' ? 'تبدیل کریں' : 'Edit') : (language === 'ur' ? 'نوٹ لکھیں' : 'Add Note')}</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
