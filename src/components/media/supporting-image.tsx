import { supportingImages, type SupportingImageKey } from "@/features/media/supporting-images";

export function SupportingImage({
  image,
  className = "",
}: {
  image: SupportingImageKey;
  className?: string;
}) {
  const source = supportingImages[image];

  return (
    <figure className={`supporting-image ${className}`.trim()} data-scroll-image>
      <div className="supporting-image__frame">
        <div className="supporting-image__parallax" data-scroll-parallax>
          {image === "corridor" ? <CorridorIllustration alt={source.alt} /> : <ClinicalRoomIllustration alt={source.alt} />}
        </div>
        <span aria-hidden="true" className="supporting-image__edge" />
        <span className="supporting-image__caption">{source.caption}</span>
      </div>
      <figcaption>Original MMS contextual illustration · not an MMS facility or supplied product</figcaption>
    </figure>
  );
}

function CorridorIllustration({ alt }: { alt: string }) {
  return (
    <svg aria-label={alt} className="supporting-image__art supporting-image__art--corridor" preserveAspectRatio="xMidYMid slice" role="img" viewBox="0 0 1200 760">
      <defs>
        <linearGradient id="corridor-ceiling" x1="0" x2="1" y1="0" y2="1"><stop stopColor="var(--color-surface)" /><stop offset="1" stopColor="var(--color-accent)" /></linearGradient>
        <linearGradient id="corridor-floor" x1=".5" x2=".5" y1="0" y2="1"><stop stopColor="var(--color-accent)" stopOpacity=".38" /><stop offset="1" stopColor="var(--color-surface)" /></linearGradient>
        <linearGradient id="corridor-window" x1="0" x2="1" y1="0" y2="1"><stop stopColor="var(--color-surface)" /><stop offset="1" stopColor="var(--color-secondary)" stopOpacity=".42" /></linearGradient>
      </defs>
      <rect fill="var(--color-background)" height="760" width="1200" />
      <path d="M0 0h1200L770 247H438z" fill="url(#corridor-ceiling)" />
      <path d="M0 0h438v247H0z" fill="var(--color-surface)" />
      <path d="M1200 0H770v247h430z" fill="var(--color-accent)" fillOpacity=".46" />
      <path d="M0 0h1200M438 247 0 760m770-513 430 513" fill="none" stroke="var(--color-primary)" strokeOpacity=".12" strokeWidth="2" />
      <path d="M0 255h438v214H0z" fill="var(--color-surface)" stroke="var(--color-primary)" strokeOpacity=".12" strokeWidth="2" />
      <path d="M770 255h430v214H770z" fill="var(--color-surface)" fillOpacity=".54" stroke="var(--color-primary)" strokeOpacity=".12" strokeWidth="2" />
      <path d="M1200 469H0l438 291h332z" fill="url(#corridor-floor)" />
      <g fill="none" stroke="var(--color-primary)" strokeOpacity=".13" strokeWidth="2">
        <path d="M438 247 0 469m770-222 430 222M386 309h435M323 379h562M230 469h746" />
        <path d="M438 247 182 760M510 247 420 760M700 247l100 513M770 247l260 513" />
      </g>
      <g fill="url(#corridor-window)" stroke="var(--color-primary)" strokeOpacity=".18" strokeWidth="3">
        <path d="M28 32h130v177H28zM184 32h130v177H184zM340 32h74v177h-74z" />
        <path d="M800 31h112v177H800zM936 31h112v177H936zM1072 31h100v177h-100z" />
      </g>
      <g fill="none" stroke="var(--color-primary)" strokeOpacity=".12" strokeWidth="2">
        <path d="M93 32v177m156-177v177m-221-88h386M856 31v177m136-177v177m-192-88h372" />
        <path d="M34 272h61v168H34zM1110 270h59v170h-59z" />
      </g>
      <g fill="var(--color-surface)" stroke="var(--color-primary)" strokeOpacity=".11" strokeWidth="2">
        <path d="M507 270h79v174h-79zM615 270h79v174h-79z" />
      </g>
      <g fill="var(--color-secondary)" fillOpacity=".55">
        <path d="M176 15h158l-14 10H187zM858 15h143l11 10H849z" />
      </g>
      <g fill="var(--color-primary)" fillOpacity=".18">
        <path d="M68 482h93v12H68zM1023 482h102v12h-102z" />
      </g>
      <path d="M551 250h106v14H551z" fill="var(--color-secondary)" fillOpacity=".3" />
    </svg>
  );
}

