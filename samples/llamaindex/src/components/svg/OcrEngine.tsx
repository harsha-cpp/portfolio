import type { SVGProps } from "react";
import { cn } from "@/lib/cn";
import { AutoplayVideo } from "@/components/ui/AutoplayVideo";

/** Isometric OCR-engine card stack (hand-ported: contains <foreignObject> videos). */
export function OcrEngine(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={588}
      height={588}
      viewBox="0 0 588 588"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      xmlnsXlink="http://www.w3.org/1999/xlink"
      {...props}
      className={cn("ocr-engine", props.className)}
    >
      {" "}
      <g className="ocr-engine-step" id="ocr-engine-step3">
        {" "}
        <g className="ocr-engine-step-shadow" id="ocr-engine-step3-shadow">
          {" "}
          <path d="M293.258 373L514.96 245L514.96 255L293.258 383L293.258 373Z" fill="white" />{" "}
          <path d="M71.2578 244.871L293.258 373L293.258 382.957L71.2578 254.828L71.2578 244.871Z" fill="white" />{" "}
          <path
            d="M514.96 245V255L293.258 383L293.258 382L514.094 254.5V245.5L514.96 245Z"
            fill="#E1E1E1"
            className="ocr-engine-step-shadow-stroke"
            strokeWidth="0"
          />{" "}
          <path
            d="M72.1238 245.5L72.1238 254.5L293.258 382V383L71.2578 255L71.2578 245L72.1238 245.5Z"
            fill="#E1E1E1"
            className="ocr-engine-step-shadow-stroke"
            strokeWidth="0"
          />{" "}
          <path
            d="M293.258 382V373"
            stroke="#E1E1E1"
            strokeLinejoin="bevel"
            className="ocr-engine-step-shadow-stroke"
          />{" "}
          <path
            d="M71.457 245L293.16 117L514.862 245L293.16 373L71.457 245Z"
            fill="white"
            className="ocr-engine-step-shadow-plane"
          />{" "}
          <path
            d="M71.457 245L293.16 117L514.862 245L293.16 373L71.457 245Z"
            stroke="#E1E1E1"
            strokeLinejoin="bevel"
            className="ocr-engine-step-shadow-stroke"
          />{" "}
        </g>{" "}
        <g className="ocr-engine-step-main" id="ocr-engine-step3-main">
          {" "}
          <path d="M293.258 334L514.96 206L514.96 246L293.258 374L293.258 334Z" fill="white" />{" "}
          <path d="M514.96 206V246L293.258 374L293.258 373L514.094 245.5V206.5L514.96 206Z" fill="currentColor" />{" "}
          <path d="M293.258 354L514.96 226" stroke="currentColor" />{" "}
          <circle
            cx="4"
            cy="4"
            r="3"
            transform="matrix(0.866025 -0.5 2.20305e-08 1 345.219 320)"
            fill="currentColor"
            stroke="white"
            strokeWidth="2"
          />{" "}
          <circle
            cx="4"
            cy="4"
            r="3"
            transform="matrix(0.866025 -0.5 2.20305e-08 1 359.074 312)"
            fill="currentColor"
            stroke="white"
            strokeWidth="2"
          />{" "}
          <circle
            cx="4"
            cy="4"
            r="3"
            transform="matrix(0.866025 -0.5 2.20305e-08 1 372.934 304)"
            fill="currentColor"
            stroke="white"
            strokeWidth="2"
          />{" "}
          <circle
            cx="4"
            cy="4"
            r="3"
            transform="matrix(0.866025 -0.5 2.20305e-08 1 483.785 240)"
            fill="currentColor"
            stroke="white"
            strokeWidth="2"
          />{" "}
          <path d="M71.2578 206L293.258 334L293.258 374L71.2578 246L71.2578 206Z" fill="white" />{" "}
          <path
            d="M72.1238 206.5L72.1238 245.5L293.258 373V374L71.2578 246L71.2578 206L72.1238 206.5Z"
            fill="currentColor"
          />{" "}
          <path d="M71.2578 226L293.258 354" stroke="currentColor" />{" "}
          <circle
            cx="4"
            cy="4"
            r="3"
            transform="matrix(0.866025 0.5 -2.20305e-08 1 123.219 252)"
            fill="currentColor"
            stroke="white"
            strokeWidth="2"
          />{" "}
          <circle
            cx="4"
            cy="4"
            r="3"
            transform="matrix(0.866025 0.5 -2.20305e-08 1 150.934 268)"
            fill="currentColor"
            stroke="white"
            strokeWidth="2"
          />{" "}
          <circle
            cx="4"
            cy="4"
            r="3"
            transform="matrix(0.866025 0.5 -2.20305e-08 1 234.07 316)"
            fill="currentColor"
            stroke="white"
            strokeWidth="2"
          />{" "}
          <circle
            cx="4"
            cy="4"
            r="3"
            transform="matrix(0.866025 0.5 -2.20305e-08 1 178.645 284)"
            fill="currentColor"
            stroke="white"
            strokeWidth="2"
          />{" "}
          <path d="M293.258 373L293.258 334" stroke="currentColor" strokeLinejoin="bevel" />{" "}
          <g clipPath="url(#clip2_31_2)">
            {" "}
            <path d="M71.457 206L293.16 78L514.862 206L293.16 334L71.457 206Z" fill="white" />{" "}
            <rect
              width="256"
              height="256"
              transform="matrix(0.866025 -0.5 0.866025 0.5 71.457 206)"
              fill="url(#pattern-ocr-loops)"
              className="ocr-engine-step-inner-anim"
            />{" "}
            <foreignObject
              width="256"
              height="256"
              transform="matrix(0.866025 -0.5 0.866025 0.5 71.457 206)"
              className="ocr-engine-step-inner-anim"
            >
              {" "}
              <AutoplayVideo
                className="ocr-engine-step-video"
                sources={[{ src: "/animations/ocr-loops.mp4", type: "video/mp4" }]}
              />{" "}
            </foreignObject>{" "}
          </g>{" "}
          <path
            d="M71.457 206L293.16 78L514.862 206L293.16 334L71.457 206Z"
            stroke="currentColor"
            strokeLinejoin="bevel"
          />{" "}
        </g>{" "}
      </g>{" "}
      <g className="ocr-engine-step" id="ocr-engine-step2">
        {" "}
        <g className="ocr-engine-step-shadow" id="ocr-engine-step2-shadow">
          {" "}
          <path d="M293.258 373L514.96 245L514.96 255L293.258 383L293.258 373Z" fill="white" />{" "}
          <path d="M71.2578 244.871L293.258 373L293.258 382.957L71.2578 254.828L71.2578 244.871Z" fill="white" />{" "}
          <path
            d="M514.96 245V255L293.258 383L293.258 382L514.094 254.5V245.5L514.96 245Z"
            fill="#E1E1E1"
            className="ocr-engine-step-shadow-stroke"
            strokeWidth="0"
          />{" "}
          <path
            d="M72.1238 245.5L72.1238 254.5L293.258 382V383L71.2578 255L71.2578 245L72.1238 245.5Z"
            fill="#E1E1E1"
            className="ocr-engine-step-shadow-stroke"
            strokeWidth="0"
          />{" "}
          <path
            d="M293.258 382V373"
            stroke="#E1E1E1"
            strokeLinejoin="bevel"
            className="ocr-engine-step-shadow-stroke"
          />{" "}
          <path
            d="M71.457 245L293.16 117L514.862 245L293.16 373L71.457 245Z"
            fill="white"
            className="ocr-engine-step-shadow-plane"
          />{" "}
          <path
            d="M71.457 245L293.16 117L514.862 245L293.16 373L71.457 245Z"
            stroke="#E1E1E1"
            strokeLinejoin="bevel"
            className="ocr-engine-step-shadow-stroke"
          />{" "}
        </g>{" "}
        <g className="ocr-engine-step-main" id="ocr-engine-step2-main">
          {" "}
          <path d="M293.258 334L514.96 206L514.96 246L293.258 374L293.258 334Z" fill="white" />{" "}
          <path d="M514.96 206V246L293.258 374L293.258 373L514.094 245.5V206.5L514.96 206Z" fill="currentColor" />{" "}
          <path d="M293.258 354L514.96 226" stroke="currentColor" />{" "}
          <circle
            cx="4"
            cy="4"
            r="3"
            transform="matrix(0.866025 -0.5 2.20305e-08 1 345.219 320)"
            fill="currentColor"
            stroke="white"
            strokeWidth="2"
          />{" "}
          <circle
            cx="4"
            cy="4"
            r="3"
            transform="matrix(0.866025 -0.5 2.20305e-08 1 359.074 312)"
            fill="currentColor"
            stroke="white"
            strokeWidth="2"
          />{" "}
          <circle
            cx="4"
            cy="4"
            r="3"
            transform="matrix(0.866025 -0.5 2.20305e-08 1 372.934 304)"
            fill="currentColor"
            stroke="white"
            strokeWidth="2"
          />{" "}
          <circle
            cx="4"
            cy="4"
            r="3"
            transform="matrix(0.866025 -0.5 2.20305e-08 1 483.785 240)"
            fill="currentColor"
            stroke="white"
            strokeWidth="2"
          />{" "}
          <path d="M71.2578 206L293.258 334L293.258 374L71.2578 246L71.2578 206Z" fill="white" />{" "}
          <path
            d="M72.1238 206.5L72.1238 245.5L293.258 373V374L71.2578 246L71.2578 206L72.1238 206.5Z"
            fill="currentColor"
          />{" "}
          <path d="M71.2578 226L293.258 354" stroke="currentColor" />{" "}
          <circle
            cx="4"
            cy="4"
            r="3"
            transform="matrix(0.866025 0.5 -2.20305e-08 1 123.219 252)"
            fill="currentColor"
            stroke="white"
            strokeWidth="2"
          />{" "}
          <circle
            cx="4"
            cy="4"
            r="3"
            transform="matrix(0.866025 0.5 -2.20305e-08 1 150.934 268)"
            fill="currentColor"
            stroke="white"
            strokeWidth="2"
          />{" "}
          <circle
            cx="4"
            cy="4"
            r="3"
            transform="matrix(0.866025 0.5 -2.20305e-08 1 234.07 316)"
            fill="currentColor"
            stroke="white"
            strokeWidth="2"
          />{" "}
          <circle
            cx="4"
            cy="4"
            r="3"
            transform="matrix(0.866025 0.5 -2.20305e-08 1 178.645 284)"
            fill="currentColor"
            stroke="white"
            strokeWidth="2"
          />{" "}
          <path d="M293.258 373L293.258 334" stroke="currentColor" strokeLinejoin="bevel" />{" "}
          <g clipPath="url(#clip2_31_2)">
            {" "}
            <path d="M71.457 206L293.16 78L514.862 206L293.16 334L71.457 206Z" fill="white" />{" "}
            <rect
              width="256"
              height="256"
              transform="matrix(0.866025 -0.5 0.866025 0.5 71.457 206)"
              fill="url(#pattern-ocr-expert)"
              className="ocr-engine-step-inner-anim"
            />{" "}
            <foreignObject
              width="256"
              height="256"
              transform="matrix(0.866025 -0.5 0.866025 0.5 71.457 206)"
              className="ocr-engine-step-inner-anim"
            >
              {" "}
              <AutoplayVideo
                className="ocr-engine-step-video"
                sources={[{ src: "/animations/ocr-expert.mp4", type: "video/mp4" }]}
              />{" "}
            </foreignObject>{" "}
          </g>{" "}
          <path
            d="M71.457 206L293.16 78L514.862 206L293.16 334L71.457 206Z"
            stroke="currentColor"
            strokeLinejoin="bevel"
          />{" "}
        </g>{" "}
      </g>{" "}
      <g className="ocr-engine-step" id="ocr-engine-step1">
        {" "}
        <g className="ocr-engine-step-shadow" id="ocr-engine-step1-shadow">
          {" "}
          <path d="M293.258 373L514.96 245L514.96 255L293.258 383L293.258 373Z" fill="white" />{" "}
          <path d="M71.2578 244.871L293.258 373L293.258 382.957L71.2578 254.828L71.2578 244.871Z" fill="white" />{" "}
          <path
            d="M514.96 245V255L293.258 383L293.258 382L514.094 254.5V245.5L514.96 245Z"
            fill="#E1E1E1"
            className="ocr-engine-step-shadow-stroke"
            strokeWidth="0"
          />{" "}
          <path
            d="M72.1238 245.5L72.1238 254.5L293.258 382V383L71.2578 255L71.2578 245L72.1238 245.5Z"
            fill="#E1E1E1"
            className="ocr-engine-step-shadow-stroke"
            strokeWidth="0"
          />{" "}
          <path
            d="M293.258 382V373"
            stroke="#E1E1E1"
            strokeLinejoin="bevel"
            className="ocr-engine-step-shadow-stroke"
          />{" "}
          <path
            d="M71.457 245L293.16 117L514.862 245L293.16 373L71.457 245Z"
            fill="white"
            className="ocr-engine-step-shadow-plane"
          />{" "}
          <path
            d="M71.457 245L293.16 117L514.862 245L293.16 373L71.457 245Z"
            stroke="#E1E1E1"
            strokeLinejoin="bevel"
            className="ocr-engine-step-shadow-stroke"
          />{" "}
        </g>{" "}
        <g className="ocr-engine-step-main" id="ocr-engine-step1-main">
          {" "}
          <path d="M293.258 334L514.96 206L514.96 246L293.258 374L293.258 334Z" fill="white" />{" "}
          <path d="M514.96 206V246L293.258 374L293.258 373L514.094 245.5V206.5L514.96 206Z" fill="currentColor" />{" "}
          <path d="M293.258 354L514.96 226" stroke="currentColor" />{" "}
          <circle
            cx="4"
            cy="4"
            r="3"
            transform="matrix(0.866025 -0.5 2.20305e-08 1 345.219 320)"
            fill="currentColor"
            stroke="white"
            strokeWidth="2"
          />{" "}
          <circle
            cx="4"
            cy="4"
            r="3"
            transform="matrix(0.866025 -0.5 2.20305e-08 1 359.074 312)"
            fill="currentColor"
            stroke="white"
            strokeWidth="2"
          />{" "}
          <circle
            cx="4"
            cy="4"
            r="3"
            transform="matrix(0.866025 -0.5 2.20305e-08 1 372.934 304)"
            fill="currentColor"
            stroke="white"
            strokeWidth="2"
          />{" "}
          <circle
            cx="4"
            cy="4"
            r="3"
            transform="matrix(0.866025 -0.5 2.20305e-08 1 483.785 240)"
            fill="currentColor"
            stroke="white"
            strokeWidth="2"
          />{" "}
          <path d="M71.2578 206L293.258 334L293.258 374L71.2578 246L71.2578 206Z" fill="white" />{" "}
          <path
            d="M72.1238 206.5L72.1238 245.5L293.258 373V374L71.2578 246L71.2578 206L72.1238 206.5Z"
            fill="currentColor"
          />{" "}
          <path d="M71.2578 226L293.258 354" stroke="currentColor" />{" "}
          <circle
            cx="4"
            cy="4"
            r="3"
            transform="matrix(0.866025 0.5 -2.20305e-08 1 123.219 252)"
            fill="currentColor"
            stroke="white"
            strokeWidth="2"
          />{" "}
          <circle
            cx="4"
            cy="4"
            r="3"
            transform="matrix(0.866025 0.5 -2.20305e-08 1 150.934 268)"
            fill="currentColor"
            stroke="white"
            strokeWidth="2"
          />{" "}
          <circle
            cx="4"
            cy="4"
            r="3"
            transform="matrix(0.866025 0.5 -2.20305e-08 1 234.07 316)"
            fill="currentColor"
            stroke="white"
            strokeWidth="2"
          />{" "}
          <circle
            cx="4"
            cy="4"
            r="3"
            transform="matrix(0.866025 0.5 -2.20305e-08 1 178.645 284)"
            fill="currentColor"
            stroke="white"
            strokeWidth="2"
          />{" "}
          <path d="M293.258 373L293.258 334" stroke="currentColor" strokeLinejoin="bevel" />{" "}
          <g clipPath="url(#clip2_31_2)">
            {" "}
            <path d="M71.457 206L293.16 78L514.862 206L293.16 334L71.457 206Z" fill="white" />{" "}
            <rect
              width="256"
              height="256"
              transform="matrix(0.866025 -0.5 0.866025 0.5 71.457 206)"
              fill="url(#pattern-ocr-understanding)"
              className="ocr-engine-step-inner-anim"
            />{" "}
            <foreignObject
              width="256"
              height="256"
              transform="matrix(0.866025 -0.5 0.866025 0.5 71.457 206)"
              className="ocr-engine-step-inner-anim"
            >
              {" "}
              <AutoplayVideo
                className="ocr-engine-step-video"
                sources={[{ src: "/animations/ocr-understanding.mp4", type: "video/mp4" }]}
              />{" "}
            </foreignObject>{" "}
          </g>{" "}
          <path
            d="M71.457 206L293.16 78L514.862 206L293.16 334L71.457 206Z"
            stroke="currentColor"
            strokeLinejoin="bevel"
          />{" "}
        </g>{" "}
      </g>{" "}
      <defs>
        {" "}
        <clipPath id="clip0_31_2">
          {" "}
          <path d="M71.457 332L293.16 204L514.862 332L293.16 460L71.457 332Z" fill="white" />{" "}
        </clipPath>{" "}
        <clipPath id="clip1_31_2">
          {" "}
          <path d="M71.457 269L293.16 141L514.862 269L293.16 397L71.457 269Z" fill="white" />{" "}
        </clipPath>{" "}
        <clipPath id="clip2_31_2">
          {" "}
          <path d="M71.457 206L293.16 78L514.862 206L293.16 334L71.457 206Z" fill="white" />{" "}
        </clipPath>{" "}
        <linearGradient
          id="paint0_linear_31_151"
          x1="233.04"
          y1="187.888"
          x2="315.106"
          y2="401.816"
          gradientUnits="userSpaceOnUse"
        >
          {" "}
          <stop stopColor="#37D7FA" /> <stop offset="0.4" stopColor="#4B72FE" />{" "}
          <stop offset="0.68" stopColor="#FF8DF2" /> <stop offset="1" stopColor="#FF8705" />{" "}
        </linearGradient>{" "}
        <pattern id="pattern-ocr-understanding" patternContentUnits="objectBoundingBox" width="1" height="1">
          {" "}
          <use xlinkHref="#image-ocr-understanding" transform="scale(0.000976563)" />{" "}
        </pattern>{" "}
        <image
          id="image-ocr-understanding"
          width="1024"
          height="1024"
          preserveAspectRatio="none"
          xlinkHref="/animations/ocr-understanding.png"
        />{" "}
        <pattern id="pattern-ocr-loops" patternContentUnits="objectBoundingBox" width="1" height="1">
          {" "}
          <use xlinkHref="#image-ocr-loops" transform="scale(0.000976563)" />{" "}
        </pattern>{" "}
        <image
          id="image-ocr-loops"
          width="1024"
          height="1024"
          preserveAspectRatio="none"
          xlinkHref="/animations/ocr-loops.png"
        />{" "}
        <pattern id="pattern-ocr-expert" patternContentUnits="objectBoundingBox" width="1" height="1">
          {" "}
          <use xlinkHref="#image-ocr-expert" transform="scale(0.000976563)" />{" "}
        </pattern>{" "}
        <image
          id="image-ocr-expert"
          width="1024"
          height="1024"
          preserveAspectRatio="none"
          xlinkHref="/animations/ocr-expert.png"
        />{" "}
      </defs>{" "}
    </svg>
  );
}
export default OcrEngine;
