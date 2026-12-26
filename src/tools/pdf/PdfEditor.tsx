import { useEffect, useRef, useState } from 'react';
import { Canvas, FabricImage, IText, PencilBrush, Rect, Point, type FabricObject } from 'fabric';
import { readPDF, blank, raster, download, type Sheet, type Line } from './document';
import './editor.css';

type Snapshot = { pages: Sheet[]; index: number };
type Mode = 'Select' | 'Replace' | 'Draw' | 'Sign';
const initial: Snapshot = { pages: [], index: 0 };
const tips = {
  Select: 'Drag to move • Corners resize • Double-click text to type',
  Replace: 'Click a blue text area to replace it. Adjust the new text to fit.',
  Draw: 'Draw on the page. Choose Select to move or resize a stroke.',
  Sign: 'Draw your signature with a finger, mouse or stylus. This creates a visual signature.',
};
const corner = { originX: 'left', originY: 'top' } as const;
const serialize = (c: Canvas) => (c.size() ? JSON.stringify(c.toJSON()) : '');

export default function PdfEditor() {
  // A fresh document keeps scripts loaded on other tool routes out of the editor.
  const reload = !!document.querySelector('script[src*="pagead2.googlesyndication.com"]');
  useEffect(() => {
    if (reload) location.replace('/pdf-editor');
  }, [reload]);
  return reload ? <p>Opening editor…</p> : <Workspace />;
}

