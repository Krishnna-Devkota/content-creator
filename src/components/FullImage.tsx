import Image from "next/image";
import { Reveal } from "./Reveal";

export function FullImage() {
  return (
    <Reveal
      style={{
        padding: "4rem 2rem",
        maxWidth: "600px",
        margin: "0 auto",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: "4/5",
          borderRadius: "4px",
          overflow: "hidden",
        }}
      >
        <Image
          src=""
          alt="Krishnna"
          fill
          sizes="(max-width: 768px) 90vw, 600px"
          style={{ objectFit: "cover" }}
        />
      </div>
    </Reveal>
  );
}
