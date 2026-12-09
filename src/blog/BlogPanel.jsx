import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useMutation, useQuery } from "convex/react";
import { Link as RouterLink } from "react-router-dom";
import {
  PiArrowLeft,
  PiArrowUpRight,
  PiCircleNotch,
  PiEye,
  PiFileArrowUp,
  PiMagnifyingGlass,
  PiPencilSimple,
  PiPlus,
  PiSignOut,
  PiTrash,
  PiX,
} from "react-icons/pi";
import { api } from "../../convex/_generated/api";
import { slugify } from "./blogStorage";
import { useBlogAdmin } from "./useBlogAdmin";
import { formatDate, readingTime } from "./blogFormat";
import ArticleBlocks from "./ArticleBlocks";

// The formatting editor is large, so it loads only when the workspace opens.
const RichEditor = lazy(() => import("./RichEditor"));
import { BrandMark } from "../components/SiteHeader";

const FIELDS = ["title", "slug", "excerpt", "body", "published"];

function AdminHead() {
  return (
    <Helmet>
      <title>Blog workspace | Kipkemoi Advocates</title>
      <meta name="robots" content="noindex, nofollow" />
    </Helmet>
  );
}

/* ── Toast ─────────────────────────────────────────────────────────────── */
function useToast() {
  const [toast, setToast] = useState("");
  useEffect(() => {
    if (!toast) return undefined;
    const t = window.setTimeout(() => setToast(""), 6000);
    return () => window.clearTimeout(t);
  }, [toast]);
  const node = (
    <div className="toast-region" role="status" aria-live="polite">
      {toast ? (
        <div className="toast">
          <span>{toast}</span>
          <button type="button" className="toast__close" onClick={() => setToast("")}>
            <PiX aria-hidden="true" />
            <span className="sr-only">Dismiss</span>
          </button>
        </div>
      ) : null}
    </div>
  );
  return [node, setToast];
}

/* ── Confirm dialog (promise based) ───────────────────────────────────── */
function useConfirm() {
  const [req, setReq] = useState(null);
  const ref = useRef(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (req && !d.open) {
      d.showModal();
      d.querySelector("[data-confirm-cancel]")?.focus();
    }
    if (!req && d.open) d.close();
  }, [req]);

  const confirm = useCallback(
    (opts) => new Promise((resolve) => setReq({ ...opts, resolve })),
    []
  );

  const finish = (value) => {
    req?.resolve(value);
    setReq(null);
  };

  const node = (
    <dialog
      ref={ref}
      className="confirm-dialog"
      aria-labelledby="confirm-title"
      aria-describedby="confirm-desc"
      onCancel={(e) => {
        e.preventDefault();
        finish(false);
      }}
    >
      {req ? (
        <>
          <h2 id="confirm-title" className="confirm-dialog__title">
            {req.title}
          </h2>
          <p id="confirm-desc">{req.message}</p>
          <div className="confirm-dialog__actions">
            <button type="button" className="abtn abtn--ghost" onClick={() => finish(false)} data-confirm-cancel>
              Cancel
            </button>
            <button
              type="button"
              className={`abtn ${req.danger ? "abtn--danger" : "abtn--primary"}`}
              onClick={() => finish(true)}
            >
              {req.confirmLabel || "Confirm"}
            </button>
          </div>
        </>
      ) : null}
    </dialog>
  );
  return [node, confirm];
}