function ClinicalRoomIllustration({ alt }: { alt: string }) {
  return (
    <svg aria-label={alt} className="supporting-image__art supporting-image__art--room" preserveAspectRatio="xMidYMid slice" role="img" viewBox="0 0 1200 760">
      <defs>
        <linearGradient id="room-wall" x1="0" x2="1" y1="0" y2="1"><stop stopColor="var(--color-surface)" /><stop offset="1" stopColor="var(--color-background)" /></linearGradient>
        <linearGradient id="room-window" x1="0" x2="1" y1="0" y2="1"><stop stopColor="var(--color-surface)" /><stop offset=".5" stopColor="var(--color-secondary)" stopOpacity=".38" /><stop offset="1" stopColor="var(--color-accent)" /></linearGradient>
      </defs>
      <rect fill="var(--color-background)" height="760" width="1200" />
      <path d="M0 0h1200v528H0z" fill="url(#room-wall)" />
      <path d="M0 528h1200L928 760H168z" fill="var(--color-accent)" fillOpacity=".4" />
      <path d="M0 0h1200M0 528h1200M168 760l376-232m384 232L656 528" fill="none" stroke="var(--color-primary)" strokeOpacity=".12" strokeWidth="2" />
      <path d="M82 72h468v339H82z" fill="var(--color-surface)" stroke="var(--color-primary)" strokeOpacity=".15" strokeWidth="8" />
      <path d="M104 94h424v295H104z" fill="url(#room-window)" />
      <path d="M316 94v295M104 244h424" fill="none" stroke="var(--color-surface)" strokeOpacity=".9" strokeWidth="9" />
      <path d="M145 112h337l-152 115H145z" fill="var(--color-surface)" fillOpacity=".37" />
      <path d="M782 55h302v473H782z" fill="var(--color-accent)" fillOpacity=".25" stroke="var(--color-primary)" strokeOpacity=".15" strokeWidth="3" />
      <path d="M815 88h236v440H815z" fill="var(--color-surface)" fillOpacity=".73" stroke="var(--color-primary)" strokeOpacity=".14" strokeWidth="3" />
      <path d="M850 528V153h166v375" fill="none" stroke="var(--color-primary)" strokeOpacity=".13" strokeWidth="2" />
      <path d="M863 325h140" fill="none" stroke="var(--color-secondary)" strokeOpacity=".52" strokeWidth="5" />
      <g fill="var(--color-surface)" stroke="var(--color-primary)" strokeOpacity=".12" strokeWidth="3">
        <path d="M632 438h127v88H632zM647 420h98v18h-98z" />
        <path d="M647 526v26m99-26v26" />
      </g>
      <path d="M630 558h134" fill="none" stroke="var(--color-primary)" strokeOpacity=".18" strokeWidth="5" />
      <g fill="var(--color-secondary)" fillOpacity=".26">
        <path d="M113 445h385v12H113zM113 464h266v8H113z" />
      </g>
      <g fill="var(--color-primary)" fillOpacity=".22">
        <path d="M0 509h1200v10H0zM554 72h154v9H554z" />
      </g>
      <path d="M0 562h168m760 0h272" fill="none" stroke="var(--color-surface)" strokeWidth="12" />
      <path d="M605 80h8v340h-8z" fill="var(--color-secondary)" fillOpacity=".32" />
    </svg>
  );
}
