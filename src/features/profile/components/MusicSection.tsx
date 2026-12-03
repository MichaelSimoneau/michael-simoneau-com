import React from "react";
import { motion } from "framer-motion";
import { musicPlaylist } from "../../../data/playlists";
import { PlaylistAudioPlayer } from "../../../ui/players";

export const MusicSection: React.FC = () => {
  return (
    <div id="music" className="relative p-0 m-0">
      <div className="relative z-10 overflow-hidden bg-gradient-to-b from-black/65 via-gray-950/75 to-transparent px-4 pt-16 md:pt-24 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="container mx-auto max-w-5xl text-center"
        >
          <p className="text-sm sm:text-base uppercase tracking-[0.28em] text-cyan-300/85 mb-4">
            Music
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
            Mike <span className="text-cyan-400">Crane</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-200 max-w-3xl mx-auto mb-3">
            A few unreleased tracks, available exclusively on this site.
          </p>

          <div className="text-left max-w-4xl mx-auto">
            <PlaylistAudioPlayer tracks={musicPlaylist} className="max-w-4xl" />
          </div>
        </motion.div>
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-b from-transparent via-black/20 to-black/45" />
      </div>
    </div>
  );
};
