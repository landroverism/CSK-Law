import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Color, FontFamily, FontSize, TextStyle } from "@tiptap/extension-text-style";
import { TextAlign } from "@tiptap/extension-text-align";
import { Highlight } from "@tiptap/extension-highlight";
import { Subscript } from "@tiptap/extension-subscript";
import { Superscript } from "@tiptap/extension-superscript";
import { CharacterCount, Placeholder } from "@tiptap/extensions";
import {
  PiArrowClockwise,
  PiArrowCounterClockwise,
  PiCaretDown,
  PiCheck,
  PiEraser,
  PiLink,
  PiListBullets,
  PiListNumbers,
  PiMinus,
  PiPlus,
  PiTextAlignCenter,
  PiTextAlignJustify,
  PiTextAlignLeft,
  PiTextAlignRight,
  PiTextB,
  PiTextIndent,
  PiTextItalic,
  PiTextOutdent,
  PiTextStrikethrough,
  PiTextSubscript,
  PiTextSuperscript,
  PiTextUnderline,
} from "react-icons/pi";
import { toEditorHtml } from "./blogFormat";

/* ── Options ───────────────────────────────────────────────────────────── */

const SITE_FONTS = [
  { label: "Inter", value: '"Inter Variable", Inter, sans-serif' },
  { label: "Space Grotesk", value: '"Space Grotesk Variable", "Space Grotesk", sans-serif' },
  { label: "Instrument Serif", value: '"Instrument Serif", Georgia, serif' },
];

const STANDARD_FONTS = [
  { label: "Arial", value: 'Arial, "Helvetica Neue", Helvetica, sans-serif' },
  { label: "Calibri", value: 'Calibri, Carlito, "Segoe UI", sans-serif' },
  { label: "Cambria", value: "Cambria, Caladea, Georgia, serif" },
  { label: "Courier New", value: '"Courier New", Courier, monospace' },
  { label: "Garamond", value: 'Garamond, "EB Garamond", "Times New Roman", serif' },
  { label: "Georgia", value: "Georgia, serif" },
  { label: "Tahoma", value: "Tahoma, Verdana, sans-serif" },
  { label: "Times New Roman", value: '"Times New Roman", Times, serif' },
  { label: "Trebuchet MS", value: '"Trebuchet MS", sans-serif' },
  { label: "Verdana", value: "Verdana, Geneva, sans-serif" },
];

const ALL_FONTS = [...SITE_FONTS, ...STANDARD_FONTS];

const SIZES = [8, 9, 10, 11, 12, 14, 16, 18, 20, 24, 28, 32, 36, 48, 72];
/** The article's normal text size, in points, used as the start for grow/shrink. */
const DEFAULT_PT = 13;

const THEME_COLORS = [
  "#000000", "#262626", "#595959", "#808080", "#A6A6A6",
  "#D9D9D9", "#FFFFFF", "#1F3864", "#385623", "#7F6000",
];
const STANDARD_COLORS = [
  "#C00000", "#FF0000", "#FFC000", "#FFFF00", "#92D050",
  "#00B050", "#00B0F0", "#0070C0", "#002060", "#7030A0",
];
const HIGHLIGHTS = [
  { label: "Yellow", value: "#FFF36B" },
  { label: "Lime", value: "#F6FF7D" },
  { label: "Green", value: "#B9F2B4" },
  { label: "Turquoise", value: "#A8EEF0" },
  { label: "Blue", value: "#BFD7FF" },
  { label: "Pink", value: "#FFC4E1" },
  { label: "Orange", value: "#FFD3A3" },
  { label: "Grey", value: "#DDDDDD" },
];

