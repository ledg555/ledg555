import { motion } from "motion/react";
import { useTranslation } from "react-i18next";
import { MxIcon } from "../../../assets/icons/mx";
import { UsIcon } from "../../../assets/icons/us";
import { useAudioStore } from "../../../store/audio";

export function LangBtn() {
  const { i18n } = useTranslation();
  const { isSoundActive, playSfx } = useAudioStore();

  const isEs = i18n.language === "es";
  const Icon = isEs ? MxIcon : UsIcon;

  const handleToggleLang = () => {
    if (isSoundActive) {
      playSfx("click");
    }
    i18n.changeLanguage(isEs ? "en" : "es");
  };

  const titleText = isEs
    ? "Idioma: Es (Clic para cambiar a En)"
    : "Language: En (Click to switch to Es)";

  return (
    <div
      className="relative flex items-center justify-center select-none"
      title={titleText}
    >
      {/* Outer Sci-Fi Bezel Socket (Matte Housing with screen-warn Accent) */}
      <div
        className="
          relative w-12 h-12 rounded-full flex justify-center items-center p-1.5
          transition-colors duration-300 bg-btn-bezel shadow-[inset_0_0px_3px_rgba(0,0,0,0.6),0_2px_4px_rgba(0,0,0,0.25)] dark:shadow-[inset_0_0px_4px_rgba(0,0,0,0.9),0_2px_4px_rgba(0,0,0,0.6)]
        "
      >
        {/* Screws on bezel */}
        <span className="absolute top-0.5 left-1/2 -translate-x-1/2 w-0.75 h-0.75 bg-btn-screw rounded-full" />
        <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-0.75 h-0.75 bg-btn-screw rounded-full" />
        <span className="absolute top-1/2 left-0.5 -translate-y-1/2 w-0.75 h-0.75 bg-btn-screw rounded-full" />
        <span className="absolute top-1/2 right-0.5 -translate-y-1/2 w-0.75 h-0.75 bg-btn-screw rounded-full" />

        {/* Inner socket well */}
        <div className="flex justify-center items-center w-full h-full p-[2.5px] rounded-full bg-btn-well shadow-[inset_0_3px_6px_rgba(0,0,0,0.95)] overflow-hidden">
          {/* Physical Matte Momentary Push Button Cap */}
          <motion.button
            onClick={handleToggleLang}
            type="button"
            aria-label={titleText}
            className="
              relative w-full h-full rounded-full flex justify-center items-center cursor-pointer outline-none overflow-hidden
              transition-colors duration-300 bg-btn-cap border-b border-b-btn-cap-border-b shadow-[0_3px_0_#6b7685,0_4px_5px_rgba(0,0,0,0.35),inset_0_1px_1px_rgba(255,255,255,0.9),inset_0_-2px_2px_rgba(0,0,0,0.35)] dark:shadow-[0_3px_0_#0a0c0e,0_4px_6px_rgba(0,0,0,0.6),inset_0_1px_2px_rgba(255,255,255,0.15),inset_0_-2px_2px_rgba(0,0,0,0.5)] active:shadow-[0_0px_0_#6f7b8b,inset_0_2px_4px_rgba(0,0,0,0.6)]"
            whileHover={{ scale: 1.03 }}
            whileTap={{
              y: 3,
              scale: 0.97,
            }}
            transition={{ type: "spring", stiffness: 600, damping: 25 }}
          >
            {/* Concentric Milled Tactile Groove */}
            <div className="absolute inset-0.75 rounded-full border border-black/25 dark:border-white/10 pointer-events-none" />

            {/* Inner Emblem Badge: Sci-Fi Tactical Flag Badge with subtle matrix overlay */}
            <div className="relative z-10 flex justify-center items-center w-5 h-5 sm:w-6 sm:h-6 rounded-full overflow-hidden dark:shadow-[0_0_4px_rgba(245,158,11,0.25)]">
              <Icon className="w-3/4 h-3/4 overflow-visible text-hull-safe" />
              {/* Sci-Fi Tactical Matte Filter Overlay */}
              {/* <div className="absolute inset-0 bg-hull-safe/10 mix-blend-color pointer-events-none" /> */}
              {/* <div className="absolute inset-0 shadow-[inset_0_0_1px_rgba(0,0,0,0.5)] pointer-events-none" /> */}
            </div>
          </motion.button>
        </div>
      </div>
    </div>
  );
}
