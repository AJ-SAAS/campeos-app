// Ask Eos from anywhere: fire this event and the Eos chat opens.
export const OPEN_EOS_EVENT = "campeos:open-eos";

// The post editor says when it opens and closes (detail: true/false), so
// the corner Eos hidden behind it can stop drawing meanwhile. Browsers
// only allow a handful of live 3D canvases at once.
export const EDITOR_OPEN_EVENT = "campeos:editor-open";