const EXTENSIONS = [
  StarterKit.configure({
    heading: { levels: [2, 3] },
    code: false,
    codeBlock: false,
    link: {
      openOnClick: false,
      autolink: true,
      defaultProtocol: "https",
      HTMLAttributes: { rel: "noopener noreferrer nofollow", target: "_blank" },
    },
  }),
  TextStyle,
  Color,
  FontFamily,
  FontSize,
  Highlight.configure({ multicolor: true }),
  TextAlign.configure({ types: ["heading", "paragraph"] }),
  Subscript,
  Superscript,
  Placeholder.configure({ placeholder: "Start writing your article…" }),
  CharacterCount,
];

/* ── Helpers ───────────────────────────────────────────────────────────── */

const firstFamily = (value) =>
  String(value || "")
    .split(",")[0]
    .replace(/["']/g, "")
    .trim();

function fontLabel(value) {
  if (!value) return "Default";
  const name = firstFamily(value).replace(/ Variable$/, "");
  const match = ALL_FONTS.find((f) => firstFamily(f.value).replace(/ Variable$/, "").toLowerCase() === name.toLowerCase());
  return match ? match.label : name;
}

function toPt(fontSize) {
  const m = /^([\d.]+)\s*(pt|px)?$/i.exec(String(fontSize || "").trim());
  if (!m) return null;
  const n = parseFloat(m[1]);
  return m[2]?.toLowerCase() === "px" ? Math.round(n * 0.75 * 2) / 2 : n;
}

/** "rgb(192, 0, 0)" → "#C00000", so saved colours match the palette. */
function toHex(color) {
  const c = String(color || "").trim();
  const m = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i.exec(c);
  if (!m) return c;
  return `#${m.slice(1, 4).map((n) => Number(n).toString(16).padStart(2, "0")).join("")}`.toUpperCase();
}

function normaliseHref(raw) {
  const url = raw.trim();
  if (!url) return "";
  if (/^(https?:|mailto:|tel:|\/|#)/i.test(url)) return url;
  if (/^[^\s/@]+@[^\s/@]+\.[^\s/@]+$/.test(url)) return `mailto:${url}`;
  return `https://${url}`;
}

const keepSelection = (e) => e.preventDefault();

/* ── Ribbon parts ──────────────────────────────────────────────────────── */

function RBtn({ label, shortcut, active, disabled, onClick, children, className = "" }) {
  return (
    <button
      type="button"
      className={`rb${active ? " is-on" : ""} ${className}`}
      aria-label={label}
      title={shortcut ? `${label} (${shortcut})` : label}
      aria-pressed={active === undefined ? undefined : !!active}
      disabled={disabled}
      onMouseDown={keepSelection}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

/**
 * A ribbon dropdown. The menu is portalled to <body> with fixed positioning
 * so the horizontally scrolling ribbon never clips it.
 */
function Dropdown({ label, triggerClass = "rb", trigger, menuClass = "", children }) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState(null);
  const trigRef = useRef(null);
  const menuRef = useRef(null);
  const menuId = useId();

  const close = useCallback((refocus) => {
    setOpen(false);
    setPos(null);
    if (refocus) trigRef.current?.focus();
  }, []);

  // Place the menu under its button (or above it when there is no room below).
  // Returns false when the button has scrolled out of view.
  const place = useCallback(() => {
    if (!trigRef.current || !menuRef.current) return true;
    const r = trigRef.current.getBoundingClientRect();
    if (r.bottom < 0 || r.top > window.innerHeight) return false;
    const mw = menuRef.current.offsetWidth;
    const mh = menuRef.current.offsetHeight;
    const left = Math.max(8, Math.min(r.left, window.innerWidth - mw - 8));
    let top = r.bottom + 6;
    if (top + mh > window.innerHeight - 8 && r.top - mh - 6 > 8) top = r.top - mh - 6;
    setPos((p) => (p && p.top === top && p.left === left ? p : { top, left }));
    return true;
  }, []);

  useLayoutEffect(() => {
    if (open) place();
  }, [open, place]);

  // Move focus into the menu once it has been positioned (it is invisible,
  // and so cannot take focus, until then).
  const placed = open && pos !== null;
  useEffect(() => {
    if (!placed) return;
    const target =
      menuRef.current?.querySelector("[data-autofocus]") ||
      menuRef.current?.querySelector("[data-item].is-on") ||
      menuRef.current?.querySelector("[data-item]");
    target?.focus({ preventScroll: true });
    const menu = menuRef.current;
    if (target && menu && target.offsetTop + target.offsetHeight > menu.clientHeight) {
      menu.scrollTop = target.offsetTop - menu.clientHeight / 2;
    }
  }, [placed]);

  useEffect(() => {
    if (!open) return undefined;
    const onPointer = (e) => {
      if (menuRef.current?.contains(e.target) || trigRef.current?.contains(e.target)) return;
      close(false);
    };
    const onScroll = (e) => {
      if (menuRef.current?.contains(e.target)) return;
      if (!place()) close(false);
    };
    const onResize = () => close(false);
    document.addEventListener("pointerdown", onPointer, true);
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("pointerdown", onPointer, true);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onResize);
    };
  }, [open, close, place]);

  const onMenuKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      close(true);
      return;
    }
    if (!["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
    if (e.target.matches("input")) return;
    const items = [...menuRef.current.querySelectorAll("[data-item]")];
    const i = items.indexOf(document.activeElement);
    const grid = e.target.closest("[data-grid]");
    let next = i;
    const cols = grid ? Number(grid.dataset.grid) : 1;
    if (e.key === "Home") next = 0;
    else if (e.key === "End") next = items.length - 1;
    else if (e.key === "ArrowRight" && grid) next = i + 1;
    else if (e.key === "ArrowLeft" && grid) next = i - 1;
    else if (e.key === "ArrowDown") next = i + (grid ? cols : 1);
    else if (e.key === "ArrowUp") next = i - (grid ? cols : 1);
    else return;
    e.preventDefault();
    items[Math.max(0, Math.min(items.length - 1, next))]?.focus();
  };

  return (
    <>
      <button
        ref={trigRef}
        type="button"
        className={triggerClass}
        aria-label={label}
        title={label}
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onMouseDown={keepSelection}
        onClick={() => (open ? close(false) : setOpen(true))}
        onKeyDown={(e) => {
          if (e.key === "Escape" && open) {
            e.preventDefault();
            close(true);
          }
        }}
      >
        {trigger}
      </button>
      {open
        ? createPortal(
            <div
              ref={menuRef}
              id={menuId}
              className={`wp-menu ${menuClass}`}
              role="group"
              aria-label={label}
              style={pos ? { top: pos.top, left: pos.left } : { top: 0, left: 0, visibility: "hidden" }}
              onKeyDown={onMenuKeyDown}
              onMouseDown={(e) => {
                if (!e.target.closest("input")) e.preventDefault();
              }}
            >
              {children({ close })}
            </div>,
            document.body
          )
        : null}
    </>
  );
}

function MenuItem({ active, onSelect, children, style }) {
  return (
    <button type="button" data-item="" className={`wp-menu__item${active ? " is-on" : ""}`} style={style} onClick={onSelect}>
      <span className="wp-menu__check" aria-hidden="true">
        {active ? <PiCheck /> : null}
      </span>
      {children}
    </button>
  );
}

function Swatches({ colors, current, onPick, cols = 10 }) {
  return (
    <div className="wp-swatches" data-grid={cols} style={{ "--cols": cols }}>
      {colors.map((c) => {
        const value = typeof c === "string" ? c : c.value;
        const name = typeof c === "string" ? c : c.label;
        const on = current && current.toLowerCase() === value.toLowerCase();
        return (
          <button
            key={value}
            type="button"
            data-item=""
            className={`wp-swatch${on ? " is-on" : ""}`}
            style={{ background: value }}
            aria-label={name}
            title={name}
            aria-pressed={on}
            onClick={() => onPick(value)}
          />
        );
      })}
    </div>
  );
}

function Group({ label, children, className = "" }) {
  return (
    <div className={`wp-group ${className}`} role="group" aria-label={label}>
      <div className="wp-group__body">{children}</div>
      <div className="wp-group__label" aria-hidden="true">
        {label}
      </div>
    </div>
  );
}

function LinkForm({ initial, hasLink, onApply, onRemove, close }) {
  const [href, setHref] = useState(initial);
  return (
    <form
      className="wp-linkform"
      onSubmit={(e) => {
        e.preventDefault();
        onApply(href);
        close(false);
      }}
    >
      <label className="wp-menu__heading" htmlFor="wp-link-input">
        Link address
      </label>
      <input
        id="wp-link-input"
        data-autofocus=""
        className="ainput"
        type="text"
        inputMode="url"
        placeholder="https://example.com or name@example.com"
        value={href}
        onChange={(e) => setHref(e.target.value)}
      />
      <div className="wp-linkform__actions">
        <button type="submit" className="abtn abtn--lime abtn--sm">
          {hasLink ? "Update link" : "Insert link"}
        </button>
        {hasLink ? (
          <button
            type="button"
            className="abtn abtn--ghost abtn--sm"
            onClick={() => {
              onRemove();
              close(false);
            }}
          >
            Remove link
          </button>
        ) : null}
      </div>
    </form>
  );
}

/* ── Editor ────────────────────────────────────────────────────────────── */

export default function RichEditor({ value, onChange, labelledBy, describedBy }) {
  const rootRef = useRef(null);
  const lastValue = useRef(value);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const [zoom, setZoom] = useState(100);
  const [fontColor, setFontColor] = useState("#C00000");
  const [markColor, setMarkColor] = useState(HIGHLIGHTS[0].value);

  const editor = useEditor({
    extensions: EXTENSIONS,
    content: toEditorHtml(value),
    shouldRerenderOnTransaction: false,
    editorProps: {
      attributes: {
        class: "wp-doc prose",
        role: "textbox",
        "aria-multiline": "true",
        ...(labelledBy ? { "aria-labelledby": labelledBy } : {}),
        ...(describedBy ? { "aria-describedby": describedBy } : {}),
      },
    },
    onUpdate: ({ editor: e }) => {
      // Empty paragraphs left at the end of the page are not saved.
      const html = e.isEmpty ? "" : e.getHTML().replace(/(<p(\s[^>]*)?><\/p>)+$/, "");
      lastValue.current = html;
      onChangeRef.current(html);
    },
  });

  // Follow outside changes to the value (e.g. the post reloaded from the server).
  useEffect(() => {
    if (!editor || value === lastValue.current) return;
    lastValue.current = value;
    editor.commands.setContent(toEditorHtml(value), { emitUpdate: false });
  }, [editor, value]);

  // Keep the ribbon pinned just below the workspace bar, whatever its height.
  useEffect(() => {
    const bar = document.querySelector(".workspace__bar");
    const root = rootRef.current;
    if (!bar || !root || typeof ResizeObserver === "undefined") return undefined;
    const set = () => root.style.setProperty("--wp-sticky-top", `${bar.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(bar);
    return () => ro.disconnect();
  }, []);

  const s = useEditorState({
    editor,
    selector: ({ editor: e }) => {
      if (!e) return null;
      const ts = e.getAttributes("textStyle");
      return {
        bold: e.isActive("bold"),
        italic: e.isActive("italic"),
        underline: e.isActive("underline"),
        strike: e.isActive("strike"),
        sub: e.isActive("subscript"),
        sup: e.isActive("superscript"),
        bullet: e.isActive("bulletList"),
        ordered: e.isActive("orderedList"),
        quote: e.isActive("blockquote"),
        link: e.isActive("link"),
        href: e.getAttributes("link").href || "",
        block: e.isActive("heading", { level: 2 }) ? "h2" : e.isActive("heading", { level: 3 }) ? "h3" : "p",
        align: ["center", "right", "justify"].find((a) => e.isActive({ textAlign: a })) || "left",
        fontFamily: ts.fontFamily || "",
        fontSize: ts.fontSize || "",
        color: toHex(ts.color),
        highlight: e.isActive("highlight") ? e.getAttributes("highlight").color || HIGHLIGHTS[0].value : "",
        canUndo: e.can().undo(),
        canRedo: e.can().redo(),
        canIndent: e.can().sinkListItem("listItem"),
        canOutdent: e.can().liftListItem("listItem"),
        words: e.storage.characterCount?.words() ?? 0,
        chars: e.storage.characterCount?.characters() ?? 0,
      };
    },
  });

  if (!editor || !s) {
    return <div className="wordpad wordpad--loading" aria-busy="true" />;
  }

  const chain = () => editor.chain().focus();
  const pt = toPt(s.fontSize);
  const setSize = (n) => chain().setFontSize(`${n}pt`).run();
  const grow = () => setSize(SIZES.find((x) => x > (pt ?? DEFAULT_PT)) ?? SIZES[SIZES.length - 1]);
  const shrink = () => setSize([...SIZES].reverse().find((x) => x < (pt ?? DEFAULT_PT)) ?? SIZES[0]);
  const applyColor = (c) => {
    setFontColor(c);
    chain().setColor(c).run();
  };
  const applyHighlight = (c) => {
    setMarkColor(c);
    chain().setHighlight({ color: c }).run();
  };
  const applyLink = (raw) => {
    const href = normaliseHref(raw);
    if (!href) {
      chain().extendMarkRange("link").unsetLink().run();
      return;
    }
    if (editor.state.selection.empty && !s.link) {
      chain()
        .insertContent({ type: "text", text: raw.trim(), marks: [{ type: "link", attrs: { href } }] })
        .run();
    } else {
      chain().extendMarkRange("link").setLink({ href }).run();
    }
  };
  const minutes = Math.max(1, Math.round(s.words / 220));

  return (
    <div className="wordpad" ref={rootRef}>
      <div className="wp-ribbon" role="toolbar" aria-label="Formatting" aria-orientation="horizontal">
        <Group label="Undo" className="wp-group--undo">
          <div className="wp-col">
            <RBtn label="Undo" shortcut="Ctrl+Z" disabled={!s.canUndo} onClick={() => chain().undo().run()}>
              <PiArrowCounterClockwise />
            </RBtn>
            <RBtn label="Redo" shortcut="Ctrl+Y" disabled={!s.canRedo} onClick={() => chain().redo().run()}>
              <PiArrowClockwise />
            </RBtn>
          </div>
        </Group>

        <Group label="Font">
          <div className="wp-row">
            <Dropdown
              label={`Font: ${fontLabel(s.fontFamily)}`}
              triggerClass="rb-select rb-select--font"
              menuClass="wp-menu--fonts"
              trigger={
                <>
                  <span style={{ fontFamily: s.fontFamily || undefined }}>{fontLabel(s.fontFamily)}</span>
                  <PiCaretDown aria-hidden="true" />
                </>
              }
            >
              {({ close }) => (
                <>
                  <MenuItem
                    active={!s.fontFamily}
                    onSelect={() => {
                      chain().unsetFontFamily().run();
                      close(false);
                    }}
                  >
                    Default <span className="wp-menu__hint">article font</span>
                  </MenuItem>
                  <p className="wp-menu__heading">Website fonts · same on every device</p>
                  {SITE_FONTS.map((f) => (
                    <MenuItem
                      key={f.label}
                      active={fontLabel(s.fontFamily) === f.label && !!s.fontFamily}
                      style={{ fontFamily: f.value }}
                      onSelect={() => {
                        chain().setFontFamily(f.value).run();
                        close(false);
                      }}
                    >
                      {f.label}
                    </MenuItem>
                  ))}
                  <p className="wp-menu__heading">Standard fonts · depend on the reader&rsquo;s device</p>
                  {STANDARD_FONTS.map((f) => (
                    <MenuItem
                      key={f.label}
                      active={fontLabel(s.fontFamily) === f.label}
                      style={{ fontFamily: f.value }}
                      onSelect={() => {
                        chain().setFontFamily(f.value).run();
                        close(false);
                      }}
                    >
                      {f.label}
                    </MenuItem>
                  ))}
                </>
              )}
            </Dropdown>
            <Dropdown
              label={`Font size: ${pt ?? "default"}`}
              triggerClass="rb-select rb-select--size"
              menuClass="wp-menu--sizes"
              trigger={
                <>
                  <span>{pt ?? "Auto"}</span>
                  <PiCaretDown aria-hidden="true" />
                </>
              }
            >
              {({ close }) => (
                <>
                  <MenuItem
                    active={pt === null}
                    onSelect={() => {
                      chain().unsetFontSize().run();
                      close(false);
                    }}
                  >
                    Auto
                  </MenuItem>
                  {SIZES.map((n) => (
                    <MenuItem
                      key={n}
                      active={pt === n}
                      onSelect={() => {
                        setSize(n);
                        close(false);
                      }}
                    >
                      {n}
                    </MenuItem>
                  ))}
                </>
              )}
            </Dropdown>
            <RBtn label="Increase font size" onClick={grow} className="rb--aa">
              A<sup>+</sup>
            </RBtn>
            <RBtn label="Decrease font size" onClick={shrink} className="rb--aa rb--aa-small">
              A<sup>−</sup>
            </RBtn>
          </div>
          <div className="wp-row">
            <RBtn label="Bold" shortcut="Ctrl+B" active={s.bold} onClick={() => chain().toggleBold().run()}>
              <PiTextB />
            </RBtn>
            <RBtn label="Italic" shortcut="Ctrl+I" active={s.italic} onClick={() => chain().toggleItalic().run()}>
              <PiTextItalic />
            </RBtn>
            <RBtn label="Underline" shortcut="Ctrl+U" active={s.underline} onClick={() => chain().toggleUnderline().run()}>
              <PiTextUnderline />
            </RBtn>
            <RBtn label="Strikethrough" active={s.strike} onClick={() => chain().toggleStrike().run()}>
              <PiTextStrikethrough />
            </RBtn>
            <RBtn label="Subscript" shortcut="Ctrl+," active={s.sub} onClick={() => chain().unsetSuperscript().toggleSubscript().run()}>
              <PiTextSubscript />
            </RBtn>
            <RBtn label="Superscript" shortcut="Ctrl+." active={s.sup} onClick={() => chain().unsetSubscript().toggleSuperscript().run()}>
              <PiTextSuperscript />
            </RBtn>
            <span className="wp-sep" aria-hidden="true" />
            <span className="rb-split">
              <RBtn label="Font colour" onClick={() => applyColor(fontColor)}>
                <span className="rb-swatch">
                  <span className="rb-swatch__glyph">A</span>
                  <span className="rb-swatch__bar" style={{ background: s.color || fontColor }} />
                </span>
              </RBtn>
              <Dropdown label="Font colour options" triggerClass="rb rb--caret" trigger={<PiCaretDown aria-hidden="true" />}>
                {({ close }) => (
                  <div className="wp-colors">
                    <MenuItem
                      active={!s.color}
                      onSelect={() => {
                        chain().unsetColor().run();
                        close(false);
                      }}
                    >
                      <span className="wp-auto-swatch" aria-hidden="true" /> Automatic
                    </MenuItem>
                    <p className="wp-menu__heading">Theme colours</p>
                    <Swatches
                      colors={THEME_COLORS}
                      current={s.color}
                      onPick={(c) => {
                        applyColor(c);
                        close(false);
                      }}
                    />
                    <p className="wp-menu__heading">Standard colours</p>
                    <Swatches
                      colors={STANDARD_COLORS}
                      current={s.color}
                      onPick={(c) => {
                        applyColor(c);
                        close(false);
                      }}
                    />
                    <label className="wp-menu__item wp-more-colors">
                      <span className="wp-menu__check" aria-hidden="true" />
                      More colours…
                      <input
                        type="color"
                        value={/^#[0-9a-f]{6}$/i.test(s.color) ? s.color : fontColor}
                        onChange={(e) => applyColor(e.target.value)}
                      />
                    </label>
                  </div>
                )}
              </Dropdown>
            </span>
            <span className="rb-split">
              <RBtn label="Text highlight colour" active={!!s.highlight} onClick={() => applyHighlight(markColor)}>
                <span className="rb-swatch">
                  <span className="rb-swatch__glyph rb-swatch__glyph--mark">ab</span>
                  <span className="rb-swatch__bar" style={{ background: s.highlight || markColor }} />
                </span>
              </RBtn>
              <Dropdown label="Highlight colour options" triggerClass="rb rb--caret" trigger={<PiCaretDown aria-hidden="true" />}>
                {({ close }) => (
                  <div className="wp-colors">
                    <Swatches
                      colors={HIGHLIGHTS}
                      current={s.highlight}
                      cols={4}
                      onPick={(c) => {
                        applyHighlight(c);
                        close(false);
                      }}
                    />
                    <MenuItem
                      active={!s.highlight}
                      onSelect={() => {
                        chain().unsetHighlight().run();
                        close(false);
                      }}
                    >
                      No colour
                    </MenuItem>
                  </div>
                )}
              </Dropdown>
            </span>
            <RBtn
              label="Clear all formatting"
              onClick={() => chain().unsetAllMarks().clearNodes().unsetTextAlign().run()}
            >
              <PiEraser />
            </RBtn>
          </div>
        </Group>

        <Group label="Paragraph">
          <div className="wp-row">
            <RBtn label="Bullets" shortcut="Ctrl+Shift+8" active={s.bullet} onClick={() => chain().toggleBulletList().run()}>
              <PiListBullets />
            </RBtn>
            <RBtn label="Numbering" shortcut="Ctrl+Shift+7" active={s.ordered} onClick={() => chain().toggleOrderedList().run()}>
              <PiListNumbers />
            </RBtn>
            <RBtn label="Decrease indent" shortcut="Shift+Tab" disabled={!s.canOutdent} onClick={() => chain().liftListItem("listItem").run()}>
              <PiTextOutdent />
            </RBtn>
            <RBtn label="Increase indent" shortcut="Tab" disabled={!s.canIndent} onClick={() => chain().sinkListItem("listItem").run()}>
              <PiTextIndent />
            </RBtn>
          </div>
          <div className="wp-row">
            <RBtn label="Align left" shortcut="Ctrl+Shift+L" active={s.align === "left"} onClick={() => chain().setTextAlign("left").run()}>
              <PiTextAlignLeft />
            </RBtn>
            <RBtn label="Centre" shortcut="Ctrl+Shift+E" active={s.align === "center"} onClick={() => chain().setTextAlign("center").run()}>
              <PiTextAlignCenter />
            </RBtn>
            <RBtn label="Align right" shortcut="Ctrl+Shift+R" active={s.align === "right"} onClick={() => chain().setTextAlign("right").run()}>
              <PiTextAlignRight />
            </RBtn>
            <RBtn label="Justify" shortcut="Ctrl+Shift+J" active={s.align === "justify"} onClick={() => chain().setTextAlign("justify").run()}>
              <PiTextAlignJustify />
            </RBtn>
          </div>
        </Group>

        <Group label="Styles" className="wp-group--styles">
          <div className="wp-styles">
            <button
              type="button"
              className={`wp-style${s.block === "p" && !s.quote ? " is-on" : ""}`}
              aria-pressed={s.block === "p" && !s.quote}
              onMouseDown={keepSelection}
              onClick={() => chain().setParagraph().unsetBlockquote().run()}
            >
              <span className="wp-style__sample wp-style__sample--normal">AaBbCc</span>
              <span className="wp-style__name">Normal</span>
            </button>
            <button
              type="button"
              className={`wp-style${s.block === "h2" ? " is-on" : ""}`}
              aria-pressed={s.block === "h2"}
              title="Section heading (Ctrl+Alt+2)"
              onMouseDown={keepSelection}
              onClick={() => chain().toggleHeading({ level: 2 }).run()}
            >
              <span className="wp-style__sample wp-style__sample--h2">AaBb</span>
              <span className="wp-style__name">Heading 1</span>
            </button>
            <button
              type="button"
              className={`wp-style${s.block === "h3" ? " is-on" : ""}`}
              aria-pressed={s.block === "h3"}
              title="Sub-heading (Ctrl+Alt+3)"
              onMouseDown={keepSelection}
              onClick={() => chain().toggleHeading({ level: 3 }).run()}
            >
              <span className="wp-style__sample wp-style__sample--h3">AaBbC</span>
              <span className="wp-style__name">Heading 2</span>
            </button>
            <button
              type="button"
              className={`wp-style${s.quote ? " is-on" : ""}`}
              aria-pressed={s.quote}
              title="Quote (Ctrl+Shift+B)"
              onMouseDown={keepSelection}
              onClick={() => chain().toggleBlockquote().run()}
            >
              <span className="wp-style__sample wp-style__sample--quote">AaBbCc</span>
              <span className="wp-style__name">Quote</span>
            </button>
          </div>
        </Group>

        <Group label="Insert">
          <div className="wp-row">
            <Dropdown
              label={s.link ? "Edit link" : "Insert link"}
              triggerClass={`rb rb--labelled${s.link ? " is-on" : ""}`}
              trigger={
                <>
                  <PiLink aria-hidden="true" /> <span>Link</span>
                </>
              }
            >
              {({ close }) => (
                <LinkForm
                  initial={s.href}
                  hasLink={s.link}
                  onApply={applyLink}
                  onRemove={() => chain().extendMarkRange("link").unsetLink().run()}
                  close={close}
                />
              )}
            </Dropdown>
          </div>
          <div className="wp-row">
            <RBtn label="Horizontal line" className="rb--labelled" onClick={() => chain().setHorizontalRule().run()}>
              <PiMinus /> <span>Line</span>
            </RBtn>
          </div>
        </Group>
      </div>

      <div className="wp-canvas">
        <div className="wp-page" style={{ zoom: zoom / 100 }}>
          <EditorContent editor={editor} />
        </div>
      </div>

      <div className="wp-status">
        <span aria-live="polite">
          {s.words.toLocaleString()} {s.words === 1 ? "word" : "words"} · {s.chars.toLocaleString()} characters · ≈ {minutes} min
          read
        </span>
        <span className="wp-zoom">
          <button
            type="button"
            className="rb rb--tiny"
            aria-label="Zoom out"
            title="Zoom out"
            disabled={zoom <= 60}
            onClick={() => setZoom((z) => Math.max(60, z - 10))}
          >
            <PiMinus />
          </button>
          <button type="button" className="wp-zoom__value" title="Reset zoom to 100%" onClick={() => setZoom(100)}>
            {zoom}%
          </button>
          <button
            type="button"
            className="rb rb--tiny"
            aria-label="Zoom in"
            title="Zoom in"
            disabled={zoom >= 200}
            onClick={() => setZoom((z) => Math.min(200, z + 10))}
          >
            <PiPlus />
          </button>
        </span>
      </div>
    </div>
  );
}
