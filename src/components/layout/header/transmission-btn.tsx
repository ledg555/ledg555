import { motion } from "motion/react";
import { HiOutlineSignal } from "react-icons/hi2";
import { useTranslation } from "react-i18next";
import { useAudioStore } from "../../../store/audio";
import { useThemeStore } from "../../../store/theme";

export function TransmissionBtn() {
  const { isSoundActive, toggleSound, playSfx } = useAudioStore();
  const { isDarkTheme } = useThemeStore();
  const { i18n } = useTranslation();
  const isEs = i18n.language === "es";

  const handleClick = () => {
    if (!isSoundActive) {
      playSfx("chirp");
    } else {
      playSfx("click");
    }
    toggleSound();
  };

  const titleText = isSoundActive
    ? isEs
      ? "Transmisiones: activadas (Clic para silenciar)"
      : "Transmissiones: active (Click to mute)"
    : isEs
      ? "Transmisiones: En silencio (Clic para activar)"
      : "Transmissions: Muted (Click to activate)";

  return (
    <div
      className="relative flex items-center justify-center select-none"
      title={titleText}
    >
      {/* Outer Sci-Fi Bezel Socket (Matte Ceramic/Metal Housing) */}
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
          {/* Physical Matte Button Cap */}
          <motion.button
            onClick={handleClick}
            type="button"
            aria-label={titleText}
            aria-pressed={isSoundActive}
            data-active={isSoundActive}
            className="
              relative w-full h-full rounded-full flex justify-center items-center cursor-pointer outline-none overflow-hidden
              transition-colors duration-300 bg-btn-cap border-b border-b-btn-cap-border-b shadow-[0_3px_0_#6b7685,0_4px_5px_rgba(0,0,0,0.35),inset_0_1px_1px_rgba(255,255,255,0.9),inset_0_-2px_2px_rgba(0,0,0,0.35)] dark:shadow-[0_3px_0_#0a0c0e,0_4px_6px_rgba(0,0,0,0.6),inset_0_1px_2px_rgba(255,255,255,0.15),inset_0_-2px_2px_rgba(0,0,0,0.5)] active:shadow-[0_0px_0_#6f7b8b,inset_0_2px_4px_rgba(0,0,0,0.6)]
            "
            animate={{
              y: isSoundActive ? 2 : 0,
            }}
            whileHover={{
              scale: isSoundActive ? 0.98 : 1.03,
            }}
            whileTap={{
              y: 3,
              scale: 0.97,
            }}
            transition={{
              type: "spring",
              stiffness: 250,
              damping: 15,
            }}
          >
            {/* Concentric Milled Tactile Groove */}
            <div className="absolute inset-0.75 rounded-full border border-black/25 dark:border-white/10 pointer-events-none" />

            {/* Active Status Backlight Glow */}
            {/* {isSoundActive && (
              <div
                className={`pointer-events-none absolute inset-0 rounded-full animate-pulse opacity-60 ${isDarkTheme
                  ? "bg-[#ff9c10]/80 shadow-[0_0_10px_#ff9c10]"
                  : "bg-[#00e676]/25 shadow-[0_0_10px_#00e676]"
                  }`}
              />
            )} */}

            {/* Signal Icon */}
            <HiOutlineSignal data-active={isSoundActive}
              className="
                relative z-10 text-[18px] sm:text-[20px] transition-all duration-300 text-fg/70 data-[active=true]:text-hull-safe data-[active=true]:drop-shadow-[0_0_6px_var(--hull-safe)]
              "
            />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
