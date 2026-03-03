import { AnimatePresence, motion } from 'framer-motion';
import MediaCard from './MediaCard';

const cardVariants = {
    hidden: { opacity: 0, y: 24, scale: 0.96 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            delay: i * 0.04,
            duration: 0.35,
            ease: [0.25, 0.1, 0.25, 1],
        },
    }),
    exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } },
};

export default function MediaGrid({ movies, onCardClick }) {
    if (!movies || movies.length === 0) return null;

    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            <AnimatePresence mode="popLayout">
                {movies.map((movie, i) => (
                    <motion.div
                        key={movie.imdbID}
                        custom={i}
                        variants={cardVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        layout
                    >
                        <MediaCard movie={movie} onClick={onCardClick} />
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
}