function Workspace() {
  const pdf = useRef<HTMLInputElement>(null);
  const photo = useRef<HTMLInputElement>(null);
  const holder = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const canvas = useRef<Canvas | null>(null);
  const sources = useRef(new Set<NonNullable<Sheet['source']>>());
  const history = useRef<{ past: Snapshot[]; future: Snapshot[] }>({ past: [], future: [] });
  const current = useRef(initial);
  const [doc, setDoc] = useState(initial);
  const { pages, index } = doc;
  const sheet = pages[index];
  const [name, setName] = useState('Document.pdf');
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  const [mode, setMode] = useState<Mode>('Select');
  const [color, setColor] = useState('#162a54');
  const [size, setSize] = useState(18);
  const [thickness, setThickness] = useState(3);
  const [zoom, setZoom] = useState(100);
  const [view, setView] = useState({ width: 595, height: 842, lines: [] as Line[] });
  const [epoch, setEpoch] = useState(0);
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState(false);
  const [isText, setIsText] = useState(false);
  const [drag, setDrag] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [confirmClose, setConfirmClose] = useState(false);
  const [frame, setFrame] = useState(720);

  function show(next: Snapshot, redraw = true) {
    current.current = next;
    setDoc(next);
    if (redraw) {
      setReady(false);
      setSelected(false);
      setMode('Select');
      setEpoch((v) => v + 1);
    }
  }
  function record(next: Snapshot, redraw = true) {
    const h = history.current;
    h.past.push(current.current);
    if (h.past.length > 40) h.past.shift();
    h.future = [];
    setDirty(true);
    show(next, redraw);
  }
  function saveInk(c: Canvas) {
    const now = current.current;
    const ink = serialize(c);
    if (!now.pages.length || now.pages[now.index].ink === ink) return;
    record({ ...now, pages: now.pages.map((p, i) => (i === now.index ? { ...p, ink } : p)) }, false);
  }
  function finish() {
    const c = canvas.current;
    if (!c) return;
    const item = c.getActiveObject();
    if (item instanceof IText && item.isEditing) item.exitEditing();
    c.discardActiveObject();
    c.requestRenderAll();
    saveInk(c);
  }
  function undo(redo = false) {
    const h = history.current;
    const next = (redo ? h.future : h.past).pop();
    if (next) {
      (redo ? h.past : h.future).push(current.current);
      setDirty(true);
      show(next);
    }
  }
  function cleanup() {
    sources.current.forEach((s) => void s.viewer.destroy());
    sources.current.clear();
  }
  useEffect(() => () => cleanup(), []);
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = true;
    };
    function guard(e: MouseEvent) {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
      const anchor = (e.target as HTMLElement)?.closest('a');
      if (
        anchor &&
        !anchor.download &&
        anchor.target !== '_blank' &&
        !window.confirm('Leave the editor and discard unsaved changes?')
      ) {
        e.preventDefault();
        e.stopPropagation();
      }
    }
    window.addEventListener('beforeunload', warn);
    document.addEventListener('click', guard, true);
    return () => {
      window.removeEventListener('beforeunload', warn);
      document.removeEventListener('click', guard, true);
    };
  }, [dirty]);

  // Only navigation and history restores rebuild the canvas. Typing stays live.
  useEffect(() => {
    const host = holder.current;
    const state = current.current;
    const target = state.pages[state.index];
    if (!host || !target) return;
    let stopped = false;
    let c: Canvas | undefined;
    const box = scroller.current!;
    const observer = new ResizeObserver(() => setFrame(Math.max(180, box.clientWidth - 28)));
    observer.observe(box);
    box.scrollTo(0, 0);
    setError('');
    async function render() {
      const data = await raster(target, true);
      if (stopped) return;
      const el = document.createElement('canvas');
      host!.replaceChildren(data.image, el);
      c = new Canvas(el, {
        width: data.width,
        height: data.height,
        enableRetinaScaling: false,
        preserveObjectStacking: true,
        selection: false,
        skipOffscreen: false,
      });
      if (target.ink) await c.loadFromJSON(target.ink);
      if (stopped) return;
      const stage = c;
      stage.on('object:modified', () => saveInk(stage));
      stage.on('path:created', () => saveInk(stage));
      stage.on('text:editing:exited', () => saveInk(stage));
      function syncControls() {
        const active = stage.getActiveObject();
        setSelected(!!active);
        setIsText(active instanceof IText);
        if (active instanceof IText) {
          setSize(Math.round(active.fontSize));
          if (typeof active.fill === 'string' && /^#[a-f0-9]{6}$/i.test(active.fill))
            setColor(active.fill);
        }
      }
      stage.on('selection:created', syncControls);
      stage.on('selection:updated', syncControls);
      stage.on('selection:cleared', () => setSelected(false));
      stage.renderAll();
      canvas.current = stage;
      setView({ width: data.width, height: data.height, lines: data.lines });
      setReady(true);
    }
    render().catch(() => {
      if (!stopped) setError('Could not display this page. Try another page or an unlocked PDF.');
    });
    return () => {
      stopped = true;
      observer.disconnect();
      canvas.current = null;
      void c?.dispose();
      host.replaceChildren();
    };
  }, [epoch]);

  const opened = !!sheet;
  useEffect(() => {
    if (opened)
      scroller.current
        ?.closest('.pdf')
        ?.querySelector('.pdf-file')
        ?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }, [opened]);

  const displayWidth = (frame * zoom) / 100;
  const displayHeight = (displayWidth * view.height) / view.width;
  useEffect(() => {
    const c = canvas.current;
    if (!c || !ready) return;
    c.setDimensions({ width: displayWidth + 'px', height: displayHeight + 'px' }, { cssOnly: true });
    c.isDrawingMode = mode === 'Draw' || mode === 'Sign';
    c.skipTargetFind = mode === 'Replace';
    if (c.isDrawingMode) {
      c.discardActiveObject();
      const brush = new PencilBrush(c);
      brush.color = color;
      brush.width = mode === 'Sign' ? 1.8 : thickness;
      c.freeDrawingBrush = brush;
    }
    c.requestRenderAll();
  }, [mode, color, thickness, displayWidth, displayHeight, ready]);

  function remove() {
    const c = canvas.current!;
    const objects = c.getActiveObjects();
    c.discardActiveObject();
    c.remove(...objects);
    saveInk(c);
  }
  useEffect(() => {
    if (!ready || busy || confirmClose) return;
    function key(e: KeyboardEvent) {
      if ((e.target as HTMLElement)?.closest('input,textarea,select,[contenteditable]')) return;
      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (canvas.current?.getActiveObject()) {
          e.preventDefault();
          remove();
        }
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        undo(e.shiftKey);
      }
      if (e.key === 'Escape') {
        finish();
        setMode('Select');
      }
    }
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [ready, busy, confirmClose]);

  async function open(file?: File) {
    if (!file || busy) return;
    setError('');
    finish();
    setBusy('Opening PDF…');
    try {
      const added = await readPDF(file);
      sources.current.add(added[0].source!);
      const prior = current.current.pages;
      if (!prior.length) {
        setName(file.name);
        show({ pages: added, index: 0 });
      } else record({ pages: [...prior, ...added], index: prior.length });
    } catch {
      setError('Could not open this file. Choose a valid PDF without password protection.');
    } finally {
      setBusy('');
    }
  }
  function addBlank() {
    finish();
    const list = [...current.current.pages];
    const at = list.length ? index + 1 : 0;
    list.splice(at, 0, blank());
    if (!at) show({ pages: list, index: 0 });
    else record({ pages: list, index: at });
  }
  function go(i: number) {
    finish();
    show({ ...current.current, index: i });
  }
  function arrange(action: 'left' | 'right' | 'delete' | 'duplicate' | 'rotate') {
    finish();
    const list = [...current.current.pages];
    const page = list[index];
    let at = index;
    if (action === 'rotate') {
      const c = canvas.current!;
      for (const obj of c.getObjects()) {
        const center = obj.getCenterPoint();
        obj.rotate((obj.angle + 90) % 360);
        obj.setPositionByOrigin(new Point(view.height - center.y, center.x), 'center', 'center');
      }
      list[index] = { ...page, angle: (page.angle + 90) % 360, ink: serialize(c) };
    } else if (action === 'delete') {
      list.splice(index, 1);
      at = Math.min(at, list.length - 1);
    } else if (action === 'duplicate') {
      list.splice(++at, 0, { ...page });
    } else {
      at += action === 'left' ? -1 : 1;
      list.splice(index, 1);
      list.splice(at, 0, page);
    }
    record({ pages: list, index: at });
  }
  function place(obj: FabricObject, line?: Line) {
    const c = canvas.current!;
    if (!line) finish();
    c.isDrawingMode = false;
    c.skipTargetFind = false;
    setMode('Select');
    if (!line) {
      const box = scroller.current!;
      const centerY = Math.min(
        view.height * 0.9,
        ((box.scrollTop + box.clientHeight / 2 - 14) * view.width) / displayWidth,
      );
      const centerX =
        displayWidth <= box.clientWidth
          ? view.width / 2
          : ((box.scrollLeft + box.clientWidth / 2 - 14) * view.width) / displayWidth;
      obj.setPositionByOrigin(new Point(centerX, centerY), 'center', 'center');
    }
    c.add(obj);
    c.setActiveObject(obj);
    c.requestRenderAll();
    if (obj instanceof IText) {
      obj.enterEditing();
      obj.selectAll();
    }
    saveInk(c);
  }
  function text(line?: Line) {
    const c = canvas.current!;
    finish();
    if (line)
      c.add(
        new Rect({
          ...corner,
          left: line.x - 1,
          top: line.y - 1,
          width: line.w + 2,
          height: line.h + 2,
          fill: 'white',
          strokeWidth: 0,
        }),
      );
    const item = new IText(line?.text || 'Your text', {
      ...corner,
      fontFamily: 'Arial, sans-serif',
      fontSize: line?.h || size,
      fill: color,
      left: line?.x || 0,
      top: line ? line.y - line.h * 0.08 : 0,
      strokeWidth: 0,
    });
    if (line && item.width > 0) item.scaleX = line.w / item.width;
    place(item, line);
  }
  async function addPhoto(file?: File) {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setBusy('Adding image…');
    try {
      if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) throw Error();
      const image = await FabricImage.fromURL(url);
      const small = image.toCanvasElement({
        multiplier: Math.min(1, 2000 / Math.max(image.width, image.height)),
      });
      const item = await FabricImage.fromURL(small.toDataURL('image/png'));
      item.scale(Math.min((view.width * 0.38) / item.width, (view.height * 0.38) / item.height));
      place(item);
    } catch {
      setError('Choose a PNG, JPG or WebP image.');
    } finally {
      URL.revokeObjectURL(url);
      setBusy('');
    }
  }
  async function exportPDF() {
    finish();
    setError('');
    setBusy('Preparing PDF…');
    try {
      await download(current.current.pages, name, setBusy);
      setDirty(false);
    } catch {
      setError('Export failed. Try fewer pages or smaller images. Your work is still open.');
    } finally {
      setBusy('');
    }
  }
  function close() {
    cleanup();
    setConfirmClose(false);
    history.current = { past: [], future: [] };
    setDirty(false);
    setName('Document.pdf');
    setError('');
    setZoom(100);
    show(initial);
  }
  return (
    <div className="pdf">
      <input
        hidden
        type="file"
        ref={pdf}
        accept=".pdf,application/pdf"
        aria-label="Open PDF"
        onChange={(e) => {
          void open(e.target.files?.[0]);
          e.target.value = '';
        }}
      />
      <input
        hidden
        type="file"
        ref={photo}
        accept="image/png,image/jpeg,image/webp"
        aria-label="Insert image"
        onChange={(e) => {
          void addPhoto(e.target.files?.[0]);
          e.target.value = '';
        }}
      />
      {error && <p role="alert">{error}</p>}
      {busy && <p role="status">{busy}</p>}
      {!sheet ? (
        <div
          className={'pdf-drop' + (drag ? ' over' : '')}
          onDragOver={(e) => {
            e.preventDefault();
            setDrag(true);
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDrag(false);
            void open(e.dataTransfer.files[0]);
          }}
        >
          <svg width="94" height="88" viewBox="0 0 94 88" aria-hidden="true">
            <rect
              x="14"
              y="12"
              width="54"
              height="66"
              rx="7"
              fill="#abcaff"
              transform="rotate(-13 41 45)"
            />
            <rect
              x="26"
              y="6"
              width="52"
              height="68"
              rx="6"
              fill="white"
              stroke="#2563eb"
              strokeWidth="2"
            />
            <path
              d="M37 22h28m-28 8h20m-20 9h16"
              stroke="#93b5fc"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M50 60l3-11 25-25q3-3 6 0l4 4q3 3 0 6L63 59z"
              fill="#2563eb"
              stroke="white"
              strokeWidth="2"
            />
            <rect x="17" y="47" width="34" height="20" fill="#193d86" rx="4" />
            <text x="22" y="61" fill="white" fontSize="12" fontWeight="700">
              PDF
            </text>
          </svg>
          <h2>Drop a PDF here</h2>
          <p>Work in your browser. No sign-up or upload.</p>
          <div className="pdf-row">
            <button className="primary" disabled={!!busy} onClick={() => pdf.current?.click()}>
              Open PDF
            </button>
            <button disabled={!!busy} onClick={addBlank}>
              Start blank
            </button>
          </div>
        </div>
      ) : (
        <>
          {confirmClose && (
            <div className="pdf-row" role="alert">
              Discard unsaved edits?
              <button onClick={() => setConfirmClose(false)}>Keep editing</button>
              <button onClick={close}>Discard</button>
            </div>
          )}
          <fieldset disabled={!!busy || confirmClose}>
            <div className="pdf-row pdf-file">
              <strong title={name}>{name}</strong>
              <button onClick={() => undo()} disabled={!history.current.past.length || !ready}>
                ↶ Undo
              </button>
              <button onClick={() => undo(true)} disabled={!history.current.future.length || !ready}>
                ↷ Redo
              </button>
              <button className="primary" disabled={!ready} onClick={exportPDF}>
                Download PDF
              </button>
              <button
                aria-label="Close PDF"
                title="Close PDF"
                onClick={() => (dirty ? setConfirmClose(true) : close())}
              >
                ✕
              </button>
            </div>
            <fieldset disabled={!ready} className="pdf-tools">
              <div className="pdf-row">
                {(['Select', 'Replace'] as Mode[]).map((m) => (
                  <button
                    key={m}
                    aria-pressed={mode === m}
                    onClick={() => {
                      finish();
                      setMode(m);
                    }}
                  >
                    {m}
                  </button>
                ))}
                <button onClick={() => text()}>＋ Text</button>
                <button onClick={() => photo.current?.click()}>Image</button>
                {(['Draw', 'Sign'] as Mode[]).map((m) => (
                  <button
                    key={m}
                    aria-pressed={mode === m}
                    onClick={() => {
                      finish();
                      setMode(m);
                    }}
                  >
                    {m}
                  </button>
                ))}
                <button
                  onClick={() =>
                    place(
                      new Rect({
                        width: view.width / 4,
                        height: 20,
                        fill: '#ffe32b',
                        opacity: 0.42,
                        strokeWidth: 0,
                      }),
                    )
                  }
                >
                  Highlight
                </button>
                <button
                  onClick={() =>
                    place(new Rect({ width: view.width / 4, height: 25, fill: 'white', strokeWidth: 0 }))
                  }
                >
                  Cover
                </button>
                <button disabled={!selected} onClick={remove}>
                  Remove
                </button>
              </div>
              <div className="pdf-row pdf-format">
                <label>
                  Color{' '}
                  <input
                    type="color"
                    value={color}
                    onChange={(e) => {
                      setColor(e.target.value);
                      const c = canvas.current!,
                        o = c.getActiveObject();
                      if (o instanceof IText) {
                        o.set('fill', e.target.value);
                        c.requestRenderAll();
                        saveInk(c);
                      }
                    }}
                  />
                </label>
                {mode === 'Draw' ? (
                  <label>
                    Width{' '}
                    <input
                      type="range"
                      min="1"
                      max="20"
                      value={thickness}
                      onChange={(e) => setThickness(+e.target.value)}
                    />
                  </label>
                ) : (
                  <label>
                    Text size{' '}
                    <select
                      value={size}
                      onChange={(e) => {
                        setSize(+e.target.value);
                        const c = canvas.current!,
                          o = c.getActiveObject();
                        if (o instanceof IText) {
                          o.set('fontSize', +e.target.value);
                          o.setCoords();
                          c.requestRenderAll();
                          saveInk(c);
                        }
                      }}
                    >
                      {Array.from(new Set([8, 10, 12, 14, 16, 18, 20, 24, 28, 32, 36, 48, 60, 72, size]))
                        .sort((a, b) => a - b)
                        .map((n) => (
                          <option key={n}>{n}</option>
                        ))}
                    </select>
                  </label>
                )}
                <button
                  onClick={() => {
                    const c = canvas.current!,
                      o = c.getActiveObject();
                    if (o instanceof IText) {
                      o.set('fontWeight', o.fontWeight === 'bold' ? 'normal' : 'bold');
                      c.requestRenderAll();
                      saveInk(c);
                    }
                  }}
                  disabled={!selected || !isText}
                >
                  Bold
                </button>
                <span className="pdf-space" />
                <button aria-label="Zoom out" disabled={zoom <= 50} onClick={() => setZoom(zoom - 25)}>
                  −
                </button>
                <button onClick={() => setZoom(100)} title="Fit width">
                  {zoom}%
                </button>
                <button aria-label="Zoom in" disabled={zoom >= 300} onClick={() => setZoom(zoom + 25)}>
                  ＋
                </button>
              </div>
            </fieldset>
            <div className="pdf-row pdf-nav">
              <button aria-label="Previous page" disabled={index === 0} onClick={() => go(index - 1)}>
                ‹
              </button>
              <label>
                Page{' '}
                <select aria-label="Page" value={index} onChange={(e) => go(+e.target.value)}>
                  {pages.map((_, i) => (
                    <option value={i} key={i}>
                      {i + 1}
                    </option>
                  ))}
                </select>{' '}
                of {pages.length}
              </label>
              <button
                aria-label="Next page"
                disabled={index === pages.length - 1}
                onClick={() => go(index + 1)}
              >
                ›
              </button>
              <button onClick={() => arrange('left')} disabled={!index}>
                Earlier
              </button>
              <button onClick={() => arrange('right')} disabled={index === pages.length - 1}>
                Later
              </button>
              <button onClick={() => arrange('rotate')} disabled={!ready}>
                ↻ Rotate
              </button>
              <button onClick={() => arrange('duplicate')}>Duplicate</button>
              <button onClick={() => arrange('delete')} disabled={pages.length === 1}>
                Delete page
              </button>
              <button onClick={addBlank}>＋ Blank</button>
              <button onClick={() => pdf.current?.click()}>＋ PDF</button>
            </div>
          </fieldset>
          <div className="pdf-tip" role="status">
            {!ready
              ? error
                ? 'Preview unavailable'
                : 'Rendering page…'
              : mode === 'Replace' && !view.lines.length
                ? 'No horizontal text detected. Try Cover and Text on scans.'
                : tips[mode]}
          </div>
          <div ref={scroller} className="pdf-scroll" inert={!!busy || confirmClose || !ready}>
            <div
              className="pdf-paper"
              style={{
                width: displayWidth,
                height: displayHeight,
                visibility: ready ? 'visible' : 'hidden',
              }}
            >
              <div ref={holder} className="pdf-stage" />
              {mode === 'Replace' &&
                view.lines.map((line, i) => (
                  <button
                    key={i}
                    title={line.text}
                    aria-label={'Replace ' + line.text}
                    className="pdf-line"
                    onClick={() => text(line)}
                    style={{
                      left: (line.x / view.width) * 100 + '%',
                      top: (line.y / view.height) * 100 + '%',
                      width: (line.w / view.width) * 100 + '%',
                      height: (line.h / view.height) * 100 + '%',
                    }}
                  />
                ))}
            </div>
          </div>
          <small>
            Edited pages download as images. Keep the original for searchable text. Cover is for visual
            edits only.
          </small>
        </>
      )}
    </div>
  );
}
