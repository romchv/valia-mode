import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { isLocale, locales, defaultLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

/**
 * The picture shown when the site's link is shared (WhatsApp, Messenger, email…).
 * One per language, made at build time from the hero section's look.
 */
export const alt = "Valia & Modestas";
export const size = { width: 1200, height: 630 };
export const contentType = "image/jpeg";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const assets = join(process.cwd(), "src/assets");

/** A photo as a data URL, resized so the image stays small. */
async function photo(file: string, width: number) {
  const jpg = await sharp(join(assets, file)).resize({ width }).jpeg({ quality: 85 }).toBuffer();
  return `data:image/jpeg;base64,${jpg.toString("base64")}`;
}

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const jpg = await render(params.then((p) => p.lang));
  return new Response(jpg, { headers: { "Content-Type": contentType } });
}

/** Cached, so each language's image is made once at build time. */
async function render(langPromise: Promise<string>): Promise<Uint8Array<ArrayBuffer>> {
  "use cache";
  const lang = await langPromise;
  const t = (await getDictionary(isLocale(lang) ? lang : defaultLocale)).hero;

  const [italiana, cormorant, jost, garden, proposal, lemonTop, lemonBottom] = await Promise.all([
    readFile(join(assets, "fonts/Italiana-Regular.ttf")),
    readFile(join(assets, "fonts/CormorantGaramond-Italic.ttf")),
    readFile(join(assets, "fonts/Jost-Regular.ttf")),
    photo("garden.jpg", 1200),
    photo("proposal.jpg", 600),
    photo("lemon-top-right.jpg", 300),
    photo("lemon-bottom-left.jpg", 300),
  ]);

  const png = await new ImageResponse(
    (
      <div style={{ position: "relative", display: "flex", width: "100%", height: "100%" }}>
        <img
          src={garden}
          alt=""
          width={1200}
          height={630}
          style={{ position: "absolute", inset: 0, width: 1200, height: 630, objectFit: "cover", objectPosition: "center 60%" }}
        />

        {/* Invitation card */}
        <div
          style={{
            position: "absolute",
            left: 150,
            top: 45,
            width: 620,
            height: 540,
            display: "flex",
            padding: "62px 44px 48px",
            background: "#F5F5DB",
            boxShadow: "0 30px 60px rgba(43,42,34,0.35)",
            overflow: "hidden",
          }}
        >
          <img src={lemonTop} alt="" width={136} height={168} style={{ position: "absolute", top: 0, right: 0 }} />
          <img src={lemonBottom} alt="" width={122} height={134} style={{ position: "absolute", bottom: 0, left: 0 }} />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
              border: "1px solid #C9A961",
              color: "#2B2A22",
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: "Cormorant", fontStyle: "italic", fontSize: 30, color: "#5E6B3A" }}>
              {t.kicker}
            </div>
            <div style={{ fontFamily: "Italiana", fontSize: 64, letterSpacing: 2.5, lineHeight: 1, whiteSpace: "nowrap", margin: "22px 0 20px" }}>
              VALIA & MODE
            </div>
            <div style={{ fontFamily: "Jost", fontSize: 19, letterSpacing: 6, textTransform: "uppercase" }}>
              {t.date}
            </div>
            <div
              style={{ fontFamily: "Jost", fontSize: 17, letterSpacing: 5, textTransform: "uppercase", color: "#5E6B3A", marginTop: 8 }}
            >
              {t.place}
            </div>
          </div>
        </div>

        {/* Proposal photo, like the print beside the card */}
        <div
          style={{
            position: "absolute",
            left: 735,
            top: 120,
            display: "flex",
            padding: "16px 16px 22px",
            background: "#FFFDF4",
            border: "1px solid #D8C08A",
            boxShadow: "0 18px 36px rgba(43,42,34,0.35)",
            transform: "rotate(4deg)",
          }}
        >
          <img src={proposal} alt="" width={300} height={300} style={{ objectFit: "cover" }} />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Italiana", data: italiana, weight: 400, style: "normal" },
        { name: "Cormorant", data: cormorant, weight: 400, style: "italic" },
        { name: "Jost", data: jost, weight: 400, style: "normal" },
      ],
    },
  ).arrayBuffer();

  // JPEG keeps the file small: some apps skip large link previews
  return new Uint8Array(await sharp(Buffer.from(png)).jpeg({ quality: 82, mozjpeg: true }).toBuffer());
}
