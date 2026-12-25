# @smartdoca/markdown

[中文](README.zh-CN.md)

Embeddable collaborative Markdown editor for React. It renders GFM, code, math, Mermaid, and a split preview. The host owns identity, files, permissions, and the durable save path.

Licensed under [MIT](LICENSE).

## Install

```sh
npm install @smartdoca/markdown react react-dom yjs
```

```tsx
import { CollaborativeMarkdownEditor } from "@smartdoca/markdown";
import "@smartdoca/markdown/style.css";

export function Markdown({ markdown }: { markdown: string }) {
  return <CollaborativeMarkdownEditor initialValue={markdown} mode="edit" height="100%" />;
}
```

A host-managed session replaces `roomId` and `websocketUrl`. Without `collaboration`, both `roomId` and `websocketUrl` are required.

## Props

`CollaborativeMarkdownEditor` accepts `CollaborativeMarkdownEditorProps`.

| Prop | Type | Role |
|---|---|---|
| `collaboration` | `CollaborationSession` | Stable host session. When set, the package does not open its own WebSocket or IndexedDB transport. |
| `roomId` | `string` | Demo transport room. Required only without `collaboration`. |
| `websocketUrl` | `string` | Demo transport URL. Required only without `collaboration`. |
| `initialValue` | `string` | Markdown used when the session starts. |
| `user` | `CollaborationUser` | Display identity for the built-in transport. |
| `mode` | `EditorMode` | `readonly` stops editing. |
| `resources` | `EditorResources` | Host asset callbacks. Keep the object reference stable for the session. |
| `onImagePreview` | `(event: MarkdownImagePreviewEvent) => void` | Takes over image/diagram preview with the current item and document gallery. |
| `uploadImage` | `(file) => Promise<string>` | Image upload. Defaults to a data URL. |
| `onChange` | `(markdown) => void` | Local markdown text. |
| `onConnectionChange` | `(state) => void` | Connection state. |
| `selectionActions` | `MarkdownSelectionAction[]` | Actions near a valid selection, or in the toolbar as fallback. |
| `selectionToolbar` | `boolean` | Floating actions. Defaults to `true`. `false` keeps actions in the top toolbar. |
| `toolbarActions` | `MarkdownSelectionAction[]` | Actions always shown in the top toolbar. |
| `components` | `CollaborativeMarkdownEditorComponents` | Replaces header, loading, or footer without replacing the Yjs lifecycle. |
| `defaultViewMode` | `ViewMode` | Initial editor, preview, or split view. |
| `syncScroll` | `boolean` | Scrolls the preview with the editor. Defaults to `true`. |
| `previewDebounceMs` | `number` | Preview debounce. Automatic timing is 150ms for large documents, otherwise 0. |
| `locale` | `string` | `zh`, `en`, `zh-Hant`, `ja`, `fr`, `ko`, `es`, `ru`. Omitted uses Simplified Chinese. Unknown codes use English. |
| `messages` | `EditorMessages` | Replaces individual catalog entries. |
| `title`, `className`, `height` | | Chrome and layout. `height` defaults to `100vh`. |
| `persistence`, `persistenceKey` | | Built-in IndexedDB for the demo transport. Leave them off for a host session. |

## Collaboration

Give the host `collaboration` session to the editor and keep that object for the life of the document.

- Local text updates are observed from the session. Remote updates are applied to the same `Y.Doc`. Do not echo remote text into a second save request.
- `mode="readonly"` does not publish edits.
- Selection actions and comment ranges use `resolveMarkdownTextAnchor`. Anchors are text positions, not screen coordinates.
- `locale` and `messages` change interface copy only.

Other entry points on the package root include `MarkdownPreview`, `importMarkdownFile`, `exportMarkdownFile`, `importPdfFile`, and `exportPdfFile`.

Import `katex/dist/katex.min.css` in the host when displaying math. PDF runtimes load only when `importPdfFile` or `exportPdfFile` is explicitly called.

## Image preview

Click an image or Mermaid diagram to open the built-in gallery. Drag to pan, use the wheel or buttons to zoom, and switch images with the previous/next buttons, arrow keys, or a horizontal touch swipe at the initial zoom. Escape closes the gallery. Preview also works in readonly mode and never changes Markdown or collaboration state.

Both `CollaborativeMarkdownEditor` and `MarkdownPreview` accept `onImagePreview`. Supplying it delegates the complete preview to the host. Custom `components.Preview` wrappers must forward this prop. The exported `MarkdownImagePreviewEvent` includes `image`, `images` in document order, and `index`; each `MarkdownPreviewImage` retains its original `path`, display metadata, and current resolved `src`. Keep resource authorization and URL resolution in the host. See [the event contract](docs/IMAGE_PREVIEW.md).

Pass `colorMode="dark"` to `CollaborativeMarkdownEditor` or `MarkdownPreview` for dark display. The default is light.

## Integration changes in 0.4.10

Use markdownStateError for strict root, metadata and plain-text checks. The editor handle returns scrollOffset, scrollExtent and anchorPosition. markdownScrollRanges measures nested scroll containers. Set data-compact-editor on an ancestor for narrow screens.
