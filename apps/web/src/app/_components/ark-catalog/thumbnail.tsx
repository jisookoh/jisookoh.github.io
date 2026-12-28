import {
  Check,
  Bell,
  Calendar,
  Eye,
  ChevronDown,
  Star,
  Copy,
  Info,
  Upload,
  Pencil,
  HeartIcon,
  ImageIcon,
  X,
  Search,
  Clock,
  Plus,
  Minus,
  ArrowLeftRightIcon,
  LayersIcon,
  CropIcon,
  Maximize2,
} from '@repo/ui/icons';
import { css } from '@repo/styled-system/css';
import type { ThumbnailLabels } from '@/i18n/messages';
import type { Entry } from './dictionary';

const blue = '#65a30d';
const frame = css({
  bg: '[var(--catalog-subtle)]',
  borderRadius: '[12px]',
  p: '1.5',
  display: 'grid',
  placeItems: 'center',
  overflow: 'hidden',
  aspectRatio: '[1.86]',
  width: 'full',
});
const innerStage = css({
  bg: '[var(--catalog-surface)]',
  '[data-theme="dark"] &': {
    bg: '[var(--catalog-bg)]',
  },
  borderRadius: '[8px]',
  display: 'grid',
  placeItems: 'center',
  width: 'full',
  height: 'full',
  overflow: 'hidden',
  '& svg': { width: 'full', maxH: 'full' },
  '& text': { fontFamily: 'inherit', fontWeight: 'semibold' },
});
interface ThumbnailProps {
  id: Entry['id'];
  copy: ThumbnailLabels;
}
function Sample({ id, copy }: ThumbnailProps) {
  const panel = (
    <rect
      x="39"
      y="37"
      width="152"
      height="50"
      rx="11"
      fill="var(--catalog-surface)"
      stroke="var(--catalog-hairline)"
    />
  );
  const track = (
    <>
      <rect x="38" y="59" width="154" height="7" rx="4" fill="var(--catalog-hairline)" />
      <rect x="38" y="59" width="99" height="7" rx="4" fill={blue} />
    </>
  );
  switch (id) {
    case 'tags-input':
      return (
        <>
          <rect
            x="22"
            y="40"
            width="186"
            height="44"
            rx="9"
            fill="var(--catalog-surface)"
            stroke="var(--catalog-hairline)"
          />
          <rect x="31" y="48" width="68" height="27" rx="6" fill="var(--catalog-accent-soft)" />
          <text x="65" y="66" fill={blue} fontSize="11">
            {copy.tag}
          </text>
          <path d="M110 50v24" stroke={blue} strokeWidth="2" />
        </>
      );
    case 'marquee':
      return (
        <>
          <path d="M30 62h170" stroke="var(--catalog-hairline)" strokeWidth="2" />
          <text x="115" y="57" fill={blue} fontSize="13">
            {copy.newsLink}
          </text>
          <text x="115" y="82" fontSize="10">
            {copy.marquee}
          </text>
        </>
      );
    case 'chips':
      return (
        <>
          {[copy.done, copy.pending, copy.error].map((v, i) => (
            <g key={v}>
              <rect
                x={22 + i * 64}
                y="47"
                width="57"
                height="30"
                rx="15"
                fill={['#e4f8ef', '#fff4db', '#ffeded'][i]}
              />
              <text
                x={50 + i * 64}
                y="67"
                fontSize="11"
                fill={['#15965d', '#bd7c00', '#cb3b48'][i]}
              >
                {v}
              </text>
            </g>
          ))}
        </>
      );
    case 'table':
      return (
        <>
          <rect
            x="28"
            y="25"
            width="174"
            height="74"
            rx="8"
            fill="var(--catalog-surface)"
            stroke="var(--catalog-hairline)"
          />
          <path d="M28 48h174M28 73h174M92 25v74M150 25v74" stroke="var(--catalog-hairline)" />
          <text x="60" y="41" fontSize="10">
            {copy.name}
          </text>
          <text x="121" y="41" fontSize="10">
            {copy.state}
          </text>
          <text x="176" y="41" fontSize="10">
            {copy.date}
          </text>
          <text x="121" y="65" fill={blue} fontSize="10">
            {copy.done}
          </text>
        </>
      );
    case 'tree-view':
    case 'json-tree-view':
      return (
        <>
          <rect x="38" y="18" width="154" height="88" rx="10" fill="var(--catalog-surface)" />
          <text x="80" y="39" fontSize="12">
            {id === 'tree-view' ? copy.folder : copy.data}
          </text>
          <text x="112" y="61" fill={blue} fontSize="11">
            {id === 'tree-view' ? copy.docs : copy.user}
          </text>
          <text x="115" y="82" fontSize="11">
            {id === 'tree-view' ? copy.images : copy.active}
          </text>
        </>
      );
    case 'menu':
    case 'listbox':
    case 'toc':
      return (
        <>
          <rect
            x="53"
            y="16"
            width="124"
            height="92"
            rx="10"
            fill="var(--catalog-surface)"
            stroke="var(--catalog-hairline)"
          />
          {(id === 'menu'
            ? [copy.edit, copy.copy, copy.delete]
            : id === 'toc'
              ? [copy.intro, copy.usage, copy.example]
              : [copy.apple, copy.banana, copy.berry]
          ).map((v, i) => (
            <g key={v}>
              <rect
                x="60"
                y={22 + i * 27}
                width="110"
                height="24"
                rx="5"
                fill={i === 1 ? '#edf7de' : 'white'}
              />
              <text x="106" y={39 + i * 27} fontSize="11" fill={i === 1 ? blue : '#32394c'}>
                {v}
              </text>
            </g>
          ))}
        </>
      );
    case 'accordion':
    case 'collapsible':
      return (
        <>
          <rect
            x="37"
            y="23"
            width="156"
            height="78"
            rx="10"
            fill="var(--catalog-surface)"
            stroke="var(--catalog-hairline)"
          />
          <text x="92" y="45" fontSize="12">
            {id === 'accordion' ? copy.faq : copy.details}
          </text>
          <ChevronDown x="161" y="31" size={17} />
          <path
            d="M52 60h108M52 73h72"
            stroke="var(--catalog-hairline)"
            strokeWidth="5"
            strokeLinecap="round"
          />
          {id === 'accordion' && <path d="M40 86h150" stroke="var(--catalog-hairline)" />}
        </>
      );
    case 'fieldset':
      return (
        <>
          <rect
            x="36"
            y="28"
            width="158"
            height="72"
            rx="9"
            fill="var(--catalog-surface)"
            stroke="var(--catalog-hairline)"
          />
          <text x="83" y="24" fontSize="11">
            {copy.alerts}
          </text>
          <rect x="52" y="43" width="16" height="16" rx="4" fill={blue} />
          <Check x="54" y="45" size={12} color="white" />
          <text x="112" y="56" fontSize="11">
            {copy.email}
          </text>
          <rect
            x="52"
            y="70"
            width="16"
            height="16"
            rx="4"
            fill="var(--catalog-surface)"
            stroke="var(--catalog-muted)"
          />
          <text x="112" y="83" fontSize="11">
            {copy.sms}
          </text>
        </>
      );
    case 'splitter':
      return (
        <>
          <rect
            x="32"
            y="24"
            width="166"
            height="76"
            rx="9"
            fill="var(--catalog-surface)"
            stroke="var(--catalog-hairline)"
          />
          <path d="M113 25v74" stroke={blue} strokeWidth="4" />
          <text x="72" y="65" fontSize="11">
            {copy.list}
          </text>
          <text x="155" y="65" fontSize="11">
            {copy.detail}
          </text>
        </>
      );
    case 'scroll-area':
      return (
        <>
          <rect x="46" y="19" width="138" height="87" rx="9" fill="var(--catalog-surface)" />
          <path
            d="M60 36h89m-89 16h76m-76 16h89m-89 16h62"
            stroke="#dce4f2"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <rect x="171" y="28" width="5" height="33" rx="2" fill={blue} />
        </>
      );
    case 'button':
      return (
        <>
          <rect x="56" y="40" width="118" height="44" rx="12" fill={blue} />
          <text x="115" y="67" fill="white" fontSize="15">
            {copy.save}
          </text>
          <path
            d="m155 71 7 24 5-9 10-3Z"
            fill="#242937"
            stroke="white"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </>
      );
    case 'checkbox':
    case 'radio-group':
      return (
        <>
          {[copy.emailAlert, copy.smsAlert].map((label, i) => (
            <g key={label} transform={`translate(59 ${32 + i * 36})`}>
              <rect
                width="23"
                height="23"
                rx={id === 'checkbox' ? 6 : 12}
                fill={i ? 'white' : blue}
                stroke={i ? '#cbd3e1' : blue}
                strokeWidth="2"
              />
              {id === 'checkbox' ? (
                <Check x="3" y="3" size={17} color="white" strokeWidth="3" />
              ) : (
                <circle cx="11.5" cy="11.5" r="5" fill="white" />
              )}
              <text x="69" y="17">
                {label}
              </text>
            </g>
          ))}
        </>
      );
    case 'switch':
      return (
        <>
          <rect x="74" y="39" width="82" height="46" rx="23" fill={blue} />
          <circle cx="133" cy="62" r="18" fill="white" />
        </>
      );
    case 'toast':
      return (
        <>
          <rect x="24" y="42" width="182" height="40" rx="20" fill="#242630" />
          <circle cx="47" cy="62" r="10" fill="#49d398" />
          <Check x="40" y="55" size={14} color="white" strokeWidth="3" />
          <text x="128" y="67" fill="white">
            {copy.saved}
          </text>
        </>
      );
    case 'dialog':
    case 'drawer':
    case 'floating-panel':
    case 'popover':
    case 'tour':
    case 'hover-card':
      return (
        <g transform={id === 'drawer' ? 'translate(0 38)' : undefined}>
          <rect
            x="40"
            y="17"
            width="150"
            height="92"
            rx="14"
            fill="var(--catalog-surface)"
            stroke="var(--catalog-hairline)"
          />
          {id === 'floating-panel' ? (
            <Maximize2 x="161" y="27" size={15} />
          ) : (
            <X x="162" y="27" size={14} color="#858c9e" />
          )}
          <text x="115" y="51">
            {
              {
                dialog: copy.confirmSave,
                drawer: copy.center,
                popover: copy.share,
                tour: copy.first,
                'hover-card': copy.profile,
                'floating-panel': copy.panel,
              }[id]
            }
          </text>
          <rect x="53" y="66" width="58" height="30" rx="8" fill="var(--catalog-subtle)" />
          <rect x="117" y="66" width="60" height="30" rx="8" fill={blue} />
          <text x="82" y="86" fontSize="12">
            {copy.cancel}
          </text>
          <text x="147" y="86" fill="white" fontSize="12">
            {copy.ok}
          </text>
        </g>
      );
    case 'tabs':
    case 'segment-group':
    case 'navigation-menu':
      return (
        <>
          <rect x="22" y="39" width="186" height="46" rx="10" fill="var(--catalog-surface)" />
          {id === 'segment-group' ? (
            <rect x="26" y="43" width="57" height="38" rx="8" fill="var(--catalog-accent-soft)" />
          ) : (
            <path d="M30 83h48" stroke={blue} strokeWidth="3" />
          )}
          <text x="54" y="67" fill={blue}>
            {copy.all}
          </text>
          <text x="115" y="67">
            {copy.popular}
          </text>
          <text x="176" y="67">
            {copy.latest}
          </text>
        </>
      );
    case 'slider':
      return (
        <>
          {track}
          <circle cx="137" cy="62" r="11" fill="white" stroke={blue} strokeWidth="4" />
        </>
      );
    case 'progress-linear':
      return (
        <>
          {track}
          <text x="175" y="49" fill={blue}>
            65%
          </text>
        </>
      );
    case 'rating-group':
      return (
        <>
          {[0, 1, 2, 3, 4].map((i) => (
            <Star
              key={i}
              size={29}
              x={34 + i * 33}
              y="47"
              color={i === 4 ? '#d9dfeb' : '#ffb526'}
              fill={i === 4 ? '#d9dfeb' : '#ffb526'}
              strokeWidth="1"
            />
          ))}
        </>
      );
    case 'angle-slider':
    case 'progress-circular':
    case 'timer':
      return (
        <>
          <circle
            cx="115"
            cy="62"
            r="35"
            stroke="var(--catalog-hairline)"
            strokeWidth="8"
            fill="none"
          />
          <path
            d="M115 27a35 35 0 1 1 -33 47"
            stroke={blue}
            strokeWidth="8"
            strokeLinecap="round"
            fill="none"
          />
          <text x="115" y="67">
            {id === 'timer' ? '00:45' : id === 'angle-slider' ? '245°' : '70%'}
          </text>
        </>
      );
    case 'pin-input':
      return (
        <>
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${32 + i * 43} 41)`}>
              <rect
                width="36"
                height="42"
                rx="9"
                fill="white"
                stroke={i === 2 ? blue : '#d5deec'}
                strokeWidth={i === 2 ? '2' : '1.5'}
              />
              {i < 2 ? (
                <circle cx="18" cy="21" r="4.5" fill="#1e1e21" />
              ) : i === 2 ? (
                <path d="M18 12v18" stroke={blue} strokeWidth="2.2" strokeLinecap="round" />
              ) : null}
            </g>
          ))}
        </>
      );
    case 'pagination':
      return (
        <>
          {['1', '2', '3', '4'].map((v, i) => (
            <g key={v} transform={`translate(${32 + i * 43} 43)`}>
              <rect
                width="36"
                height="38"
                rx="8"
                fill={i === 1 ? blue : 'white'}
                stroke={i === 1 ? blue : '#dfe5ee'}
              />
              <text x="18" y="24" fill={i === 1 ? 'white' : '#525a72'}>
                {v}
              </text>
            </g>
          ))}
        </>
      );
    case 'steps':
      return (
        <>
          <path
            d="M50 62h130"
            stroke="var(--catalog-hairline)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path d="M50 62h43" stroke={blue} strokeWidth="3" strokeLinecap="round" />
          {['1', '2', '3', '4'].map((v, i) => (
            <g key={v} transform={`translate(${34 + i * 42} 46)`}>
              <circle
                cx="16"
                cy="16"
                r="16"
                fill={i < 2 ? blue : 'white'}
                stroke={i < 2 ? blue : '#dfe5ee'}
                strokeWidth="2"
              />
              <text x="16" y="21" fontSize="12" fill={i < 2 ? 'white' : '#525a72'}>
                {v}
              </text>
            </g>
          ))}
        </>
      );
    case 'avatar':
      return (
        <>
          <circle cx="115" cy="62" r="35" fill="var(--catalog-accent-soft)" />
          <text x="115" y="69" fontSize="22" fill={blue}>
            {copy.minji}
          </text>
          <circle cx="140" cy="85" r="9" fill="#31c78a" stroke="white" strokeWidth="3" />
        </>
      );
    case 'skeleton':
      return (
        <>
          <circle cx="57" cy="61" r="21" fill="#dbe1ee" />
          <path
            stroke="var(--catalog-hairline)"
            strokeWidth="11"
            strokeLinecap="round"
            d="M96 51h56m-56 21h88"
          />
        </>
      );
    case 'number-input':
      return (
        <>
          {panel}
          <Minus x="51" y="52" size={20} />
          <text x="115" y="67">
            12
          </text>
          <Plus x="160" y="52" size={20} />
        </>
      );
    case 'color-picker':
      return (
        <>
          {(id === 'color-picker' ? ['', '', '', ''] : [copy.design, copy.dev, copy.plan]).map(
            (v, i) => (
              <g key={i} transform={`translate(${v ? 20 + i * 65 : 30 + i * 45} 45)`}>
                <rect
                  width={v ? 59 : 34}
                  height="34"
                  rx="17"
                  fill={['#3479fa', '#8859ed', '#18b896', '#ffb526'][i]}
                />
                <text x="29" y="22" fill="white" fontSize="12">
                  {v}
                </text>
              </g>
            ),
          )}
        </>
      );
    case 'toggle':
    case 'swap':
    case 'file-upload':
    case 'image-cropper':
    case 'carousel':
    case 'toggle-group': {
      const Icon = {
        toggle: HeartIcon,
        swap: ArrowLeftRightIcon,
        'file-upload': Upload,
        'image-cropper': CropIcon,
        carousel: ImageIcon,
        'toggle-group': LayersIcon,
      }[id];
      return (
        <>
          <rect
            x="66"
            y="29"
            width="98"
            height="66"
            rx="14"
            fill="white"
            stroke="#a8cc6e"
            strokeDasharray={id === 'file-upload' ? '4 4' : ''}
          />
          <Icon x="99" y="46" size={32} color={blue} />
          {id === 'carousel' ? (
            <text x="115" y="111" fill={blue}>
              • · ·
            </text>
          ) : null}
        </>
      );
    }
    case 'signature-pad':
      return (
        <>
          {panel}
          <path
            d="M65 72 Q95 27 92 56 T110 62 Q100 85 126 60 Q130 75 162 60"
            fill="none"
            stroke={blue}
            strokeWidth="2.5"
          />
        </>
      );
    case 'qr-code': {
      const modules: readonly [number, number][] = [
        [4, 0],
        [5, 0],
        [6, 0],
        [4, 1],
        [6, 1],
        [5, 2],
        [6, 2],
        [4, 3],
        [5, 3],
        [6, 3],
        [0, 4],
        [2, 4],
        [3, 4],
        [5, 4],
        [7, 4],
        [8, 4],
        [10, 4],
        [1, 5],
        [3, 5],
        [4, 5],
        [6, 5],
        [9, 5],
        [10, 5],
        [0, 6],
        [1, 6],
        [3, 6],
        [5, 6],
        [6, 6],
        [8, 6],
        [9, 6],
        [4, 7],
        [6, 7],
        [8, 7],
        [10, 7],
        [4, 8],
        [5, 8],
        [7, 8],
        [8, 8],
        [9, 8],
        [5, 9],
        [6, 9],
        [9, 9],
        [10, 9],
        [4, 10],
        [6, 10],
        [7, 10],
        [8, 10],
        [10, 10],
      ];
      const cell = 6;
      const Finder = ({ x, y }: { x: number; y: number }) => (
        <g transform={`translate(${x} ${y})`}>
          <rect width="18" height="18" rx="3" fill="#1e293b" />
          <rect x="3" y="3" width="12" height="12" rx="1.5" fill="white" />
          <rect x="6" y="6" width="6" height="6" rx="1" fill="#1e293b" />
        </g>
      );
      return (
        <g transform="translate(82 29)">
          <rect
            x="-7"
            y="-7"
            width="80"
            height="80"
            rx="10"
            fill="var(--catalog-surface)"
            stroke="var(--catalog-hairline)"
            strokeWidth="1.5"
          />
          <Finder x={0} y={0} />
          <Finder x={48} y={0} />
          <Finder x={0} y={48} />
          {modules.map(([col, row]) => (
            <rect
              key={`${col}-${row}`}
              x={col * cell}
              y={row * cell}
              width="5"
              height="5"
              rx="1"
              fill="#1e293b"
            />
          ))}
        </g>
      );
    }
    case 'tooltip':
      return (
        <>
          <rect x="60" y="20" width="110" height="37" rx="9" fill="#252933" />
          <path d="M108 56h14l-7 7Z" fill="#252933" />
          <text x="115" y="44" fill="white">
            {copy.help}
          </text>
          <Info x="103" y="74" size={24} color={blue} />
        </>
      );
    case 'code-editor':
      return (
        <>
          <rect x="38" y="26" width="154" height="72" rx="11" fill="#232837" />
          <text x="115" y="67" fill="#aaccff">
            &lt;Button /&gt;
          </text>
        </>
      );
    default: {
      const [label, Icon] = (
        {
          select: [copy.choose, ChevronDown],
          combobox: [copy.search, Search],
          field: [copy.enter, Pencil],
          editable: [copy.rename, Pencil],
          'password-input': ['••••••••', Eye],
          'date-picker': [copy.pick, Calendar],
          'date-input': ['2026. 03. 01', Clock],
          clipboard: [copy.copyCode, Copy],
          callout: [copy.news, Bell],
        } as const
      )[id];
      return (
        <>
          {panel}
          <text x="98" y="67">
            {label}
          </text>
          <Icon x="157" y="52" size={20} color={blue} />
        </>
      );
    }
  }
}
export function Thumbnail({ id, copy }: ThumbnailProps) {
  return (
    <span aria-hidden className={frame}>
      <span className={innerStage}>
        <svg viewBox="0 0 230 124" textAnchor="middle" fill="var(--catalog-ink)" fontSize="14">
          <Sample id={id} copy={copy} />
        </svg>
      </span>
    </span>
  );
}