/* ── Login ─────────────────────────────────────────────────────────────── */
function AdminLogin({ onLogin }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(false);
  const verifyAdmin = useMutation(api.posts.verifyAdmin);

  const submit = async (e) => {
    e.preventDefault();
    setChecking(true);
    setError("");
    try {
      const result = await verifyAdmin({ adminSecret: password });
      if (result.ok) onLogin(password);
      else setError("Incorrect password.");
    } catch {
      setError("Could not sign in. Try again.");
    } finally {
      setChecking(false);
    }
  };

  return (
    <main className="admin-login">
      <AdminHead />
      <div className="admin-login__card">
        <RouterLink to="/" className="admin-login__brand" aria-label="Kipkemoi Advocates — home">
          <BrandMark compact />
        </RouterLink>
        <h1 className="admin-login__title display">Blog admin</h1>
        <p className="admin-login__lead">
          Sign in to write and publish articles. Posts go live instantly for all visitors.
        </p>
        <form onSubmit={submit} className="admin-login__form" noValidate>
          {/* Lets password managers associate the saved secret with this form. */}
          <input
            type="text"
            name="username"
            autoComplete="username"
            value="blog-admin"
            readOnly
            className="sr-only"
            tabIndex={-1}
            aria-hidden="true"
          />
          <label htmlFor="admin-password" className="alabel">
            Admin password
          </label>
          <input
            id="admin-password"
            type="password"
            className="ainput"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={!!error}
            aria-describedby={error ? "admin-login-error" : undefined}
            autoFocus
          />
          {error ? (
            <p className="admin-login__error" id="admin-login-error" role="alert">
              {error}
            </p>
          ) : null}
          <button type="submit" className="abtn abtn--primary abtn--block" disabled={checking || !password}>
            {checking ? (
              <>
                <PiCircleNotch className="spin" aria-hidden="true" /> Signing in…
              </>
            ) : (
              "Sign in"
            )}
          </button>
        </form>
        <RouterLink to="/" className="admin-login__back">
          <PiArrowLeft aria-hidden="true" /> Back to site
        </RouterLink>
      </div>
    </main>
  );
}

