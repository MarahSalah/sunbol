export function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <div className="mx-auto mb-4 flex items-center justify-center">
            <img
              src="/src/imports/Screenshot_2026-05-13_194528.png"
              alt="مجموعة شركات رائد أبو سنبل"
              className="h-20 w-auto object-contain"
            />
          </div>
          <h3 className="text-2xl mb-2" style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 700 }}>
            مجموعة شركات رائد أبو سنبل
          </h3>
          <p className="text-lg text-[#E10600]" style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 500 }}>
            فاهمين طريقك وطريقتك
          </p>
        </div>

        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-white/60 mb-2" style={{ fontFamily: 'Cairo, sans-serif' }}>
            © 2026 مجموعة شركات رائد أبو سنبل. جميع الحقوق محفوظة.
          </p>
          <p className="text-white/40 text-sm" style={{ fontFamily: 'Cairo, sans-serif' }}>
            Powered by: M.Salah for Websites
          </p>
        </div>
      </div>
    </footer>
  );
}