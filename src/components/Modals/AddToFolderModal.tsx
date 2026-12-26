import React, { useState } from 'react';
import {
  X,
  FolderPlus,
  Check,
  FolderHeart,
  Plus,
  BookOpen,
  Scroll,
  HeartHandshake
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';

export const AddToFolderModal: React.FC = () => {
  const {
    itemToSave,
    closeSaveModal,
    folders,
    createFolder,
    addItemToFolder,
    language
  } = useApp();
  const { currentTheme } = useTheme();

  const [selectedFolderId, setSelectedFolderId] = useState<string>(
    folders.length > 0 ? folders[0].id : ''
  );
  const [personalNote, setPersonalNote] = useState<string>('');
  const [isCreatingNewFolder, setIsCreatingNewFolder] = useState<boolean>(false);
  const [newFolderNameUrdu, setNewFolderNameUrdu] = useState<string>('');
  const [newFolderNameEn, setNewFolderNameEn] = useState<string>('');
  const [newFolderColor, setNewFolderColor] = useState<string>('#0D9488');

  if (!itemToSave) return null;

  const handleSave = () => {
    let targetId = selectedFolderId;
    if (isCreatingNewFolder && (newFolderNameUrdu || newFolderNameEn)) {
      const created = createFolder(
        newFolderNameEn || newFolderNameUrdu,
        newFolderNameUrdu || newFolderNameEn,
        'Personal collection',
        newFolderColor
      );
      targetId = created.id;
    }

    if (!targetId && folders.length > 0) {
      targetId = folders[0].id;
    }

    if (targetId) {
      addItemToFolder(
        targetId,
        itemToSave.type,
        itemToSave.title,
        itemToSave.arabicText,
        itemToSave.translation,
        itemToSave.source,
        personalNote
      );
      closeSaveModal();
    }
  };

  const colors = ['#087F5B', '#0369A1', '#C9A44C', '#3F6B28', '#17324D', '#B91C1C'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#17324D]/40 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border overflow-hidden" style={{ borderColor: currentTheme.borderColor }}>
        {/* Header */}
        <div className="px-5 py-4 border-b flex items-center justify-between islamic-pattern-hero" style={{ borderColor: currentTheme.borderColor }}>
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl text-white shadow-xs" style={{ backgroundColor: currentTheme.primary }}>
              <FolderHeart className="w-5 h-5 text-[#F6E4B0]" />
            </div>
            <div>
              <h3 className={`font-extrabold text-[#174C3A] ${language === 'ur' ? 'font-urdu' : ''}`}>
                {language === 'ur' ? 'فولڈر میں محفوظ کریں' : 'Save to Folder'}
              </h3>
              <p className="small-label text-[#49637A] truncate max-w-[240px]">
                {itemToSave.title}
              </p>
            </div>
          </div>
          <button
            onClick={closeSaveModal}
            className="p-1.5 rounded-xl text-[#49637A] hover:text-[#17324D] hover:bg-white/80 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
          {/* Item Preview */}
          <div className="p-3.5 rounded-2xl bg-[#FBF8F1] border border-[#E6DFD1] text-body text-[#17324D]">
            {itemToSave.arabicText && (
              <p className="arabic-dua text-right text-[#17324D] line-clamp-2 mb-1" dir="rtl">
                {itemToSave.arabicText}
              </p>
            )}
            <p className={`line-clamp-2 ${language === 'ur' ? 'urdu-translation text-[#1E364D] text-right' : 'text-body text-[#49637A] italic'}`} dir={language === 'ur' ? 'rtl' : 'ltr'}>
              {itemToSave.translation}
            </p>
          </div>

          {/* Folder Selection / Create new */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="small-label font-semibold text-[#17324D]">
                {language === 'ur' ? 'فولڈر منتخب کریں:' : 'Select Folder:'}
              </label>
              <button
                type="button"
                onClick={() => setIsCreatingNewFolder(!isCreatingNewFolder)}
                className="small-label font-bold flex items-center gap-1 hover:underline cursor-pointer"
                style={{ color: currentTheme.primary }}
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{isCreatingNewFolder ? (language === 'ur' ? 'موجودہ فہرست' : 'Cancel') : (language === 'ur' ? 'نیا فولڈر بنائیں' : 'New Folder')}</span>
              </button>
            </div>

            {isCreatingNewFolder ? (
              <div className="p-3.5 rounded-2xl border border-dashed border-[#C9A44C]/60 bg-[#FBF8F1] space-y-2.5 animate-in fade-in">
                <div>
                  <label className="small-label text-[#49637A] font-medium block mb-1">فولڈر کا نام (اردو):</label>
                  <input
                    type="text"
                    value={newFolderNameUrdu}
                    onChange={(e) => setNewFolderNameUrdu(e.target.value)}
                    placeholder="مثال: میری پسندیدہ دعائیں"
                    className="w-full text-body p-2.5 rounded-xl border border-[#E6DFD1] bg-white focus:outline-none focus:ring-2 focus:ring-[#087F5B]/30"
                  />
                </div>
                <div>
                  <label className="small-label text-[#49637A] font-medium block mb-1">Folder Name (English):</label>
                  <input
                    type="text"
                    value={newFolderNameEn}
                    onChange={(e) => setNewFolderNameEn(e.target.value)}
                    placeholder="e.g. My Favorite Duas"
                    className="w-full text-body p-2.5 rounded-xl border border-[#E6DFD1] bg-white focus:outline-none focus:ring-2 focus:ring-[#087F5B]/30"
                  />
                </div>
                <div>
                  <label className="small-label text-[#49637A] font-medium block mb-1.5">رنگ منتخب کریں:</label>
                  <div className="flex items-center gap-2">
                    {colors.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setNewFolderColor(c)}
                        className={`w-6 h-6 rounded-full transition-transform cursor-pointer ${
                          newFolderColor === c ? 'scale-110 ring-2 ring-[#17324D]' : 'opacity-85'
                        }`}
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {folders.map((f) => (
                  <label
                    key={f.id}
                    className={`flex items-center justify-between p-2.5 rounded-xl border cursor-pointer transition-colors ${
                      selectedFolderId === f.id
                        ? 'bg-[#EDF4F0] border-[#087F5B]/50 font-semibold'
                        : 'border-[#E6DFD1] hover:bg-[#FBF8F1]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-3 h-3 rounded-full" style={{ backgroundColor: f.color }} />
                      <span className="text-body text-[#17324D]">
                        {language === 'ur' ? f.nameUrdu : f.name}
                      </span>
                    </div>
                    <input
                      type="radio"
                      name="folderSelect"
                      checked={selectedFolderId === f.id}
                      onChange={() => setSelectedFolderId(f.id)}
                      className="accent-[#087F5B]"
                    />
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Personal Reflection Note */}
          <div>
            <label className="small-label font-semibold text-[#17324D] block mb-1">
              {language === 'ur' ? 'ذاتی نوٹ یا نیت (اختیاری):' : 'Personal Reflection / Note (Optional):'}
            </label>
            <textarea
              value={personalNote}
              onChange={(e) => setPersonalNote(e.target.value)}
              placeholder={language === 'ur' ? 'اس آیت یا حدیث سے متعلق اپنی یاددہانی لکھیں...' : 'Add a reminder or thought...'}
              rows={2}
              className="w-full text-body p-2.5 rounded-xl border border-[#E6DFD1] focus:outline-none focus:ring-2 focus:ring-[#087F5B]/30 resize-none"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t bg-[#FBF8F1] flex items-center justify-end gap-2" style={{ borderColor: currentTheme.borderColor }}>
          <button
            type="button"
            onClick={closeSaveModal}
            className="px-4 py-2 rounded-xl btn-text btn-secondary-noor cursor-pointer"
          >
            {language === 'ur' ? 'منسوخ' : 'Cancel'}
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-4 py-2 rounded-xl btn-text btn-primary-noor active:scale-95 flex items-center gap-1.5 cursor-pointer"
          >
            <Check className="w-4 h-4" />
            <span>{language === 'ur' ? 'محفوظ کریں' : 'Save'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
