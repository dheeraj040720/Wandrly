import type { AuthMode } from "../constants";
import { AUTH_COPY } from "../constants";
import { Carousel } from "./Carousel";
import { Icon } from "./Icon";

export function IllustrationPanel({ mode }: { mode: AuthMode }) {
  return (
    <aside className="wandrly-auth__art" aria-label={AUTH_COPY.artworkLabel}>
      <div className="wandrly-auth__art-top" aria-hidden="true">
        <span><Icon name="pin" /> {AUTH_COPY.artworkEyebrow}</span>
        <span className="wandrly-auth__art-mark"><Icon name="compass" /></span>
      </div>
      <div className="wandrly-auth__illustration" role="img" aria-label={AUTH_COPY.artworkDescription}>
        <svg viewBox="0 0 560 440" aria-hidden="true">
          <path className="map-route" d="M55 320c70-90 104 5 168-75s90-113 144-62 72 22 137-95" />
          <path className="map-route map-route--secondary" d="M73 105c77 19 95 93 178 85s109-47 185 40 77 103 85 155" />
          <circle className="map-dot" cx="55" cy="320" r="9" /><circle className="map-dot" cx="367" cy="183" r="9" /><circle className="map-dot" cx="504" cy="88" r="9" />
          <g className="photo photo--back" transform="rotate(-11 181 172)">
            <rect x="80" y="76" width="204" height="190" rx="12" />
            <rect className="photo-image photo-image--lake" x="94" y="90" width="176" height="132" rx="6" />
            <path className="landscape" d="M94 181 133 137l28 28 33-46 76 72v31H94z" />
            <circle className="sun" cx="230" cy="118" r="13" />
            <rect className="photo-caption" x="94" y="232" width="84" height="7" rx="3.5" />
          </g>
          <g className="photo photo--front" transform="rotate(8 371 252)">
            <rect x="267" y="142" width="208" height="212" rx="12" />
            <rect className="photo-image photo-image--coast" x="281" y="156" width="180" height="148" rx="6" />
            <path className="coastline" d="M281 271c33-37 54-22 81-51s63-36 99-21v105H281z" />
            <circle className="sun" cx="424" cy="180" r="15" />
            <rect className="photo-caption" x="281" y="318" width="112" height="7" rx="3.5" />
          </g>
          <g className="route-pin" transform="translate(356 102)">
            <path d="M0 0c-13 0-23 10-23 23 0 17 23 39 23 39s23-22 23-39C23 10 13 0 0 0Z" />
            <circle cx="0" cy="22" r="7" />
          </g>
          <g className="sparkle" aria-hidden="true"><path d="M0-12 3-3 12 0 3 3 0 12-3 3-12 0-3-3z" transform="translate(104 54)"/><path d="M0-9 2-2 9 0 2 2 0 9-2 2-9 0-2-2z" transform="translate(471 334)"/></g>
        </svg>
      </div>
      <div className="wandrly-auth__art-bottom">
        <h2>{AUTH_COPY.panelHeading[mode]}</h2>
        <Carousel />
      </div>
    </aside>
  );
}
