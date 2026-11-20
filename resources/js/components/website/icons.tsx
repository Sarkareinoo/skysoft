export type IconName =
    | 'shield'
    | 'server'
    | 'globe'
    | 'monitor'
    | 'net'
    | 'code'
    | 'pen'
    | 'pos'
    | 'mail'
    | 'db'
    | 'pin'
    | 'phone'
    | 'wifi'
    | 'cam'
    | 'cloud'
    | 'box'
    | 'search'
    | 'rocket'
    | 'headset'
    | 'layers'
    | 'arrow';

type IconProps = {
    name: IconName;
    className?: string;
};

export function Icon({ name, className = '' }: IconProps) {
    return (
        <svg
            aria-hidden="true"
            className={`ic ${className}`}
            fill="none"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
        >
            <use href={`#${name}`} />
        </svg>
    );
}

export function IconSprite() {
    return (
        <svg
            aria-hidden="true"
            focusable="false"
            height="0"
            width="0"
            style={{ position: 'absolute' }}
        >
            <defs>
                <symbol id="shield" viewBox="0 0 24 24">
                    <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
                    <path d="M9 12l2 2 4-4" />
                </symbol>
                <symbol id="server" viewBox="0 0 24 24">
                    <rect x="3" y="4" width="18" height="6" rx="1.5" />
                    <rect x="3" y="14" width="18" height="6" rx="1.5" />
                    <path d="M7 7h.01M7 17h.01" />
                </symbol>
                <symbol id="globe" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
                </symbol>
                <symbol id="monitor" viewBox="0 0 24 24">
                    <rect x="3" y="4" width="18" height="12" rx="2" />
                    <path d="M8 20h8M12 16v4" />
                </symbol>
                <symbol id="net" viewBox="0 0 24 24">
                    <rect x="9" y="3" width="6" height="5" rx="1" />
                    <rect x="3" y="16" width="6" height="5" rx="1" />
                    <rect x="15" y="16" width="6" height="5" rx="1" />
                    <path d="M12 8v4M6 16v-4h12v4" />
                </symbol>
                <symbol id="code" viewBox="0 0 24 24">
                    <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
                </symbol>
                <symbol id="pen" viewBox="0 0 24 24">
                    <path d="M4 20l1-5L16 4l4 4L9 19z" />
                    <path d="M14 6l4 4" />
                </symbol>
                <symbol id="pos" viewBox="0 0 24 24">
                    <rect x="5" y="3" width="14" height="9" rx="1.5" />
                    <path d="M3 16h18v5H3zM8 16v-4" />
                </symbol>
                <symbol id="mail" viewBox="0 0 24 24">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M3 7l9 6 9-6" />
                </symbol>
                <symbol id="db" viewBox="0 0 24 24">
                    <ellipse cx="12" cy="5" rx="8" ry="3" />
                    <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
                </symbol>
                <symbol id="pin" viewBox="0 0 24 24">
                    <path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z" />
                    <circle cx="12" cy="10" r="2.5" />
                </symbol>
                <symbol id="phone" viewBox="0 0 24 24">
                    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
                </symbol>
                <symbol id="wifi" viewBox="0 0 24 24">
                    <path d="M2 9a15 15 0 0120 0M5.5 12.5a10 10 0 0113 0M9 16a5 5 0 016 0" />
                    <path d="M12 19.5h.01" />
                </symbol>
                <symbol id="cam" viewBox="0 0 24 24">
                    <rect x="3" y="7" width="13" height="10" rx="2" />
                    <path d="M16 11l5-3v8l-5-3z" />
                </symbol>
                <symbol id="cloud" viewBox="0 0 24 24">
                    <path d="M7 18a4.5 4.5 0 01-.5-9 6 6 0 0111.3 1.5A3.8 3.8 0 0117.5 18z" />
                </symbol>
                <symbol id="box" viewBox="0 0 24 24">
                    <path d="M3 8l9-5 9 5v8l-9 5-9-5z" />
                    <path d="M3 8l9 5 9-5M12 13v8" />
                </symbol>
                <symbol id="search" viewBox="0 0 24 24">
                    <circle cx="11" cy="11" r="7" />
                    <path d="M20 20l-4-4" />
                </symbol>
                <symbol id="rocket" viewBox="0 0 24 24">
                    <path d="M12 3c4 2 6 6 5 11l-3 3h-4l-3-3c-1-5 1-9 5-11z" />
                    <circle cx="12" cy="10" r="1.8" />
                    <path d="M9 17l-2 4M15 17l2 4" />
                </symbol>
                <symbol id="headset" viewBox="0 0 24 24">
                    <path d="M4 14v-2a8 8 0 0116 0v2" />
                    <rect x="3" y="14" width="4" height="6" rx="1.5" />
                    <rect x="17" y="14" width="4" height="6" rx="1.5" />
                </symbol>
                <symbol id="layers" viewBox="0 0 24 24">
                    <path d="M12 3l9 5-9 5-9-5z" />
                    <path d="M3 13l9 5 9-5" />
                </symbol>
                <symbol id="arrow" viewBox="0 0 24 24">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                </symbol>
            </defs>
        </svg>
    );
}
