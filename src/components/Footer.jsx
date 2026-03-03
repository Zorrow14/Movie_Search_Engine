export default function Footer() {
    return (
        <footer className="mt-auto py-8 text-center border-t border-white/5">
            <p className="text-slate-500 text-sm">
                <span className="text-gradient-cyan font-semibold">CineSearch</span>
                {' '}— Built with React & OMDb API
            </p>
            <p className="text-slate-600 text-xs mt-1">
                Movie data provided by{' '}
                <a
                    href="https://www.omdbapi.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-500 hover:text-[#22d3ee] transition-colors duration-200"
                >
                    OMDb API
                </a>
            </p>
        </footer>
    );
}
