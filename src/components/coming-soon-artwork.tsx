import Image from "next/image";
import { publicAsset } from "@/lib/public-asset";

type ComingSoonArtworkProps = {
  className?: string;
};

export function ComingSoonArtwork({
  className = "",
}: ComingSoonArtworkProps) {
  return (
    <div className={`coming-soon-artwork ${className}`}>
      <Image
        alt="STEAMIES Coming Soon: Something amazing is on the way. Check back for updates, new adventures, and more STEAMIES love."
        height={1295}
        src={publicAsset("/brand/wip.png")}
        width={1215}
      />
    </div>
  );
}
