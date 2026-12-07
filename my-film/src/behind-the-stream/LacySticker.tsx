import { useCurrentFrame } from "remotion";
import { performancePose } from "./lacy-poses";
import { lacyLook } from "./looks/lacy-adapt-cb0Szw31nBo-0018500-v01";
import { StickFigure } from "./rig";

export const stickerFrames = 72;

export function LacySticker() {
  const phase = (useCurrentFrame() / stickerFrames) * Math.PI * 2;
  const follow = 0.5 - 0.5 * Math.cos(phase);
  const pose = performancePose(2.76 + follow * 0.6);
  return (
    <svg
      viewBox="0 0 512 512"
      width="100%"
      height="100%"
      aria-label="Lacy cheering with both arms raised. It's in!"
    >
      <defs>
        <filter
          id="sticker-outline"
          x="-25%"
          y="-25%"
          width="150%"
          height="150%"
          colorInterpolationFilters="sRGB"
        >
          <feMorphology
            in="SourceAlpha"
            operator="dilate"
            radius="8"
            result="outline"
          />
          <feFlood floodColor="#fff3df" result="white" />
          <feComposite in="white" in2="outline" operator="in" result="border" />
          <feMerge>
            <feMergeNode in="border" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <clipPath id="sticker-waist">
          <rect width="512" height="369" rx="21" />
        </clipPath>
      </defs>
      <g filter="url(#sticker-outline)">
        <g clipPath="url(#sticker-waist)">
          <StickFigure
            look={lacyLook}
            pose={pose}
            x={256}
            y={333 - follow * 12}
            scale={1.38}
          />
        </g>
        <path
          d="M 114 331 Q 254 352 398 330 L 417 388 L 397 440 Q 257 470 112 440 L 96 387 Z"
          fill="#211a2c"
          stroke="#341d2d"
          strokeWidth="5"
        />
        <path
          d="M 118 349 Q 248 369 393 347"
          fill="none"
          stroke="#f6a3bf"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <text
          x="256"
          y="424"
          textAnchor="middle"
          fill="#fff3df"
          fontFamily="Arial, sans-serif"
          fontSize="71"
          fontWeight="900"
          letterSpacing="-3"
        >
          IT’S IN!
        </text>
      </g>
      <path
        d="M 92 148 l -10 -19 M 72 168 l -23 -6 M 421 138 l 12 -20 M 443 163 l 24 -8"
        stroke="#fff3df"
        fill="none"
        strokeWidth={8 - follow * 2}
        strokeLinecap="round"
        transform={`translate(0 ${-follow * 12})`}
      />
    </svg>
  );
}