/* ── Workspace ─────────────────────────────────────────────────────────── */
export default function BlogPanel() {
  const { adminSecret, setAdminSecret, clearAdminSecret, isLoggedIn } = useBlogAdmin();
  const posts = useQuery(api.posts.listAll, isLoggedIn ? { adminSecret } : "skip");
  const createPost = useMutation(api.posts.create);
  const savePost = useMutation(api.posts.save);
  const publishPost = useMutation(api.posts.publish);
  const unpublishPost = useMutation(api.posts.unpublish);
  const removePost = useMutation(api.posts.remove);
  const importFromJson = useMutation(api.posts.importFromJson);

  const [selectedId, setSelectedId] = useState(null);
  const [draft, setDraft] = useState(null);
  const [busy, setBusy] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [mode, setMode] = useState("edit");
  const fileImportRef = useRef(null);
  const [toastNode, setToast] = useToast();
  const [confirmNode, confirm] = useConfirm();

  const selected = useMemo(() => posts?.find((p) => p.id === selectedId) ?? null, [posts, selectedId]);

  useEffect(() => {
    if (!selected) {
      setDraft(null);
      return;
    }
    setDraft({
      title: selected.title,
      slug: selected.slug,
      excerpt: selected.excerpt,
      body: selected.body,
      published: selected.published,
    });
  }, [selected]);

  useEffect(() => {
    if (posts && posts.length > 0 && !selectedId) {
      setSelectedId(posts[0].id);
    }
  }, [posts, selectedId]);

  const updateDraft = useCallback((patch) => {
    setDraft((prev) => (prev ? { ...prev, ...patch } : prev));
  }, []);

  const dirty = !!(selected && draft && FIELDS.some((k) => (draft[k] ?? "") !== (selected[k] ?? "")));

  // Warn before leaving the page with unsaved edits.
  useEffect(() => {
    if (!dirty) return undefined;
    const onBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [dirty]);

  const filtered = useMemo(() => {
    if (!posts) return [];
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      if (filter === "published" && !p.published) return false;
      if (filter === "drafts" && p.published) return false;
      if (!q) return true;
      return `${p.title} ${p.slug} ${p.excerpt}`.toLowerCase().includes(q);
    });
  }, [posts, query, filter]);

  if (!isLoggedIn) {
    return <AdminLogin onLogin={setAdminSecret} />;
  }

  if (posts === undefined) {
    return (
      <main className="workspace workspace--loading" aria-busy="true">
        <AdminHead />
        <p role="status">
          <PiCircleNotch className="spin" aria-hidden="true" /> Loading workspace…
        </p>
      </main>
    );
  }

  const confirmDiscard = async () => {
    if (!dirty) return true;
    return confirm({
      title: "Discard unsaved changes?",
      message: "You have edits that have not been saved. They will be lost if you continue.",
      confirmLabel: "Discard changes",
      danger: true,
    });
  };

  const selectPost = async (id) => {
    if (id === selectedId) return;
    if (!(await confirmDiscard())) return;
    setSelectedId(id);
    setMode("edit");
  };

  const addPost = async () => {
    if (!(await confirmDiscard())) return;
    setBusy(true);
    try {
      const id = await createPost({ adminSecret });
      setSelectedId(id);
      setMode("edit");
      setFilter("all");
      setQuery("");
      setToast("New article created.");
    } catch (err) {
      setToast(err?.message || "Could not create article.");
    } finally {
      setBusy(false);
    }
  };

  const saveCurrent = async () => {
    if (!selected || !draft) return;
    setBusy(true);
    try {
      const slug = draft.slug?.trim() || slugify(draft.title);
      const result = await savePost({
        adminSecret,
        id: selected.id,
        title: draft.title,
        slug,
        excerpt: draft.excerpt,
        body: draft.body,
        published: draft.published,
      });
      if (result.slug !== draft.slug) updateDraft({ slug: result.slug });
      setToast("Saved.");
    } catch (err) {
      setToast(err?.message || "Could not save.");
    } finally {
      setBusy(false);
    }
  };

  const publishCurrent = async () => {
    if (!selected || !draft) return;
    setBusy(true);
    try {
      const slug = draft.slug?.trim() || slugify(draft.title);
      const result = await publishPost({
        adminSecret,
        id: selected.id,
        title: draft.title,
        slug,
        excerpt: draft.excerpt,
        body: draft.body,
      });
      updateDraft({ slug: result.slug, published: true });
      setToast("Published — live for all visitors on kipkemoi-advocates.org.");
    } catch (err) {
      setToast(err?.message || "Could not publish.");
    } finally {
      setBusy(false);
    }
  };

  const unpublishCurrent = async () => {
    if (!selected) return;
    setBusy(true);
    try {
      await unpublishPost({ adminSecret, id: selected.id });
      updateDraft({ published: false });
      setToast("Unpublished — removed from the public blog.");
    } catch (err) {
      setToast(err?.message || "Could not unpublish.");
    } finally {
      setBusy(false);
    }
  };

  const removeSelected = async () => {
    if (!selectedId) return;
    const ok = await confirm({
      title: "Delete this article permanently?",
      message: `“${draft?.title?.trim() || "Untitled"}” will be removed from the workspace and the public blog. This cannot be undone.`,
      confirmLabel: "Delete article",
      danger: true,
    });
    if (!ok) return;
    setBusy(true);
    try {
      await removePost({ adminSecret, id: selectedId });
      const remaining = posts.filter((p) => p.id !== selectedId);
      setSelectedId(remaining[0]?.id ?? null);
      setToast("Article deleted.");
    } catch (err) {
      setToast(err?.message || "Could not delete.");
    } finally {
      setBusy(false);
    }
  };

  const signOut = async () => {
    if (!(await confirmDiscard())) return;
    clearAdminSecret();
  };

  const onImportFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const text = await file.text();
      const data = JSON.parse(text);
      const rawPosts = data.posts || data;
      if (!Array.isArray(rawPosts)) {
        setToast("Invalid file: expected { posts: [...] }");
        return;
      }
      const normalized = rawPosts.map((p) => ({
        title: p.title || "",
        slug: p.slug || slugify(p.title),
        excerpt: p.excerpt || "",
        body: p.body || "",
        published: !!p.published,
        createdAt: p.createdAt ? new Date(p.createdAt).getTime() : Date.now(),
        updatedAt: p.updatedAt ? new Date(p.updatedAt).getTime() : Date.now(),
      }));
      const result = await importFromJson({ adminSecret, posts: normalized });
      setToast(`Imported ${result.imported} article(s).`);
    } catch {
      setToast("Could not read JSON.");
    }
  };

  const counts = {
    all: posts.length,
    published: posts.filter((p) => p.published).length,
    drafts: posts.filter((p) => !p.published).length,
  };

  return (
    <div className="workspace">
      <AdminHead />
      <header className="workspace__bar">
        <RouterLink to="/" className="workspace__brand" aria-label="Kipkemoi Advocates — home">
          <BrandMark compact />
        </RouterLink>
        <span className="workspace__name">Blog workspace</span>
        <nav className="workspace__nav" aria-label="Workspace">
          <RouterLink to="/blog" className="abtn abtn--ghost abtn--sm" target="_blank">
            View blog <PiArrowUpRight aria-hidden="true" />
          </RouterLink>
          <RouterLink to="/" className="abtn abtn--ghost abtn--sm">
            Back to site
          </RouterLink>
          <button type="button" className="abtn abtn--ghost abtn--sm" onClick={signOut}>
            <PiSignOut aria-hidden="true" /> Sign out
          </button>
        </nav>
      </header>

      <main className="workspace__main">
        <aside className="ws-side" aria-label="Articles">
          <div className="ws-side__top">
            <button type="button" className="abtn abtn--primary abtn--block" onClick={addPost} disabled={busy}>
              <PiPlus aria-hidden="true" /> New article
            </button>
            <label className="ws-search">
              <PiMagnifyingGlass aria-hidden="true" />
              <span className="sr-only">Search articles</span>
              <input
                type="search"
                className="ainput ainput--search"
                placeholder="Search articles"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <div className="seg" role="group" aria-label="Filter by status">
              {[
                ["all", "All"],
                ["published", "Published"],
                ["drafts", "Drafts"],
              ].map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  className={`seg__btn${filter === key ? " is-active" : ""}`}
                  aria-pressed={filter === key}
                  onClick={() => setFilter(key)}
                >
                  {label} <span className="seg__count">{counts[key]}</span>
                </button>
              ))}
            </div>
          </div>

          <ul className="ws-list">
            {filtered.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  className={`ws-item${p.id === selectedId ? " is-selected" : ""}`}
                  aria-current={p.id === selectedId ? "true" : undefined}
                  onClick={() => selectPost(p.id)}
                >
                  <span className="ws-item__title">{p.title?.trim() || "Untitled"}</span>
                  <span className="ws-item__meta">
                    <span className={`status status--${p.published ? "pub" : "draft"}`}>
                      {p.published ? "Published" : "Draft"}
                    </span>
                    <span>{formatDate(p.updatedAt)}</span>
                  </span>
                </button>
              </li>
            ))}
            {posts.length === 0 ? <li className="ws-list__empty">No articles yet.</li> : null}
            {posts.length > 0 && filtered.length === 0 ? (
              <li className="ws-list__empty">No articles match your search.</li>
            ) : null}
          </ul>

          <div className="ws-import">
            <p className="ws-import__title">Import legacy posts</p>
            <p className="ws-import__text">
              Import a previous <strong>blog-data.json</strong> or workspace backup to move old articles into Convex.
            </p>
            <button type="button" className="abtn abtn--ghost abtn--sm" onClick={() => fileImportRef.current?.click()}>
              <PiFileArrowUp aria-hidden="true" /> Import JSON
            </button>
            <input ref={fileImportRef} type="file" accept="application/json,.json" hidden onChange={onImportFile} />
          </div>
        </aside>

        <section className="ws-editor" aria-label="Editor">
          {!selected || !draft ? (
            <div className="ws-editor__empty">
              <p>Select an article or create a new one.</p>
            </div>
          ) : (
            <>
              <div className="ws-toolbar">
                <div className="ws-toolbar__status">
                  <span className={`status status--${selected.published ? "pub" : "draft"}`}>
                    {selected.published ? "Published" : "Draft"}
                  </span>
                  <span className={`save-state${dirty ? " is-dirty" : ""}`} aria-live="polite">
                    {busy ? "Working…" : dirty ? "Unsaved changes" : `Saved · ${formatDate(selected.updatedAt)}`}
                  </span>
                </div>
                <div className="seg" role="tablist" aria-label="Editor mode">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === "edit"}
                    className={`seg__btn${mode === "edit" ? " is-active" : ""}`}
                    onClick={() => setMode("edit")}
                  >
                    <PiPencilSimple aria-hidden="true" /> Write
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === "preview"}
                    className={`seg__btn${mode === "preview" ? " is-active" : ""}`}
                    onClick={() => setMode("preview")}
                  >
                    <PiEye aria-hidden="true" /> Preview
                  </button>
                </div>
              </div>

              {mode === "edit" ? (
                <div className="ws-form">
                  <div className="afield">
                    <label className="alabel" htmlFor="ws-title">
                      Title
                    </label>
                    <input
                      id="ws-title"
                      className="ainput ainput--title"
                      value={draft.title}
                      onChange={(e) => updateDraft({ title: e.target.value })}
                      onBlur={() => {
                        // New articles get a placeholder address ("post", "post-2"…) from the
                        // server; replace it with one built from the title.
                        const placeholder = !draft.slug?.trim() || /^post(-\d+)?$/.test(draft.slug.trim());
                        if (placeholder && draft.title?.trim()) {
                          updateDraft({ slug: slugify(draft.title) });
                        }
                      }}
                    />
                  </div>
                  <div className="afield">
                    <label className="alabel" htmlFor="ws-slug">
                      URL slug
                    </label>
                    <div className="ainput-prefix">
                      <span aria-hidden="true">/blog/</span>
                      <input
                        id="ws-slug"
                        className="ainput"
                        value={draft.slug}
                        onChange={(e) => updateDraft({ slug: e.target.value })}
                        aria-describedby="ws-slug-help"
                      />
                    </div>
                    <p className="ahelp" id="ws-slug-help">
                      Used in the address: /blog/your-slug
                    </p>
                  </div>
                  <div className="afield">
                    <label className="alabel" htmlFor="ws-excerpt">
                      Excerpt
                    </label>
                    <textarea
                      id="ws-excerpt"
                      className="ainput"
                      rows={3}
                      value={draft.excerpt}
                      onChange={(e) => updateDraft({ excerpt: e.target.value })}
                      aria-describedby="ws-excerpt-help"
                    />
                    <p className="ahelp" id="ws-excerpt-help">
                      Shown in Google search results and on the blog list. {draft.excerpt.length} characters
                      {draft.excerpt.length > 160 ? " — search engines usually show about 155–160." : "."}
                    </p>
                  </div>
                  <div className="afield">
                    <span className="alabel" id="ws-body-label">
                      Body
                    </span>
                    <Suspense
                      fallback={
                        <div className="wordpad wordpad--loading" role="status">
                          <span className="sr-only">Loading editor…</span>
                        </div>
                      }
                    >
                      <RichEditor
                        key={selected.id}
                        value={draft.body}
                        onChange={(body) => updateDraft({ body })}
                        labelledBy="ws-body-label"
                        describedBy="ws-body-help"
                      />
                    </Suspense>
                    <p className="ahelp" id="ws-body-help">
                      Format with the toolbar or the usual shortcuts (Ctrl+B, Ctrl+I, Ctrl+U). Text pasted from
                      Microsoft Word keeps its formatting. ≈ {readingTime(draft.excerpt, draft.body)} min read.
                    </p>
                  </div>
                  <label className="acheck">
                    <input
                      type="checkbox"
                      checked={!!draft.published}
                      onChange={(e) => updateDraft({ published: e.target.checked })}
                    />
                    <span>Published (shown on public blog)</span>
                  </label>
                </div>
              ) : (
                <div className="ws-preview" role="tabpanel" aria-label="Preview">
                  <p className="micro">
                    Preview · {formatDate(selected.updatedAt)} · {readingTime(draft.excerpt, draft.body)} min read
                  </p>
                  <h1 className="display ws-preview__title">{draft.title || "Untitled"}</h1>
                  {draft.excerpt ? <p className="ws-preview__lead">{draft.excerpt}</p> : null}
                  <div className="prose">
                    <ArticleBlocks body={draft.body} />
                    {!draft.body.trim() ? <p className="ahelp">No body text yet.</p> : null}
                  </div>
                </div>
              )}

              <div className="ws-actions">
                <button type="button" className="abtn abtn--lime" onClick={publishCurrent} disabled={busy}>
                  Publish to blog
                </button>
                <button type="button" className="abtn abtn--ghost" onClick={saveCurrent} disabled={busy}>
                  Save draft
                </button>
                {draft.published && (
                  <button type="button" className="abtn abtn--ghost" onClick={unpublishCurrent} disabled={busy}>
                    Unpublish
                  </button>
                )}
                {selected.published ? (
                  <RouterLink
                    to={`/blog/${encodeURIComponent(selected.slug)}`}
                    target="_blank"
                    className="abtn abtn--ghost"
                  >
                    View live <PiArrowUpRight aria-hidden="true" />
                  </RouterLink>
                ) : null}
                <button type="button" className="abtn abtn--danger-ghost ws-actions__delete" onClick={removeSelected} disabled={busy}>
                  <PiTrash aria-hidden="true" /> Delete
                </button>
              </div>
            </>
          )}
        </section>
      </main>

      {toastNode}
      {confirmNode}
    </div>
  );
}
