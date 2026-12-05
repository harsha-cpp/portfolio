import Image from "next/image";
import { cn } from "@/lib/utils";
import { Rive, type RiveProps } from "./Rive";

export interface ImageSpec {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export type AssetSpec =
  | { type: "image"; image: ImageSpec; imageMobile?: ImageSpec; priority?: boolean }
  | { type: "rive"; rive: RiveProps };

type Props = AssetSpec & { className?: string; style?: React.CSSProperties };

/** Either a static (SVG) image or a Rive animation — the page content decides. */
export function Asset(props: Props) {
  if (props.type === "image") {
    const { image, imageMobile, priority = false, className, style } = props;
    if (imageMobile) {
      return (
        <>
          <Image
            src={imageMobile.src}
            alt={imageMobile.alt}
            width={imageMobile.width}
            height={imageMobile.height}
            priority={priority}
            draggable={false}
            unoptimized
            className={cn(className, "md:hidden")}
            style={style}
          />
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            priority={priority}
            draggable={false}
            unoptimized
            className={cn(className, "hidden md:block")}
            style={style}
          />
        </>
      );
    }
    return (
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        priority={priority}
        draggable={false}
        unoptimized
        className={className}
        style={style}
      />
    );
  }
  return <Rive {...props.rive} className={cn(props.rive.className, props.className)} />;
}
