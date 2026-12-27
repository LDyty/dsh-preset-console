window.__ModuleLoader__.load({ id: "dsh-preset-console", factory: (require) => {
var module = { exports: {} }; var exports = module.exports;
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
let react = require("react");
let react_jsx_runtime = require("react/jsx-runtime");
//#region src/client-style.js
/** Browser styles for the preset console settings section. */
const STYLE = `
.ps-root {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  max-width: 720px;
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  line-height: 20px;
}
.ps-root *, .ps-root *::before, .ps-root *::after { box-sizing: border-box; }
.ps-root button, .ps-root input, .ps-root select, .ps-root textarea { font: inherit; }
.ps-header { display: flex; flex-direction: column; gap: 4px; }
.ps-title { margin: 0; font-size: 16px; font-weight: 500; line-height: 24px; }
.ps-intro { margin: 0; font-size: 14px; line-height: 22px; color: var(--dsw-alias-label-tertiary); }
.ps-note { margin: 0; font-size: 12px; line-height: 19px; color: var(--dsw-alias-label-tertiary); }
.ps-note code { font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace); font-size: 11px; }
.ps-migration {
  padding: 12px 14px;
  border: 0.5px solid var(--dsw-alias-settings-card-stroke);
  border-radius: var(--dsw-radius-xl);
  background: var(--dsw-alias-settings-card-fill);
}
.ps-migration summary { cursor: pointer; font-size: 13px; font-weight: 500; line-height: 20px; color: var(--dsw-alias-label-secondary); }
.ps-migration-body { display: flex; flex-direction: column; gap: 8px; margin-top: 8px; }
.ps-migration-steps { display: flex; flex-direction: column; gap: 4px; margin: 0; padding-left: 20px; font-size: 12px; line-height: 19px; color: var(--dsw-alias-label-secondary); }
.ps-migration code { font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace); font-size: 11px; overflow-wrap: anywhere; }

.ps-toolbar { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
.ps-toolbar-left { display: flex; align-items: center; gap: 8px; min-width: 0; }
.ps-count { font-size: 12px; color: var(--dsw-alias-label-tertiary); }
.ps-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }

.ps-button {
  display: inline-flex; align-items: center; justify-content: center; gap: 4px;
  height: 32px; padding: 0 12px; border: 0; border-radius: var(--dsw-radius-md);
  background: transparent; color: var(--dsw-alias-label-primary);
  font-size: 13px; line-height: 20px; white-space: nowrap; cursor: pointer;
}
.ps-button:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); }
.ps-button:disabled { opacity: .45; cursor: not-allowed; }
.ps-button-primary { background: var(--dsw-alias-button-primary-fill); color: var(--dsw-alias-label-primary-foreground); }
.ps-button-primary:hover:not(:disabled) { background: var(--dsw-alias-button-primary-hover); }
.ps-button-danger { background: var(--dsw-alias-state-error-primary); color: var(--dsw-alias-label-primary-foreground); }
.ps-button-danger:hover:not(:disabled) { background: var(--dsw-alias-state-error-primary); opacity: .88; }
.ps-button-outline { border: 0.5px solid var(--dsw-alias-border-l3); }
.ps-button-sm { height: 28px; padding: 0 10px; font-size: 12px; line-height: 18px; }
.ps-button:focus-visible, .ps-tab:focus-visible, .ps-card-main:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 1px;
}

.ps-banner {
  margin: 0; padding: 10px 12px; border-radius: var(--dsw-radius-md);
  font-size: 12px; line-height: 19px; overflow-wrap: anywhere;
}
.ps-banner-error { background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 12%, transparent); color: var(--dsw-alias-state-error-primary); }
.ps-banner-success { background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 14%, transparent); color: var(--dsw-alias-state-success-primary); }
.ps-banner-warning { background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent); color: var(--dsw-alias-label-secondary); border: 0.5px solid var(--dsw-alias-border-l3); }

.ps-empty {
  display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 28px 18px;
  border: 1px dashed var(--dsw-alias-border-l3); border-radius: var(--dsw-radius-xl);
  text-align: center;
}
.ps-empty-title { margin: 0; font-size: 14px; font-weight: 500; }
.ps-empty-text { margin: 0; max-width: 440px; font-size: 12px; line-height: 19px; color: var(--dsw-alias-label-tertiary); }

.ps-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 12px; }
.ps-card {
  display: flex; flex-direction: column; overflow: hidden;
  border: 0.5px solid var(--dsw-alias-settings-card-stroke);
  border-radius: var(--dsw-radius-xl);
  background: var(--dsw-alias-settings-card-fill);
}
.ps-card-main {
  appearance: none; display: flex; flex: 1; flex-direction: column; gap: 8px;
  padding: 14px; border: 0; background: transparent; color: inherit; text-align: left; cursor: pointer;
}
.ps-card-main:hover { background: var(--dsw-alias-interactive-bg-hover); }
.ps-card-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }
.ps-card-title { font-size: 14px; font-weight: 500; line-height: 22px; overflow-wrap: anywhere; }
.ps-card-id {
  margin: 0; font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 11px; line-height: 17px; color: var(--dsw-alias-label-tertiary); overflow-wrap: anywhere;
}
.ps-card-desc { margin: 0; font-size: 12px; line-height: 19px; color: var(--dsw-alias-label-secondary); overflow-wrap: anywhere; }
.ps-card-meta { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.ps-tag {
  display: inline-flex; align-items: center; padding: 1px 7px; border-radius: 999px;
  font-size: 10.5px; line-height: 17px; white-space: nowrap;
  background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-tertiary);
}
.ps-tag-danger { background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 15%, transparent); color: var(--dsw-alias-state-error-primary); }
.ps-tag-primary { background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 15%, transparent); color: var(--dsw-alias-state-business-primary); }

.ps-form { display: flex; flex-direction: column; gap: 14px; }
.ps-panel {
  display: flex; flex-direction: column; gap: 14px; padding: 16px;
  border: 0.5px solid var(--dsw-alias-settings-card-stroke);
  border-radius: var(--dsw-radius-xl);
  background: var(--dsw-alias-settings-card-fill);
}
.ps-panel-plain { padding: 0; border: 0; background: transparent; }
.ps-section-head { display: flex; flex-direction: column; gap: 4px; }
.ps-section-title { margin: 0; font-size: 13px; font-weight: 500; line-height: 20px; }
.ps-section-desc { margin: 0; font-size: 12px; line-height: 19px; color: var(--dsw-alias-label-tertiary); }
.ps-field { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.ps-field-row { display: grid; grid-template-columns: minmax(0, 1fr) 120px; gap: 12px; align-items: start; }
.ps-label { font-size: 12px; font-weight: 500; color: var(--dsw-alias-label-secondary); }
.ps-hint { margin: 0; font-size: 11px; line-height: 17px; color: var(--dsw-alias-label-tertiary); }
.ps-input, .ps-select, .ps-textarea {
  width: 100%; box-sizing: border-box; padding: 7px 10px;
  border: 0.5px solid var(--dsw-alias-border-l4); border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-3); color: var(--dsw-alias-label-primary);
  font-size: 13px; line-height: 20px;
}
.ps-input:disabled { opacity: .6; }
.ps-input::placeholder, .ps-textarea::placeholder { color: var(--dsw-alias-label-tertiary); }
.ps-input:focus-visible, .ps-select:focus-visible, .ps-textarea:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 1px;
}
.ps-input[aria-invalid='true'] { border-color: var(--dsw-alias-state-error-primary); }
.ps-textarea { resize: vertical; min-height: 96px; }
.ps-select { min-height: 34px; }
.ps-editor-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.ps-editor-heading { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.ps-editor-title { margin: 0; font-size: 15px; font-weight: 500; line-height: 22px; overflow-wrap: anywhere; }
.ps-editor-sub { margin: 0; font-size: 11px; line-height: 17px; color: var(--dsw-alias-label-tertiary); }
.ps-editor-meta { display: flex; flex-direction: column; gap: 2px; }

.ps-tabs {
  display: inline-flex; align-self: flex-start; gap: 2px; padding: 2px;
  border: 0.5px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-2);
}
.ps-tab {
  border: 0; border-radius: var(--dsw-radius-sm); background: transparent;
  padding: 4px 10px; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; cursor: pointer;
}
.ps-tab-active { background: var(--dsw-alias-bg-layer-3); color: var(--dsw-alias-label-primary); }

.ps-tree {
  display: flex; flex-direction: column; gap: 2px; padding: 8px;
  border: 0.5px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-bg-layer-1);
  max-height: 480px; overflow: auto;
}
.ps-tree-row {
  display: flex; align-items: flex-start; gap: 8px; padding: 5px 4px;
  border-radius: var(--dsw-radius-sm);
}
.ps-tree-row:hover { background: var(--dsw-alias-interactive-bg-hover); }
.ps-tree-row-blocked { opacity: .55; }
.ps-tree-text { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.ps-tree-title { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.ps-tree-label { font-size: 13px; line-height: 20px; overflow-wrap: anywhere; }
.ps-tree-meta {
  font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 10.5px; line-height: 16px; color: var(--dsw-alias-label-tertiary); overflow-wrap: anywhere;
}
.ps-row-desc {
  margin: 2px 0 0; font-size: 11px; line-height: 17px;
  color: var(--dsw-alias-label-secondary); overflow-wrap: anywhere;
}
.ps-tree-children {
  display: flex; flex-direction: column; gap: 2px;
  margin-left: 20px; padding-left: 10px; border-left: 0.5px solid var(--dsw-alias-border-l3);
}
.ps-checkbox { width: 14px; height: 14px; margin: 3px 0 0; flex: 0 0 auto; accent-color: var(--dsw-alias-state-business-primary); }
.ps-badge {
  display: inline-flex; align-items: center; padding: 1px 6px; border-radius: 999px;
  background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-tertiary);
  font-size: 10.5px; line-height: 16px; white-space: nowrap;
}
.ps-badge-warn { background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent); color: var(--dsw-alias-label-secondary); }
.ps-details { margin-left: 22px; padding-bottom: 4px; }
.ps-details summary { cursor: pointer; font-size: 10.5px; line-height: 16px; color: var(--dsw-alias-label-tertiary); }
.ps-details pre {
  margin: 4px 0 0; padding: 8px; border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-secondary);
  font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 11px; line-height: 1.55; max-height: 220px; overflow: auto; white-space: pre-wrap; overflow-wrap: anywhere;
}

.ps-skill-tools { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.ps-skill-tools .ps-input { flex: 1; min-width: 150px; }
.ps-skill-list {
  display: flex; flex-direction: column; max-height: 300px; overflow: auto;
  border: 0.5px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-bg-layer-1);
}
.ps-skill { display: flex; align-items: flex-start; gap: 8px; padding: 8px 10px; }
.ps-skill + .ps-skill { border-top: 0.5px solid var(--dsw-alias-border-l2); }
.ps-skill-main { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.ps-skill-name { font-size: 12px; line-height: 19px; overflow-wrap: anywhere; }
.ps-skill-desc { margin: 0; font-size: 11px; line-height: 17px; color: var(--dsw-alias-label-secondary); overflow-wrap: anywhere; }
.ps-skill-meta { font-size: 10px; line-height: 15px; color: var(--dsw-alias-label-tertiary); }
.ps-skill-empty { padding: 10px; }
.ps-subhead { margin: 0; font-size: 12px; font-weight: 600; line-height: 19px; color: var(--dsw-alias-label-secondary); }
.ps-catalog-meta { display: flex; flex-wrap: wrap; gap: 4px 14px; font-size: 11px; line-height: 17px; color: var(--dsw-alias-label-tertiary); }
.ps-catalog-group { display: flex; flex-direction: column; gap: 2px; padding-top: 4px; }
.ps-catalog-group + .ps-catalog-group { margin-top: 4px; border-top: 0.5px solid var(--dsw-alias-border-l2); padding-top: 8px; }
.ps-catalog-group-head { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; padding: 3px 4px 5px; }
.ps-catalog-group-title { font-size: 13px; font-weight: 500; line-height: 20px; color: var(--dsw-alias-label-primary); }
.ps-catalog-group-desc { margin: -2px 4px 4px; }
.ps-catalog-leaf { display: flex; flex-direction: column; }
.ps-catalog-leaf .ps-details { margin-left: 22px; }
.ps-extra-leaves { display: flex; flex-direction: column; gap: 6px; }
.ps-host-section { display: flex; flex-direction: column; gap: 8px; }
.ps-host-list, .ps-host-tools {
  display: flex; flex-direction: column;
  border: 0.5px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-bg-layer-1);
}
.ps-host-row, .ps-host-tool-row { display: flex; align-items: flex-start; gap: 8px; padding: 8px 10px; }
.ps-host-row + .ps-host-row, .ps-host-tool-row + .ps-host-tool-row { border-top: 0.5px solid var(--dsw-alias-border-l2); }
.ps-host-row .ps-checkbox, .ps-host-tool-row .ps-checkbox { margin-top: 3px; flex: 0 0 auto; }
.ps-host-text { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.ps-host-name { font-size: 13px; line-height: 20px; overflow-wrap: anywhere; }
.ps-host-meta {
  font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 10.5px; line-height: 16px; color: var(--dsw-alias-label-tertiary); overflow-wrap: anywhere;
}
.ps-host-desc { font-size: 11px; line-height: 17px; color: var(--dsw-alias-label-secondary); overflow-wrap: anywhere; }
.ps-tool-original { margin-left: 0; }
.ps-tool-original summary { margin-top: 2px; }
.ps-identity {
  display: flex; flex-direction: column; gap: 4px; padding: 10px 12px;
  border: 0.5px solid var(--dsw-alias-border-l3); border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-bg-layer-1);
}
.ps-identity-label { font-size: 11px; line-height: 17px; color: var(--dsw-alias-label-tertiary); }
.ps-identity-text {
  display: block; padding: 7px 9px; border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary);
  font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 11.5px; line-height: 1.55; white-space: pre-wrap; overflow-wrap: anywhere;
}
.ps-host-prompt-details { margin-top: 2px; }
.ps-host-prompt-details summary { cursor: pointer; font-size: 12px; line-height: 19px; color: var(--dsw-alias-label-secondary); }
.ps-host-prompt-list { display: flex; flex-direction: column; gap: 10px; margin-top: 10px; }
.ps-host-prompt-section { display: flex; flex-direction: column; gap: 4px; padding-top: 10px; border-top: 0.5px solid var(--dsw-alias-border-l2); }
.ps-host-prompt-name { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; font-size: 11px; line-height: 17px; color: var(--dsw-alias-label-secondary); }
.ps-host-prompt-name code { font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace); color: var(--dsw-alias-label-tertiary); }
.ps-host-prompt-text {
  margin: 0; padding: 8px 10px; max-height: 180px; overflow: auto;
  border-radius: var(--dsw-radius-sm); background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 11px; line-height: 1.55; white-space: pre-wrap; overflow-wrap: anywhere;
}
.ps-skill-add { display: flex; align-items: center; gap: 6px; }
.ps-skill-add .ps-input { flex: 1; min-width: 120px; }

.ps-json {
  width: 100%; min-height: 380px; box-sizing: border-box; padding: 10px;
  border: 0.5px solid var(--dsw-alias-border-l4); border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary);
  font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 11.5px; line-height: 1.55; resize: vertical; white-space: pre; overflow: auto;
}
.ps-json:focus-visible { outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)); outline-offset: 1px; }
.ps-json-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.ps-loading { padding: 20px 0; color: var(--dsw-alias-label-tertiary); font-size: 12px; }
.ps-divider { height: 0.5px; background: var(--dsw-alias-border-l2); }
.ps-inline { display: inline-flex; align-items: center; gap: 4px; }

.ps-row-actions { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-left: 22px; padding: 2px 0 5px; }
.ps-config-editor {
  display: flex; flex-direction: column; gap: 8px; margin: 2px 0 10px 22px; padding: 10px 12px;
  border: 0.5px solid var(--dsw-alias-border-l3); border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-bg-layer-1);
}
.ps-config-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
.ps-config-title { font-size: 12px; line-height: 19px; font-weight: 500; overflow-wrap: anywhere; }
.ps-config-fields { display: flex; flex-direction: column; gap: 6px; }
.ps-config-field {
  display: grid; grid-template-columns: minmax(170px, 1fr) minmax(180px, 1.2fr); gap: 8px;
  align-items: start; padding: 7px 8px; border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-layer-2);
}
.ps-config-field-label { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.ps-config-field-label code { font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace); font-size: 11px; overflow-wrap: anywhere; }
.ps-config-control { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; min-width: 0; }
.ps-config-control .ps-input, .ps-config-control .ps-select { flex: 1; min-width: 100px; }
.ps-config-input-number { max-width: 180px; }
.ps-config-json-block { display: flex; flex-direction: column; gap: 6px; align-items: flex-start; }
.ps-config-json { min-height: 150px; }
.ps-tool-list {
  display: flex; flex-direction: column; max-height: 460px; overflow: auto;
  border: 0.5px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-bg-layer-1);
}
.ps-tool-row { display: flex; align-items: flex-start; gap: 8px; padding: 8px 10px; }
.ps-tool-row + .ps-tool-row { border-top: 0.5px solid var(--dsw-alias-border-l2); }
.ps-tool-row .ps-checkbox { margin-top: 3px; flex: 0 0 auto; }
.ps-tool-params { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 2px; }
.ps-param-chip {
  display: inline-flex; align-items: center; gap: 2px; padding: 1px 6px; border-radius: 999px;
  background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-secondary);
  font-size: 10.5px; line-height: 16px; overflow-wrap: anywhere;
}
.ps-param-chip code { font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace); }
.ps-tool-schema { margin-left: 0; }
.ps-denied-tools { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.ps-denied-chip {
  display: inline-flex; align-items: center; gap: 4px; padding: 1px 6px; border-radius: 999px;
  border: 0.5px solid var(--dsw-alias-border-l3); background: var(--dsw-alias-bg-layer-2);
  font-size: 11px; line-height: 17px;
}
.ps-denied-chip code { font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace); }
.ps-chip-remove {
  display: inline-flex; align-items: center; justify-content: center; width: 16px; height: 16px;
  padding: 0; border: 0; border-radius: 50%; background: transparent; color: var(--dsw-alias-label-tertiary);
  cursor: pointer; font-size: 13px; line-height: 1;
}
.ps-chip-remove:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.ps-chip-remove:disabled { opacity: .45; cursor: not-allowed; }
`;
/** PTC program transport name that tools.restrict() forbids naming. */
const TOOL_FILTER_RESERVED_TOOL = "run_code";
/** Model tool names owned by the Computer Use provider. */
const CUA_TOOL_NAMES = ["cua", "cua_run_code"];
/** Runtime skill paired with the Computer Use tools. */
const CUA_SKILL_NAME = "computer-use";
/** Known service dependencies among preset rows. A provider row mounts the service its dependents inject. */
const DEPENDENCY_RULES = [
	{
		service: "terminals",
		provider: "pty|@deepseek-ai/dsh-terminal",
		dependents: [
			"terminal-bash|@deepseek-ai/dsh-terminal-bash",
			"terminal-pwsh|@deepseek-ai/dsh-terminal-bash",
			"persistent-bash|@deepseek-ai/dsh-tool-bash-persistent",
			"persistent-pwsh|@deepseek-ai/dsh-tool-pwsh-persistent"
		]
	},
	{
		service: "workflowEngine",
		provider: "workflow-ptc|@deepseek-ai/dsh-workflow-ptc",
		dependents: ["tool-workflow|@deepseek-ai/dsh-tool-workflow"]
	},
	{
		service: "compaction",
		provider: "compaction-basic|@deepseek-ai/dsh-compaction-basic",
		dependents: ["command-compact|@deepseek-ai/dsh-command-compact"]
	}
];
/** Whether a value is a plain object. */
function isRecord(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
/** Whether a row is the generated tool-filter row, not a user catalog entry. */
function isReservedRow(row) {
	return isRecord(row) && (typeof row.id === "string" && row.id === "preset-console-tool-filter" || typeof row.name === "string" && row.name === "dsh-preset-console/tool-filter");
}
/**
* Normalize a preset's per-tool deny list. Empty values mean no filter.
* `run_code` is dropped because DSH rejects it as a restriction target.
* @param {unknown} value Candidate `{ deny: string[] }` value.
* @returns {{deny: string[]}} Normalized, sorted, unique deny list.
*/
function normalizeToolFilter(value) {
	if (value === void 0 || value === null) return { deny: [] };
	if (!isRecord(value)) throw new Error("工具屏蔽配置必须是对象");
	if (value.deny === void 0 || value.deny === null) return { deny: [] };
	if (!Array.isArray(value.deny)) throw new Error("工具屏蔽列表必须是数组");
	const deny = [];
	for (const item of value.deny) {
		if (typeof item !== "string" || item.trim().length === 0) throw new Error("工具屏蔽列表只能包含非空字符串");
		const name = item.trim();
		if (name.length > 256) throw new Error("工具名不能超过 256 个字符");
		if (name === "run_code") continue;
		deny.push(name);
	}
	return { deny: [...new Set(deny)].sort() };
}
/**
* Whether a preset's tool filter disables Computer Use.
* @param {unknown} value Candidate `{ deny: string[] }` value.
* @returns {boolean} True when either CUA model tool is denied.
*/
function isCuaDisabled(value) {
	const { deny } = normalizeToolFilter(value);
	return CUA_TOOL_NAMES.some((name) => deny.includes(name));
}
/** Whether a value is a serialized Loader `!!js` expression. */
function isJsExpr(value) {
	return isRecord(value) && typeof value.__jsExpr === "string";
}
/** Deep-clone JSON-shaped data. */
function cloneValue(value) {
	return structuredClone(value);
}
/**
* Stable identity of one row across presets. The id is compared together with
* the module name so a custom row that reuses an id for another plugin does not
* alias a built-in row.
* @param {Record<string, unknown>} row Plugin row.
* @returns {string} Stable key.
*/
function rowKey(row) {
	const id = typeof row.id === "string" ? row.id.trim() : "";
	const name = typeof row.name === "string" ? row.name : "";
	return id.length > 0 ? `${id}|${name}` : `name:${name}`;
}
/**
* Visit every row, including nested groups, with its index path.
* @param {unknown} rows Candidate rows.
* @param {(row: Record<string, unknown>, path: number[]) => void} visit Callback.
* @param {number[]} path Current path.
*/
function walkRows(rows, visit, path = []) {
	if (!Array.isArray(rows)) return;
	for (const [index, row] of rows.entries()) {
		if (!isRecord(row)) continue;
		const rowPath = [...path, index];
		visit(row, rowPath);
		if (row.group === true) walkRows(row.config, visit, rowPath);
	}
}
/**
* Find a row by key, returning the row, its parent list, its index, and ancestor groups.
* @param {unknown} rows Candidate rows.
* @param {string} key Row key.
* @param {Record<string, unknown>[]} ancestors Ancestor groups from the current walk.
* @returns {{row: Record<string, unknown>, parent: unknown[], index: number, ancestors: Record<string, unknown>[]} | undefined}
*/
function findRowEntry(rows, key, ancestors = []) {
	if (!Array.isArray(rows)) return void 0;
	for (const [index, row] of rows.entries()) {
		if (!isRecord(row)) continue;
		if (rowKey(row) === key) return {
			row,
			parent: rows,
			index,
			ancestors
		};
		if (row.group === true && Array.isArray(row.config)) {
			const found = findRowEntry(row.config, key, [...ancestors, row]);
			if (found !== void 0) return found;
		}
	}
}
/** Collect every non-group row under a list of rows. */
function collectLeafRows(rows, found = []) {
	if (!Array.isArray(rows)) return found;
	for (const row of rows) {
		if (!isRecord(row)) continue;
		if (row.group === true) collectLeafRows(row.config, found);
		else found.push(row);
	}
	return found;
}
/**
* Evaluate the common `disabled` expressions without guessing unknown ones.
* @param {unknown} value Row `disabled` node.
* @param {{platform:string, hasProfileContext:boolean}} env Host facts available outside a preset mount.
* @returns {{known:boolean, disabled?:boolean, condition?:string}}
*/
function evaluateCondition(value, env) {
	if (value === void 0) return {
		known: true,
		disabled: false
	};
	if (typeof value === "boolean") return {
		known: true,
		disabled: value
	};
	if (!isJsExpr(value)) return {
		known: false,
		condition: String(value)
	};
	const text = value.__jsExpr.trim();
	const platformEqual = /^process\.platform\s*===\s*(['"])([^'"]+)\1$/.exec(text);
	if (platformEqual !== null) return {
		known: true,
		disabled: env.platform === platformEqual[2]
	};
	const platformNotEqual = /^process\.platform\s*!==\s*(['"])([^'"]+)\1$/.exec(text);
	if (platformNotEqual !== null) return {
		known: true,
		disabled: env.platform !== platformNotEqual[2]
	};
	if (/^!\s*ctx\.get\(\s*(['"])profileContext\1\s*\)$/.exec(text) !== null) return {
		known: true,
		disabled: !env.hasProfileContext
	};
	if (/^ctx\.get\(\s*(['"])profileContext\1\s*\)$/.exec(text) !== null) return {
		known: true,
		disabled: env.hasProfileContext
	};
	return {
		known: false,
		condition: text
	};
}
/**
* Fold group-level `disabled` state into leaf disabled flags and clear the
* group flag. The panel edits leaf tools; this keeps effective behavior the
* same when a legacy/custom preset disables a whole group.
* @param {unknown} rows Rows to normalize.
* @param {{platform:string, hasProfileContext:boolean}} env Host facts.
* @returns {unknown[]} Normalized clone.
*/
function normalizeGroups(rows, env) {
	const next = cloneValue(rows);
	const visit = (list) => {
		if (!Array.isArray(list)) return;
		for (const row of list) {
			if (!isRecord(row) || row.group !== true) continue;
			const state = evaluateCondition(row.disabled, env);
			if (state.known) {
				if (state.disabled === true) for (const leaf of collectLeafRows(row.config)) leaf.disabled = true;
				delete row.disabled;
			}
			visit(row.config);
		}
	};
	visit(next);
	return next;
}
/**
* Find known dependency conflicts in a preset composition. A conflict means
* a dependent row that needs a service is still enabled while the provider
* row is absent or disabled, and the host does not already provide the
* service. A host-provided service suppresses the rule because the dependent
* can still activate without the preset row.
* @param {unknown} rows Plugin rows to inspect.
* @param {{platform:string, hasProfileContext:boolean, services?:Record<string, boolean>}} env Host facts.
* @returns {{service:string, providerKey:string, dependentKey:string, providerPresent:boolean}[]} Conflicts in rule order.
*/
function findDependencyConflicts(rows, env) {
	const normalized = normalizeGroups(rows, env);
	const leaves = new Map(collectLeafRows(normalized).map((row) => [rowKey(row), row]));
	const conflicts = [];
	for (const rule of DEPENDENCY_RULES) {
		if (env.services?.[rule.service] === true) continue;
		const provider = leaves.get(rule.provider);
		if (provider !== void 0) {
			const providerState = evaluateCondition(provider.disabled, env);
			if (!providerState.known || providerState.disabled !== true) continue;
		}
		for (const dependentKey of rule.dependents) {
			const dependent = leaves.get(dependentKey);
			if (dependent === void 0) continue;
			const dependentState = evaluateCondition(dependent.disabled, env);
			if (!dependentState.known || dependentState.disabled === true) continue;
			conflicts.push({
				service: rule.service,
				providerKey: rule.provider,
				dependentKey,
				providerPresent: provider !== void 0
			});
		}
	}
	return conflicts;
}
/**
* Enable one catalog leaf in a preset. If the leaf is already present
* anywhere, enable it and its ancestor groups. If it is absent, insert it at
* the end of its canonical group path, creating minimal ancestor groups (only
* the selected leaf) when needed. A row whose `disabled` is a JS environment
* condition is left untouched: the visual editor must not clear that condition.
* @param {unknown} rows Current plugin rows.
* @param {Record<string, unknown>} leafRow Canonical leaf row.
* @param {Record<string, unknown>[]} ancestorGroups Group rows from root to parent.
* @returns {unknown[]} Updated clone.
*/
function enableLeaf(rows, leafRow, ancestorGroups = []) {
	const next = cloneValue(rows);
	const found = findRowEntry(next, rowKey(leafRow));
	if (found !== void 0) {
		if (isJsExpr(found.row.disabled)) return next;
		delete found.row.disabled;
		for (const group of found.ancestors) {
			if (isJsExpr(group.disabled)) continue;
			delete group.disabled;
		}
		return next;
	}
	let container = next;
	for (const group of ancestorGroups) {
		const groupKey = rowKey(group);
		let target = container.find((row) => isRecord(row) && row.group === true && rowKey(row) === groupKey);
		if (target === void 0) {
			target = cloneValue(group);
			if (!isJsExpr(target.disabled)) delete target.disabled;
			target.config = [];
			container.push(target);
		} else {
			if (!isJsExpr(target.disabled)) delete target.disabled;
			if (!Array.isArray(target.config)) target.config = [];
		}
		container = target.config;
	}
	const inserted = cloneValue(leafRow);
	if (!isJsExpr(inserted.disabled)) delete inserted.disabled;
	container.push(inserted);
	return next;
}
/**
* Reconstruct a one-level/deep catalog node as a full plugin row with its
* children, preserving canonical disabled conditions on leaves.
* @param {{group?: boolean, row: Record<string, unknown>, children?: unknown[]}} node Catalog node.
* @returns {Record<string, unknown>} Row including group config when applicable.
*/
function fullRowFromCatalog(node) {
	const row = cloneValue(node.row);
	if (node.group === true) row.config = (node.children ?? []).map((child) => fullRowFromCatalog(child));
	return row;
}
/**
* Enable a catalog leaf. If an ancestor group is absent, add that whole group
* (with its canonical children) so service rows inside the group are present.
* A leaf that is already present is enabled in place.
* @param {unknown} rows Current plugin rows.
* @param {{key:string,row:Record<string,unknown>,children?:unknown[]}} leafNode Catalog leaf node.
* @param {{key:string,row:Record<string,unknown>,children?:unknown[]}[]} ancestorGroups Catalog ancestors.
* @returns {unknown[]} Updated clone.
*/
function enableCatalogLeaf(rows, leafNode, ancestorGroups = []) {
	if (findRowEntry(rows, leafNode.key) !== void 0) return enableLeaf(rows, leafNode.row, []);
	if (ancestorGroups.length === 0) return enableLeaf(rows, leafNode.row, []);
	const top = ancestorGroups[0];
	if (findRowEntry(rows, top.key) === void 0) {
		const expanded = cloneValue(rows);
		expanded.push(fullRowFromCatalog(top));
		return enableLeaf(expanded, leafNode.row, []);
	}
	return enableLeaf(rows, leafNode.row, ancestorGroups.map((node) => node.row));
}
/**
* Disable one leaf when it exists. A missing leaf stays missing.
* @param {unknown} rows Current plugin rows.
* @param {string} key Leaf key.
* @returns {unknown[]} Updated clone.
*/
function disableLeaf(rows, key) {
	const next = cloneValue(rows);
	const found = findRowEntry(next, key);
	if (found !== void 0) found.row.disabled = true;
	return next;
}
//#endregion
//#region src/descriptions.js
/**
* Chinese explanations for preset rows and model-visible tools.
*
* 中文：为「工具与插件（全量目录）」中的每个插件行/分组，以及「逐个工具」
* 列表中的模型工具，提供可直接阅读的中文说明。文案只描述当前 DSH 0.3.0
* 的宿主表现；未收录的插件或 MCP 工具会回退到原始英文说明。
*/
const ROW_ENTRIES = {
	persona: ["@deepseek-ai/dsh-persona", "每个请求的系统提示词前言。可写身份、语气、团队角色和长期规则；支持 {{model}} 占位符。"],
	"agent-instructions": ["@deepseek-ai/dsh-agent-instructions", "读取项目或用户的 AGENTS.md 等指令文件并加入系统提示，用于长期协作约定。没有对应文件时通常不产生内容。"],
	"time-context": ["@deepseek-ai/dsh-time-context", "不注册工具。在合适的步骤注入当前时间、浏览器时区和距上一条消息的耗时，帮助模型理解“今天/昨天/过了多久”；默认至少间隔 10 分钟注入一次。"],
	"tool-bash": ["@deepseek-ai/dsh-tool-bash", "注册 Bash 命令工具，用于运行命令、构建、测试和后台作业；Windows 上默认停用并由 PowerShell 替代。"],
	"tool-pwsh": ["@deepseek-ai/dsh-tool-pwsh", "注册 PowerShell 命令工具，在 Windows 上执行命令、构建、测试和后台作业。"],
	"tool-fs": ["@deepseek-ai/dsh-tool-fs", "注册文件工具：读取文本、读取图片、写入/覆盖文件、按精确文本编辑；不负责按文件名批量搜索。"],
	"tool-fs-search": ["@deepseek-ai/dsh-tool-fs-search", "注册 glob 和 grep：按通配符路径查找文件，以及用正则表达式搜索文件内容。"],
	"tool-jobs": ["@deepseek-ai/dsh-tool-jobs", "注册后台作业工具 job_list、job_output、job_kill，用于查看、等待和终止长时间运行的命令；allowWait 控制 job_output 是否带等待/超时参数。"],
	"tool-schedule": ["@deepseek-ai/dsh-tool-schedule", "注册定时任务工具 schedule_create/list/view/edit，用于创建、查看和修改未来触发的提示任务。"],
	"skill-filesystem": ["@deepseek-ai/dsh-skill-filesystem", "从项目、用户和自定义目录发现技能，并向模型提供技能目录；本身不注册模型工具。"],
	"tool-skill": ["@deepseek-ai/dsh-tool-skill", "注册 skill 工具，让模型按名称加载一个技能的完整说明（SKILL.md）后再执行。"],
	"command-goal": ["@deepseek-ai/dsh-command-goal", "注册 /goal 命令，供用户手动设置或查看目标；不是模型工具。"],
	"tool-goal": ["@deepseek-ai/dsh-tool-goal", "注册目标工具 get_goal、create_goal、update_goal，让模型在多轮任务中创建和维护持久目标。"],
	planning: ["cordis:group", "计划模式分组，包含 plan-mode：模型在计划模式下只用只读方式勘察并提交计划，等待用户批准后再实施。"],
	"plan-mode": ["@deepseek-ai/dsh-plan-mode", "计划模式实现：注入计划模式规则并提供 exit_plan_mode 工具；会话是否处于计划模式由界面切换。"],
	compaction: ["cordis:group", "官方自动压缩分组，包含自动压缩、/compact 和长工具结果裁剪。与 dsh-context-forgetting 同时启用会形成两套自动压缩。"],
	"compaction-basic": ["@deepseek-ai/dsh-compaction-basic", "官方自动压缩：历史达到阈值时调用模型生成摘要并替换旧消息；启用上下文遗忘插件时通常应关闭它，避免重复压缩。"],
	"command-compact": ["@deepseek-ai/dsh-command-compact", "注册 /compact 手动压缩命令，用官方摘要器压缩当前会话；可手动触发，不等同于 forget 工具。"],
	"tool-result-pruner": ["@deepseek-ai/dsh-compaction-tool-result-pruner", "裁剪过长的工具结果（保留头尾），减少上下文占用；不是模型工具。"],
	delegation: ["cordis:group", "子代理与工作流分组，包含子代理派生/消息/状态工具、workflow 引擎和 workflow 工具。"],
	"tool-subagent-control": ["@deepseek-ai/dsh-tool-subagent-control", "注册 send_message、list_agents、wait_agent（以及可配置的 interrupt_agent），用于给子代理发消息、查看/等待/中断它们。"],
	"tool-subagent": ["@deepseek-ai/dsh-tool-subagent", "注册 subagent（spawn）和 list_subagent_models：派生独立子代理执行任务，可选模型；不继承当前会话历史。"],
	"tool-subagent-fork": ["@deepseek-ai/dsh-tool-subagent", "注册 subagent_fork：派生一个继承当前会话上下文的子代理，适合分支探索。"],
	"workflow-ptc": ["@deepseek-ai/dsh-workflow-ptc", "工作流引擎：让模型用 JavaScript 编排多个子代理并收集结果；本身不直接暴露模型工具。"],
	"tool-workflow": ["@deepseek-ai/dsh-tool-workflow", "注册 workflow 工具，用于运行可编排子代理的 JavaScript 工作流脚本。"],
	"tool-ask-user": ["@deepseek-ai/dsh-tool-ask-user", "注册 ask_user_question：模型遇到必须由用户决定的选项或缺少的信息时向你提问。"],
	"tool-todo": ["@deepseek-ai/dsh-tool-todo", "注册 todo_write，让模型维护本次任务的待办清单并显示进度；不修改文件。"],
	"tool-web": ["@deepseek-ai/dsh-tool-web", "注册 web_search 和 web_fetch，让模型搜索网页并抓取链接内容。"],
	"tool-cordis": ["@deepseek-ai/dsh-tool-cordis", "注册 cordis_inspect，读取 DSH 运行时 API 与配置信息，辅助开发插件；普通任务通常用不到。"],
	present: ["@deepseek-ai/dsh-tool-present", "注册 present，把已有文件作为最终交付物以卡片展示给用户；不复制或改写文件内容。"],
	"tool-document": ["@deepseek-ai/dsh-tool-document", "注册 Office 文档工具 document_render/convert/recalculate，用于生成、转换、重算 Word/Excel/PDF 等文档；加载 office 技能后出现。"],
	"tool-plugin-manager": ["@deepseek-ai/dsh-plugin-manager/tools", "注册 plugin_manager，让模型列出、启用或禁用 profile 插件；需要 profileContext，Web 下默认可能禁用。"],
	"tool-plugin-market": ["@deepseek-ai/dsh-plugin-market/tools", "注册 plugin_market，让模型查询或安装插件市场里的插件；标准预设默认关闭。"],
	"tool-registry-native": ["@deepseek-ai/dsh-tool-registry-native", "工具根实现（与 PTC 互斥）：模型直接逐个调用可见工具；可配置 allow 白名单限制可调用工具名。基础层通常已经提供。"],
	"tool-registry-ptc": ["@deepseek-ai/dsh-tool-registry-ptc", "工具根实现（与原生互斥）：只向模型暴露 run_code，其他工具变成 run_code 内的 SDK；基础层通常已提供原生根。"],
	"latest-reminder": ["@deepseek-ai/dsh-latest-reminder", "不注册工具。每条新的用户消息后注入一行“日期,星期,,Web,语言”（如 2026-12-25,星期五,,Web,中文），让模型知道当天日期；不含时刻和时区，与“当前时间上下文”有功能重叠。"],
	"optional-working-directory-context": ["@deepseek-ai/dsh-working-directory-context", "不注册工具。在请求中注入当前工作目录路径（Current working directory: ...）；“可选”表示它属于可选上下文，基础层通常另有必需的同名上下文。"],
	"persistent-shell": ["cordis:group", "持久终端分组：PTY 终端后端加持久 bash/pwsh 工具，命令之间的当前目录、环境变量和后台作业会保留。"],
	pty: ["@deepseek-ai/dsh-terminal", "PTY 终端服务/后端，供持久终端和交互式终端会话使用；本身不直接注册模型工具。"],
	"terminal-bash": ["@deepseek-ai/dsh-terminal-bash", "在 PTY 中提供交互式 Bash 终端会话（后端/终端视图），不是模型工具。"],
	"terminal-pwsh": ["@deepseek-ai/dsh-terminal-bash", "在 Windows 上提供交互式 PowerShell 终端会话（后端/终端视图），不是模型工具。"],
	"persistent-bash": ["@deepseek-ai/dsh-tool-bash-persistent", "注册持久 bash 工具：跨调用保留当前目录、环境变量和 shell 状态；Windows 默认停用。"],
	"persistent-pwsh": ["@deepseek-ai/dsh-tool-pwsh-persistent", "注册持久 pwsh 工具：跨调用保留当前目录、环境变量和 shell 状态；Windows 默认启用。"]
};
/** Row id → concise Chinese explanation. */
const ROW_DESCRIPTIONS = Object.fromEntries(Object.entries(ROW_ENTRIES).map(([id, [, text]]) => [id, text]));
const MODULE_TO_ROW = Object.fromEntries(Object.entries(ROW_ENTRIES).map(([id, [name]]) => [name, id]));
/** Module specifier → fallback Chinese explanation for rows with no known id. */
const MODULE_DESCRIPTIONS = Object.fromEntries(Object.entries(MODULE_TO_ROW).map(([name, id]) => [name, ROW_DESCRIPTIONS[id]]));
/** Explain one preset row by id first, then by plugin module name. */
function rowDescription(row) {
	if (row === null || row === void 0 || typeof row !== "object") return "";
	if (typeof row.id === "string" && ROW_DESCRIPTIONS[row.id] !== void 0) return ROW_DESCRIPTIONS[row.id];
	if (typeof row.name === "string" && MODULE_DESCRIPTIONS[row.name] !== void 0) return MODULE_DESCRIPTIONS[row.name];
	return "";
}
const TOOL_ENTRIES = {
	apply_patch: ["补丁式文件修改", "用一个补丁批量创建、修改、删除或移动文本文件；适合多处编辑。"],
	ask_user_question: ["向用户提问", "在必须由用户决定或信息不足时向用户提问，并等待回答。"],
	bash: ["Bash 终端", "执行 shell 命令；是每次从干净环境开始，还是保留跨调用状态，取决于预设加载的单次或持久 bash 实现。"],
	pwsh: ["PowerShell 终端", "执行 PowerShell 命令；单次或持久实现以预设加载的版本为准。"],
	read: ["读取文本文件", "读取文本文件内容，按行返回，可指定行范围。"],
	read_image: ["读取图片", "读取 PNG/JPEG/WebP/GIF 图片并提供给模型查看。"],
	write: ["写入文件", "新建或整体覆盖一个 UTF-8 文本文件。"],
	edit: ["编辑文本文件", "在已有文本文件中按精确字符串替换内容。"],
	glob: ["按路径查找文件", "按通配符路径模式查找文件，不搜索文件内容。"],
	grep: ["搜索文件内容", "用正则表达式搜索文件内容，返回匹配行和位置。"],
	job_list: ["列出后台作业", "列出当前会话的后台作业及其状态。"],
	job_output: ["查看作业输出", "读取后台作业新增的输出；插件启用 allowWait 时还可等待作业完成。"],
	job_kill: ["终止后台作业", "请求终止一个正在运行的后台作业。"],
	schedule_create: ["创建定时任务", "按重复规则创建定时任务，到点向当前会话发送提示。"],
	schedule_list: ["列出定时任务", "列出已创建的定时任务。"],
	schedule_view: ["查看定时任务", "查看一个定时任务的完整配置与状态。"],
	schedule_edit: ["编辑定时任务", "修改、暂停、恢复或删除一个定时任务。"],
	skill: ["加载技能", "按名称加载一个技能的完整说明（SKILL.md），再按指导执行。"],
	get_goal: ["读取目标", "读取当前会话的持久目标与版本。"],
	create_goal: ["创建目标", "创建一个跨多轮保持的目标。"],
	update_goal: ["更新目标", "更新目标内容或完成状态。"],
	exit_plan_mode: ["提交计划", "把完整实施计划提交给你审批；计划模式下模型只做只读勘察。"],
	send_message: ["给子代理发消息", "向指定的子代理发送消息。"],
	list_agents: ["列出子代理", "列出当前会话的整个子代理树及状态。"],
	wait_agent: ["等待子代理", "等待子代理、会话消息或其他输入后再继续下一步。"],
	interrupt_agent: ["中断子代理", "中断指定子代理的执行（预设配置开启时可用）。"],
	list_subagent_models: ["列出子代理模型", "查看可为子代理显式选择的模型或路由。"],
	subagent: ["派生子代理", "派生一个独立子代理执行自包含任务，不继承当前对话历史。"],
	subagent_fork: ["派生子代理（继承上下文）", "派生一个继承当前对话上下文的子代理，适合分支探索。"],
	workflow: ["运行工作流", "运行一段 JavaScript 工作流脚本，批量编排子代理并收集结果。"],
	todo_write: ["更新待办", "创建或更新任务待办清单，向你显示执行进度。"],
	web_search: ["网页搜索", "搜索网页并返回结果摘要与链接。"],
	web_fetch: ["抓取网页", "抓取指定 URL 的网页内容并转换为文本。"],
	cordis_inspect: ["Cordis 自省", "查询 DSH 运行时 API，供编写插件或配置时参考。"],
	present: ["展示文件", "把已有文件作为最终交付物展示给用户（卡片/打开入口），不改写文件。"],
	document_render: ["渲染文档", "把文档内容渲染为 Word、Excel、PDF 等文件。"],
	document_convert: ["转换文档", "在支持的文档格式之间转换。"],
	document_recalculate: ["重算文档", "重新计算 Excel 等文档中的公式或缓存值。"],
	plugin_manager: ["管理插件", "列出、启用或禁用当前 profile 的插件；需要 profileContext。"],
	plugin_market: ["插件市场", "查询或安装插件市场里的插件。"],
	run_code: ["运行代码", "运行 TypeScript 程序；在 PTC 工具根下，其他工具以 SDK 形式在程序内调用。"],
	list_mcp_resources: ["列出 MCP 资源", "列出 MCP 服务器提供的资源 URI。"],
	list_mcp_resource_templates: ["列出 MCP 资源模板", "列出 MCP 服务器提供的参数化资源模板。"],
	read_mcp_resource: ["读取 MCP 资源", "按 URI 读取一个 MCP 资源。"],
	compress: ["上下文压缩（旧版工具）", "旧版 compress 工具：把指定历史压缩成一份可接手的摘要；新插件通常已改为 forget 工具。"],
	forget: ["上下文遗忘", "遗忘从 from 锚点到另一个锚点的历史，并留下精炼记忆；用于主动管理上下文窗口。"],
	claim_files: ["认领文件", "编辑前认领工作区路径，获得独占修改权。"],
	claim_status: ["查看认领状态", "查看当前工作区的会话登记、文件认领与待合并区总览。"],
	release_files: ["释放文件认领", "释放本会话已认领的路径。"],
	who_claims: ["查询路径认领", "查询指定路径当前被哪些会话认领。"],
	pending_write: ["写入待合并修改", "目标文件被其他会话认领时，先把改好的内容写入待合并区。"],
	pending_show: ["查看待合并修改", "查看待合并区条目的元信息与内容。"],
	pending_apply: ["应用待合并修改", "对待合并区做三路合并并落盘；无冲突自动清除条目。"],
	pending_drop: ["丢弃待合并修改", "丢弃待合并区条目，不写入文件。"],
	board_list: ["读取公共黑板", "查询公共黑板上的有效公告与共享状态。"],
	board_post: ["发布公共黑板", "向公共黑板发布共享事实、状态或公告。"],
	board_clear: ["清理公共黑板", "清理或归档黑板上的指定条目或主题。"],
	session_call: ["调用其他会话", "向指定活跃会话发送任务、汇报或通知。"],
	session_query: ["查询活跃会话", "按关键词查询当前或跨工作区的活跃会话。"],
	team_task_create: ["创建团队任务", "创建一个 agent-team 团队任务。"],
	team_task_get: ["读取团队任务", "读取一个团队任务的详情。"],
	team_task_list: ["列出团队任务", "列出当前团队的团队任务。"],
	team_task_update: ["更新团队任务", "更新团队任务的状态、负责人或内容。"],
	cua_run_code: ["电脑操作（CUA）", "在 Agent 创建时注册的桌面操作工具，用于观察和操作本机应用；屏蔽时同时隐藏 computer-use 技能。"]
};
/** Tool name → Chinese label and explanation. */
const TOOL_LABELS = {};
const TOOL_DESCRIPTIONS = {};
for (const [name, [label, description]] of Object.entries(TOOL_ENTRIES)) {
	TOOL_LABELS[name] = label;
	TOOL_DESCRIPTIONS[name] = description;
}
/** Human-readable Chinese label for a model or host tool, with a raw-name fallback. */
function toolLabel(name) {
	if (typeof name !== "string") return "";
	if (TOOL_LABELS[name] !== void 0) return TOOL_LABELS[name];
	if (name.startsWith("mcp__")) return `MCP 工具（${name}）`;
	return name;
}
/** Chinese explanation for a tool; unknown tools return an empty string. */
function toolDescription(name) {
	if (typeof name !== "string") return "";
	if (TOOL_DESCRIPTIONS[name] !== void 0) return TOOL_DESCRIPTIONS[name];
	if (name.startsWith("mcp__")) return "由外部 MCP 服务器注册的工具；具体用途见工具原始说明。";
	return "";
}
//#endregion
//#region src/client.jsx
/**
* Browser half of dsh-preset-console: the 「手动创建预设」 settings section.
*
* 中文：dsh-preset-console 的浏览器端：「手动创建预设」设置页。页面只负责编辑与
* 调用宿主 API；真正的保存、注册与权限由宿主侧负责。
*/
const API_ROOT = "api/preset-console";
const FULL_TEMPLATE_ID = "__full__";
const FULL_TEMPLATE_OPTION = {
	id: FULL_TEMPLATE_ID,
	name: "全量基础",
	description: "合并当前所有预设的兼容工具与插件（标准工具、子代理/工作流、目标、文档、Cordis 自省、最新消息提醒等）；不包含互斥的原生/PTC 工具根和持久终端变体。若检测到 dsh-context-forgetting（或提供同一 modelMessageDecoration 接缝的插件），官方自动压缩组不加入。宿主 link 插件与 forget 等始终生效。"
};
const ID_PATTERN = /^[a-z0-9][a-z0-9._-]{0,63}$/;
const SKILL_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const BUILT_IN_NAMES = {
	standard: "标准模式",
	chat: "对话模式",
	ptc: "PTC 模式",
	minimal: "最小模式",
	cordis: "创造模式"
};
const BUILT_IN_DESCRIPTIONS = {
	standard: "适合大多数任务：可以读写文件、运行终端命令、搜索信息。",
	chat: "接近 DeepSeek 网页版对话：按需搜索网页、读取链接，不读写文件、不运行命令。",
	ptc: "包含标准模式的全部能力；适合成批调用工具后再筛选、整理、去重、计数或总结。",
	minimal: "只使用终端和图片读取，并启用上下文压缩；适合测试和比较基础能力。",
	cordis: "通过对话定制 DSH：让 Agent 写插件添加功能或界面，或组合工具与提示词创造自己的模式。"
};
const ROW_LABELS = {
	persona: "系统提示词（persona 前缀）",
	"agent-instructions": "项目指令文件（AGENTS.md 等）",
	"time-context": "当前时间上下文",
	"tool-bash": "终端 · Bash",
	"tool-pwsh": "终端 · PowerShell",
	"tool-fs": "文件读写与编辑",
	"tool-fs-search": "文件搜索（glob / grep）",
	"tool-jobs": "后台作业管理",
	"tool-schedule": "定时任务",
	"skill-filesystem": "技能目录加载",
	"tool-skill": "技能调用",
	"command-goal": "目标命令（/goal）",
	"tool-goal": "目标工具",
	planning: "计划模式",
	"plan-mode": "计划模式实现",
	compaction: "自动压缩与结果裁剪",
	"compaction-basic": "官方自动压缩",
	"command-compact": "/compact 手动压缩命令",
	"tool-result-pruner": "工具结果裁剪",
	delegation: "子代理与工作流",
	"tool-subagent-control": "子代理消息与状态",
	"tool-subagent": "子代理（spawn）",
	"tool-subagent-fork": "子代理（fork）",
	"workflow-ptc": "工作流引擎",
	"tool-workflow": "工作流工具",
	"tool-ask-user": "向用户提问",
	"tool-todo": "待办清单",
	"tool-web": "网页搜索与抓取",
	"tool-cordis": "Cordis 自省（cordis_inspect）",
	present: "展示文件",
	"tool-document": "文档工具（Office）",
	"tool-plugin-manager": "插件管理工具",
	"tool-plugin-market": "插件市场工具",
	"tool-registry-native": "工具根 · 原生（allow 白名单）",
	"tool-registry-ptc": "工具根 · PTC 程序模式（run_code）",
	"latest-reminder": "最新消息时间提醒",
	"optional-working-directory-context": "工作目录上下文（可选）",
	"persistent-shell": "持久终端（替代实现）",
	pty: "PTY 终端会话",
	"terminal-bash": "终端会话 · Bash",
	"terminal-pwsh": "终端会话 · PowerShell",
	"persistent-bash": "持久终端工具 · Bash",
	"persistent-pwsh": "持久终端工具 · PowerShell"
};
const MODULE_LABELS = {
	"@deepseek-ai/dsh-persona": "系统提示词（persona 前缀）",
	"@deepseek-ai/dsh-agent-instructions": "项目指令文件（AGENTS.md 等）",
	"@deepseek-ai/dsh-time-context": "当前时间上下文",
	"@deepseek-ai/dsh-tool-bash": "终端 · Bash",
	"@deepseek-ai/dsh-tool-pwsh": "终端 · PowerShell",
	"@deepseek-ai/dsh-tool-fs": "文件读写与编辑",
	"@deepseek-ai/dsh-tool-fs-search": "文件搜索（glob / grep）",
	"@deepseek-ai/dsh-tool-jobs": "后台作业管理",
	"@deepseek-ai/dsh-tool-schedule": "定时任务",
	"@deepseek-ai/dsh-skill-filesystem": "技能目录加载",
	"@deepseek-ai/dsh-tool-skill": "技能调用",
	"@deepseek-ai/dsh-command-goal": "目标命令（/goal）",
	"@deepseek-ai/dsh-tool-goal": "目标工具",
	"@deepseek-ai/dsh-plan-mode": "计划模式实现",
	"@deepseek-ai/dsh-compaction-basic": "官方自动压缩",
	"@deepseek-ai/dsh-command-compact": "/compact 手动压缩命令",
	"@deepseek-ai/dsh-compaction-tool-result-pruner": "工具结果裁剪",
	"@deepseek-ai/dsh-tool-subagent-control": "子代理消息与状态",
	"@deepseek-ai/dsh-tool-subagent": "子代理",
	"@deepseek-ai/dsh-workflow-ptc": "工作流引擎",
	"@deepseek-ai/dsh-tool-workflow": "工作流工具",
	"@deepseek-ai/dsh-tool-ask-user": "向用户提问",
	"@deepseek-ai/dsh-tool-todo": "待办清单",
	"@deepseek-ai/dsh-tool-web": "网页搜索与抓取",
	"@deepseek-ai/dsh-tool-cordis": "Cordis 自省（cordis_inspect）",
	"@deepseek-ai/dsh-tool-present": "展示文件",
	"@deepseek-ai/dsh-tool-document": "文档工具（Office）",
	"@deepseek-ai/dsh-plugin-manager/tools": "插件管理工具",
	"@deepseek-ai/dsh-plugin-market/tools": "插件市场工具",
	"@deepseek-ai/dsh-tool-registry-native": "工具根 · 原生（allow 白名单）",
	"@deepseek-ai/dsh-tool-registry-ptc": "工具根 · PTC 程序模式（run_code）",
	"@deepseek-ai/dsh-latest-reminder": "最新消息时间提醒",
	"@deepseek-ai/dsh-working-directory-context": "工作目录上下文（可选）",
	"@deepseek-ai/dsh-terminal": "PTY 终端会话",
	"@deepseek-ai/dsh-terminal-bash": "终端会话",
	"@deepseek-ai/dsh-tool-bash-persistent": "持久终端工具 · Bash",
	"@deepseek-ai/dsh-tool-pwsh-persistent": "持久终端工具 · PowerShell"
};
const SKILL_SOURCE_LABELS = {
	"project-dsh": "项目 .dsh",
	"project-agents": "项目 .agents",
	"user-dsh": "用户 .dsh",
	"user-agents": "用户 .agents",
	custom: "自定义",
	bundled: "内置",
	runtime: "运行时",
	manual: "手动"
};
const PRESET_SOURCE_LABELS = {
	standard: "标准",
	ptc: "PTC",
	cordis: "创造",
	chat: "对话",
	minimal: "最小"
};
const HOST_TOOL_SOURCES = {
	compress: "dsh-context-decay（旧名）",
	forget: "dsh-context-forgetting",
	claim_files: "dsh-file-claim",
	claim_status: "dsh-file-claim",
	pending_apply: "dsh-file-claim",
	pending_drop: "dsh-file-claim",
	pending_show: "dsh-file-claim",
	pending_write: "dsh-file-claim",
	release_files: "dsh-file-claim",
	who_claims: "dsh-file-claim",
	board_clear: "dsh-call-session",
	board_list: "dsh-call-session",
	board_post: "dsh-call-session",
	session_call: "dsh-call-session",
	session_query: "dsh-call-session",
	team_task_create: "内置 · agent-team",
	team_task_get: "内置 · agent-team",
	team_task_list: "内置 · agent-team",
	team_task_update: "内置 · agent-team",
	cua_run_code: "宿主 · computer-use"
};
const PROFILE_PLUGIN_LABELS = {
	"dsh-call-session": "会话调用与公共黑板",
	"dsh-context": "历史上下文面板",
	"dsh-context-decay": "上下文压缩（旧名）",
	"dsh-context-forgetting": "上下文遗忘压缩",
	"dsh-file-claim": "文件认领",
	"dsh-persona-switcher": "人设切换",
	"dsh-preset-console": "手动预设控制台",
	"dsh-save-money": "省钱插件"
};
const PROMPT_SOURCE_LABELS = {
	"harness:identity": "固定身份句 · DSH 核心 system-prompt",
	"deployment:persona-prefix": "宿主默认 persona 前缀",
	"dsh-file-claim-protocol": "dsh-file-claim",
	"context-decay:guidance": "dsh-context-decay（旧名）",
	"context-forgetting:guidance": "dsh-context-forgetting",
	"persona-switcher:catalogue": "dsh-persona-switcher",
	"ui:deliverable-file-references": "Web UI · 交付文件引用",
	"harness:source": "DSH 源码位置",
	"app:web-surface": "Web UI 说明"
};
const STANDARD_SHELL_KEYS = ["tool-bash|@deepseek-ai/dsh-tool-bash", "tool-pwsh|@deepseek-ai/dsh-tool-pwsh"];
const PERSISTENT_SHELL_KEYS = ["persistent-bash|@deepseek-ai/dsh-tool-bash-persistent", "persistent-pwsh|@deepseek-ai/dsh-tool-pwsh-persistent"];
const TOOL_ROOT_KEYS = ["tool-registry-native|@deepseek-ai/dsh-tool-registry-native", "tool-registry-ptc|@deepseek-ai/dsh-tool-registry-ptc"];
const messageOf = (error) => error instanceof Error ? error.message : String(error);
async function api(path, options = {}) {
	const init = {
		method: options.method ?? "GET",
		headers: {}
	};
	if (options.body !== void 0) {
		init.headers["content-type"] = "application/json";
		init.body = JSON.stringify(options.body);
	}
	const response = await fetch(`${API_ROOT}/${path}`, init);
	let payload = null;
	try {
		payload = await response.json();
	} catch {
		payload = null;
	}
	if (!response.ok || payload?.ok === false) throw new Error(payload?.error || `请求失败（HTTP ${response.status}）`);
	return payload;
}
function presetName(row) {
	if (row === void 0) return "";
	return row.name || BUILT_IN_NAMES[row.id] || row.id;
}
function templateBaseLabel(base) {
	return base === FULL_TEMPLATE_ID ? "全量基础" : base;
}
function rowLabel(row) {
	if (typeof row.id === "string" && ROW_LABELS[row.id] !== void 0) return ROW_LABELS[row.id];
	if (MODULE_LABELS[row.name] !== void 0) return MODULE_LABELS[row.name];
	if (typeof row.id === "string" && row.id.length > 0) return row.id;
	return row.name;
}
function formatDependencyConflicts(conflicts, rows) {
	const labelFor = (key) => {
		const found = findRowEntry(rows, key);
		return found === void 0 ? key.split("|")[0] : rowLabel(found.row);
	};
	return conflicts.map((conflict) => {
		const dependent = labelFor(conflict.dependentKey);
		const provider = labelFor(conflict.providerKey);
		return conflict.providerPresent ? `「${dependent}」仍启用，但它需要的「${provider}」已停用` : `「${dependent}」仍启用，但预设中缺少它需要的「${provider}」`;
	}).join("；");
}
function findRows(rows, predicate) {
	const found = [];
	walkRows(rows, (row, path) => {
		if (predicate(row)) found.push({
			row,
			path
		});
	});
	return found;
}
function findPersonaRow(rows) {
	return findRows(rows, (row) => row.name === "@deepseek-ai/dsh-persona")[0];
}
function getPersonaPrefix(rows) {
	const found = findPersonaRow(rows);
	if (found === void 0) return "";
	return isRecord(found.row.config) && typeof found.row.config.prefix === "string" ? found.row.config.prefix : "";
}
function setPersonaPrefix(rows, prefix) {
	const found = findPersonaRow(rows);
	if (found === void 0) {
		if (prefix.length > 0) rows.unshift({
			id: "persona",
			name: "@deepseek-ai/dsh-persona",
			config: { prefix }
		});
		return;
	}
	const config = isRecord(found.row.config) ? found.row.config : {};
	found.row.config = {
		...config,
		prefix
	};
}
function findSkillRows(rows) {
	return findRows(rows, (row) => row.name === "@deepseek-ai/dsh-tool-skill");
}
function getExcludedSkills(rows) {
	const excluded = /* @__PURE__ */ new Set();
	for (const { row } of findSkillRows(rows)) {
		if (!isRecord(row.config) || !Array.isArray(row.config.excludedSkills)) continue;
		for (const name of row.config.excludedSkills) if (typeof name === "string" && name.length > 0) excluded.add(name);
	}
	return excluded;
}
function setExcludedSkills(rows, names) {
	const sorted = [...new Set(names)].filter((name) => typeof name === "string" && name.length > 0).sort();
	for (const { row } of findSkillRows(rows)) row.config = {
		...isRecord(row.config) ? row.config : {},
		excludedSkills: sorted
	};
}
function validatePlugins(rows) {
	if (!Array.isArray(rows)) throw new Error("预设组合必须是数组");
	for (const [index, row] of rows.entries()) {
		if (!isRecord(row)) throw new Error(`第 ${index + 1} 行不是插件对象`);
		if (typeof row.name !== "string" || row.name.trim().length === 0) throw new Error(`第 ${index + 1} 行缺少 name`);
		if (row.disabled !== void 0 && typeof row.disabled !== "boolean" && !isJsExpr(row.disabled)) throw new Error(`第 ${index + 1} 行的 disabled 必须是布尔值或 !!js 对象`);
		if (row.group === true) validatePlugins(row.config);
	}
}
function safeToolFilter(value) {
	try {
		return normalizeToolFilter(value);
	} catch {
		return { deny: [] };
	}
}
function toDraft(spec) {
	return {
		id: spec.id,
		name: spec.name ?? "",
		description: spec.description ?? "",
		order: String(spec.order ?? 100),
		base: spec.base ?? "",
		toolFilter: safeToolFilter(spec.toolFilter),
		plugins: cloneValue(spec.plugins ?? [])
	};
}
function draftKey(draft) {
	return JSON.stringify({
		id: draft.id.trim(),
		name: draft.name.trim(),
		description: draft.description.trim(),
		order: Number(draft.order === "" ? 100 : draft.order),
		base: (draft.base ?? "").trim(),
		toolFilter: safeToolFilter(draft.toolFilter),
		plugins: draft.plugins
	});
}
function uniquePresetId(state) {
	const used = /* @__PURE__ */ new Set();
	for (const row of state?.roster ?? []) used.add(row.id);
	for (const spec of state?.presets ?? []) used.add(spec.id);
	for (let index = 1; index < 1e3; index += 1) {
		const id = `my-preset-${index}`;
		if (!used.has(id)) return id;
	}
	return `my-preset-${Date.now()}`;
}
function Banner({ tone, children }) {
	return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
		className: `ps-banner ps-banner-${tone}`,
		role: tone === "error" ? "alert" : void 0,
		children
	});
}
function ToolCopy({ name, description }) {
	const zh = toolDescription(name);
	if (zh.length === 0) return description ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
		className: "ps-host-desc",
		children: description
	}) : null;
	return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
		className: "ps-host-desc",
		children: zh
	}), description && description !== zh ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("details", {
		className: "ps-details ps-tool-original",
		children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("summary", { children: "原始工具说明" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
			className: "ps-host-desc",
			children: description
		})]
	}) : null] });
}
function catalogLeafIndex(tree) {
	const index = /* @__PURE__ */ new Map();
	const visit = (nodes, ancestors) => {
		for (const node of nodes ?? []) {
			if (!isRecord(node)) continue;
			if (node.group === true) visit(node.children, [...ancestors, node]);
			else index.set(node.key, {
				node,
				ancestors
			});
		}
	};
	visit(tree, []);
	return index;
}
function collectCurrentLeaves(rows) {
	const leaves = [];
	walkRows(rows, (row, path) => {
		if (row.group !== true && !isReservedRow(row)) leaves.push({
			key: rowKey(row),
			row,
			path
		});
	});
	return leaves;
}
function disableKeys(rows, keys) {
	let next = rows;
	for (const key of keys) next = disableLeaf(next, key);
	return next;
}
function applyCatalogToggle(rows, node, ancestors, checked) {
	if (!checked) return {
		plugins: disableLeaf(rows, node.key),
		note: null
	};
	const notes = [];
	if (ancestors.some((ancestor) => findRowEntry(rows, ancestor.key) === void 0)) notes.push("所在分组原先不存在，已连同组内其他成员一起加入；不需要的子项可以再取消。");
	let next = enableCatalogLeaf(rows, node, ancestors);
	if (PERSISTENT_SHELL_KEYS.includes(node.key)) {
		next = disableKeys(next, STANDARD_SHELL_KEYS);
		notes.push("已停用标准 bash/pwsh：持久终端与标准终端注册同名工具，不能同时启用。");
	} else if (STANDARD_SHELL_KEYS.includes(node.key)) {
		next = disableKeys(next, PERSISTENT_SHELL_KEYS);
		notes.push("已停用持久终端工具 bash/pwsh：它们与标准终端工具重名。");
	} else if (node.key === TOOL_ROOT_KEYS[0]) {
		next = disableLeaf(next, TOOL_ROOT_KEYS[1]);
		notes.push("已停用 PTC 工具根。原生工具根的 allow 名单会限制可见工具，启用前请查看它的配置。");
	} else if (node.key === TOOL_ROOT_KEYS[1]) {
		next = disableLeaf(next, TOOL_ROOT_KEYS[0]);
		notes.push("已停用原生工具根。PTC 根会把模型工具入口改为 run_code，直接工具仍保留在组合中。");
	}
	return {
		plugins: next,
		note: notes.length === 0 ? null : notes.join("；")
	};
}
function sourceBadge(source) {
	if (typeof source !== "string" || source === "standard") return null;
	const label = PRESET_SOURCE_LABELS[source];
	return label === void 0 ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
		className: "ps-badge",
		children: ["来自", label]
	});
}
function configValueAt(config, path) {
	let cursor = config;
	for (const key of path) {
		if (!isRecord(cursor) || !Object.hasOwn(cursor, key)) return void 0;
		cursor = cursor[key];
	}
	return cursor;
}
function configWithField(config, path, value, unset) {
	const next = cloneValue(isRecord(config) ? config : {});
	let cursor = next;
	for (let index = 0; index < path.length - 1; index += 1) {
		const key = path[index];
		if (!isRecord(cursor[key])) cursor[key] = {};
		cursor = cursor[key];
	}
	const last = path[path.length - 1];
	if (unset) delete cursor[last];
	else cursor[last] = value;
	return next;
}
function fieldTypeLabel(field) {
	if (field.type === "enum") return "枚举";
	if (field.type === "boolean") return "布尔";
	if (field.type === "number") return "数字";
	if (field.type === "string") return "字符串";
	if (field.type === "object") return "对象";
	if (field.type === "array") return "数组";
	return field.type;
}
function optionLabel(value) {
	return typeof value === "string" ? value : JSON.stringify(value);
}
function ConfigFieldControl({ field, value, disabled, onSet, onUnset }) {
	const reset = value === void 0 ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
		type: "button",
		className: "ps-button ps-button-outline ps-button-sm",
		onClick: onUnset,
		disabled,
		children: "恢复默认"
	});
	if (field.type === "boolean") return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
		className: "ps-config-control ps-inline",
		children: [
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
				className: "ps-checkbox",
				type: "checkbox",
				checked: typeof value === "boolean" ? value : field.default === true,
				disabled,
				onChange: (event) => {
					onSet(event.target.checked);
				}
			}),
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: value === void 0 ? `默认：${field.default === true ? "开" : "关"}` : value ? "开" : "关" }),
			reset
		]
	});
	if (field.type === "number") return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
		className: "ps-config-control",
		children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
			className: "ps-input ps-config-input-number",
			type: "number",
			value: value ?? "",
			min: field.min,
			max: field.max,
			step: field.step ?? "any",
			placeholder: field.default === void 0 ? "未设置" : String(field.default),
			disabled,
			onChange: (event) => {
				const raw = event.target.value;
				if (raw === "") {
					onUnset();
					return;
				}
				const parsed = Number(raw);
				if (Number.isFinite(parsed)) onSet(parsed);
			}
		}), reset]
	});
	if (field.type === "string") return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
		className: "ps-config-control",
		children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
			className: "ps-input",
			type: "text",
			value: typeof value === "string" ? value : "",
			placeholder: field.default === void 0 ? "未设置" : String(field.default),
			disabled,
			onChange: (event) => {
				onSet(event.target.value);
			}
		}), reset]
	});
	if (field.type === "enum" && Array.isArray(field.options)) {
		const options = field.options;
		let current = value === void 0 ? -1 : options.findIndex((option) => JSON.stringify(option) === JSON.stringify(value));
		const extra = current === -1 && value !== void 0;
		return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
			className: "ps-config-control",
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("select", {
				className: "ps-select",
				value: String(current === -1 && extra ? options.length : current),
				disabled,
				onChange: (event) => {
					const index = Number(event.target.value);
					if (index === -1) onUnset();
					else if (index >= 0 && index < options.length) onSet(options[index]);
				},
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("option", {
						value: "-1",
						children: ["使用默认", field.default === void 0 ? "" : `（${optionLabel(field.default)}）`]
					}),
					options.map((option, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
						value: String(index),
						children: optionLabel(option)
					}, `${index}-${optionLabel(option)}`)),
					extra ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("option", {
						value: String(options.length),
						children: ["当前值：", optionLabel(value)]
					}) : null
				]
			}), reset]
		});
	}
	return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
		className: "ps-hint",
		children: "下方 JSON 编辑"
	});
}
function RowConfigEditor({ row, schemaState, onChange, onClose, saving }) {
	const config = isRecord(row.config) ? row.config : {};
	const [text, setText] = (0, react.useState)(JSON.stringify(config, null, 2));
	const [error, setError] = (0, react.useState)(null);
	const [showJson, setShowJson] = (0, react.useState)(false);
	(0, react.useEffect)(() => {
		setText(JSON.stringify(isRecord(row.config) ? row.config : {}, null, 2));
		setError(null);
	}, [row.config]);
	const fields = schemaState?.status === "ready" ? schemaState.fields ?? [] : [];
	(0, react.useEffect)(() => {
		if (schemaState !== void 0 && schemaState.status !== "loading" && (schemaState.status !== "ready" || (schemaState.fields?.length ?? 0) === 0)) setShowJson(true);
	}, [schemaState]);
	const update = (next) => {
		setText(JSON.stringify(next, null, 2));
		setError(null);
		onChange(next);
	};
	const applyJson = () => {
		let parsed;
		try {
			parsed = JSON.parse(text);
		} catch (caught) {
			setError(`JSON 解析失败：${messageOf(caught)}`);
			return;
		}
		if (!isRecord(parsed)) {
			setError("插件配置必须是 JSON 对象");
			return;
		}
		update(parsed);
	};
	return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
		className: "ps-config-editor",
		children: [
			/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "ps-config-head",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: "ps-config-title",
					children: ["行配置 · ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: row.name })]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: "ps-button ps-button-outline ps-button-sm",
					onClick: onClose,
					children: "收起"
				})]
			}),
			/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
				className: "ps-hint",
				children: [
					"字段来自插件导出的 ",
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "Config" }),
					" 定义；留空或恢复默认会移除显式配置。嵌套对象展开为点路径，数组和复杂对象可直接改下方 JSON。"
				]
			}),
			schemaState === void 0 || schemaState.status === "loading" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
				className: "ps-loading",
				children: "正在读取插件配置定义…"
			}) : null,
			schemaState?.status === "error" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Banner, {
				tone: "warning",
				children: ["读取配置定义失败：", schemaState.error]
			}) : null,
			schemaState?.status === "absent" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
				className: "ps-note",
				children: [
					"该插件没有导出 ",
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "Config" }),
					"；可直接编辑下方 JSON。"
				]
			}) : null,
			schemaState?.status === "builtin" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
				className: "ps-note",
				children: "这是 Cordis 内置行，没有可读取的插件 Config；可直接编辑下方 JSON。"
			}) : null,
			schemaState?.status === "unsupported" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
				className: "ps-note",
				children: [
					"该插件的 ",
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "Config" }),
					" 不是可枚举的 Schemastery 对象；请用下方 JSON 编辑。"
				]
			}) : null,
			schemaState?.status === "unavailable" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
				className: "ps-note",
				children: schemaState.error ?? "当前宿主无法读取插件配置定义。"
			}) : null,
			schemaState?.status === "ready" && fields.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: "ps-config-fields",
				children: fields.map((field) => {
					const value = configValueAt(config, field.path);
					const details = [
						fieldTypeLabel(field),
						field.required === true ? "必填" : null,
						field.default !== void 0 ? `默认 ${JSON.stringify(field.default)}` : null
					].filter(Boolean).join(" · ");
					return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ps-config-field",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ps-config-field-label",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: field.name }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "ps-hint",
									children: details
								}),
								field.description ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "ps-hint",
									children: field.description
								}) : null
							]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ConfigFieldControl, {
							field,
							value,
							disabled: saving,
							onSet: (next) => {
								update(configWithField(config, field.path, next, false));
							},
							onUnset: () => {
								update(configWithField(config, field.path, void 0, true));
							}
						})]
					}, field.name);
				})
			}) : null,
			schemaState?.status === "ready" && fields.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
				className: "ps-note",
				children: [
					"该插件的 ",
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "Config" }),
					" 没有顶层字段；可直接编辑下方 JSON。"
				]
			}) : null,
			/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "ps-config-json-block",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: "ps-button ps-button-outline ps-button-sm",
					onClick: () => {
						setShowJson((open) => !open);
					},
					children: showJson ? "收起 JSON 源码" : "编辑 JSON 源码"
				}), showJson ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("textarea", {
						className: "ps-json ps-config-json",
						value: text,
						onChange: (event) => {
							setText(event.target.value);
							setError(null);
						},
						spellCheck: false
					}),
					error === null ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
						tone: "error",
						children: error
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "ps-json-actions",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "ps-button ps-button-outline ps-button-sm",
							onClick: applyJson,
							disabled: saving,
							children: "应用 JSON"
						})
					})
				] }) : null]
			})
		]
	});
}
function LeafCheckbox({ checked, indeterminate, disabled, label, onChange }) {
	return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
		ref: (0, react.useCallback)((element) => {
			if (element !== null) element.indeterminate = indeterminate;
		}, [indeterminate]),
		className: "ps-checkbox",
		type: "checkbox",
		checked,
		disabled,
		"aria-label": label,
		onChange
	});
}
function CatalogLeaf({ node, ancestors, current, env, onToggle, saving, configEditorKey, onOpenConfig, onCloseConfig, onConfigChange, schemaCache }) {
	const present = current !== void 0;
	const state = present ? evaluateCondition(current.row.disabled, env) : {
		known: true,
		disabled: false
	};
	const conditional = present && !state.known;
	const conditionText = isJsExpr(node.row.disabled) ? node.row.disabled.__jsExpr : present && isJsExpr(current.row.disabled) ? current.row.disabled.__jsExpr : "";
	const conditionLocked = conditionText.length > 0;
	const checked = present && state.known && !state.disabled;
	const label = rowLabel(node.row);
	const description = rowDescription(node.row);
	const row = present ? current.row : node.row;
	const schemaState = schemaCache?.[node.row.name];
	return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
		className: "ps-catalog-leaf",
		children: [
			/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "ps-tree-row",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(LeafCheckbox, {
					checked,
					indeterminate: conditional,
					disabled: saving || conditionLocked,
					label: conditionLocked ? `${label}（由宿主条件控制，不能直接开关）` : `${checked ? "停用" : "启用"} ${label}`,
					onChange: (event) => {
						onToggle(node, ancestors, event.target.checked);
					}
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ps-tree-text",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ps-tree-title",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "ps-tree-label",
									children: label
								}),
								!present ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "ps-badge",
									children: "未添加"
								}) : null,
								present && state.known && state.disabled ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "ps-badge",
									children: "已停用"
								}) : null,
								conditional ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "ps-badge ps-badge-warn",
									title: state.condition,
									children: "条件启用"
								}) : null,
								conditionLocked && !conditional ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "ps-badge ps-badge-warn",
									title: conditionText,
									children: "条件限制"
								}) : null,
								typeof node.row.name === "string" && node.row.name.includes("tool-registry-") ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "ps-badge ps-badge-warn",
									children: "工具根"
								}) : null,
								sourceBadge(node.source)
							]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ps-tree-meta",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: node.row.name }), typeof node.row.id === "string" && node.row.id.length > 0 ? ` · ${node.row.id}` : ""]
						}),
						description ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "ps-row-desc",
							children: description
						}) : null
					]
				})]
			}),
			row.config !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("details", {
				className: "ps-details",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("summary", { children: "查看配置" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("pre", { children: JSON.stringify(row.config, null, 2) })]
			}) : null,
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: "ps-row-actions",
				children: present ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: "ps-button ps-button-outline ps-button-sm",
					onClick: () => {
						onOpenConfig(node.key, node.row.name);
					},
					disabled: saving,
					children: "编辑行配置"
				}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "ps-hint",
					children: "启用后可编辑行配置"
				})
			}),
			present && configEditorKey === node.key ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RowConfigEditor, {
				row: current.row,
				schemaState,
				onChange: (next) => {
					onConfigChange(node.key, next);
				},
				onClose: onCloseConfig,
				saving
			}) : null
		]
	});
}
function CatalogTree({ nodes, ancestors = [], current, env, onToggle, saving, configEditorKey, onOpenConfig, onCloseConfig, onConfigChange, schemaCache }) {
	if (!Array.isArray(nodes)) return null;
	return nodes.map((node) => {
		if (!isRecord(node)) return null;
		if (node.group === true) {
			const description = rowDescription(node.row);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "ps-catalog-group",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ps-catalog-group-head",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "ps-catalog-group-title",
								children: rowLabel(node.row)
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "ps-badge",
								children: "组"
							}),
							sourceBadge(node.source)
						]
					}),
					description ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "ps-row-desc ps-catalog-group-desc",
						children: description
					}) : null,
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "ps-tree-children",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CatalogTree, {
							nodes: node.children,
							ancestors: [...ancestors, node],
							current,
							env,
							onToggle,
							saving,
							configEditorKey,
							onOpenConfig,
							onCloseConfig,
							onConfigChange,
							schemaCache
						})
					})
				]
			}, node.key);
		}
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CatalogLeaf, {
			node,
			ancestors,
			current: current.get(node.key),
			env,
			onToggle,
			saving,
			configEditorKey,
			onOpenConfig,
			onCloseConfig,
			onConfigChange,
			schemaCache
		}, node.key);
	});
}
function ExtraLeaf({ leaf, env, onToggle, saving, configEditorKey, onOpenConfig, onCloseConfig, onConfigChange, schemaCache }) {
	const state = evaluateCondition(leaf.row.disabled, env);
	const conditional = !state.known;
	const conditionText = isJsExpr(leaf.row.disabled) ? leaf.row.disabled.__jsExpr : "";
	const conditionLocked = conditionText.length > 0;
	const checked = state.known && !state.disabled;
	const label = rowLabel(leaf.row);
	const description = rowDescription(leaf.row);
	const schemaState = schemaCache?.[leaf.row.name];
	return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
		className: "ps-catalog-leaf",
		children: [
			/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "ps-tree-row",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(LeafCheckbox, {
					checked,
					indeterminate: conditional,
					disabled: saving || conditionLocked,
					label: conditionLocked ? `${label}（由宿主条件控制，不能直接开关）` : `${checked ? "停用" : "启用"} ${label}`,
					onChange: (event) => {
						onToggle(leaf, event.target.checked);
					}
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ps-tree-text",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ps-tree-title",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "ps-tree-label",
									children: label
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "ps-badge",
									children: "当前预设独有"
								}),
								conditional ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "ps-badge ps-badge-warn",
									title: state.condition,
									children: "条件启用"
								}) : null,
								conditionLocked && !conditional ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "ps-badge ps-badge-warn",
									title: conditionText,
									children: "条件限制"
								}) : null
							]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ps-tree-meta",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: leaf.row.name }), typeof leaf.row.id === "string" && leaf.row.id.length > 0 ? ` · ${leaf.row.id}` : ""]
						}),
						description ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "ps-row-desc",
							children: description
						}) : null
					]
				})]
			}),
			leaf.row.config !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("details", {
				className: "ps-details",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("summary", { children: "查看配置" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("pre", { children: JSON.stringify(leaf.row.config, null, 2) })]
			}) : null,
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: "ps-row-actions",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: "ps-button ps-button-outline ps-button-sm",
					onClick: () => {
						onOpenConfig(leaf.key, leaf.row.name);
					},
					disabled: saving,
					children: "编辑行配置"
				})
			}),
			configEditorKey === leaf.key ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RowConfigEditor, {
				row: leaf.row,
				schemaState,
				onChange: (next) => {
					onConfigChange(leaf.key, next);
				},
				onClose: onCloseConfig,
				saving
			}) : null
		]
	});
}
/** Settings section for manually composing agent presets. */
function PresetConsoleSection() {
	const [state, setState] = (0, react.useState)(null);
	const [loading, setLoading] = (0, react.useState)(true);
	const [loadError, setLoadError] = (0, react.useState)(null);
	const [mode, setMode] = (0, react.useState)("list");
	const [draft, setDraft] = (0, react.useState)(null);
	const [original, setOriginal] = (0, react.useState)(null);
	const [isNew, setIsNew] = (0, react.useState)(false);
	const [newForm, setNewForm] = (0, react.useState)({
		templateId: "",
		id: "",
		name: ""
	});
	const [formError, setFormError] = (0, react.useState)(null);
	const [creating, setCreating] = (0, react.useState)(false);
	const [error, setError] = (0, react.useState)(null);
	const [notice, setNotice] = (0, react.useState)(null);
	const [saving, setSaving] = (0, react.useState)(false);
	const [tab, setTab] = (0, react.useState)("visual");
	const [jsonText, setJsonText] = (0, react.useState)("");
	const [jsonError, setJsonError] = (0, react.useState)(null);
	const [skills, setSkills] = (0, react.useState)({
		status: "idle",
		items: [],
		error: null
	});
	const [skillsSource, setSkillsSource] = (0, react.useState)({
		primary: "",
		fallback: ""
	});
	const [skillFilter, setSkillFilter] = (0, react.useState)("");
	const [manualSkill, setManualSkill] = (0, react.useState)("");
	const [inventory, setInventory] = (0, react.useState)(null);
	const [inventoryLoading, setInventoryLoading] = (0, react.useState)(false);
	const [inventoryError, setInventoryError] = (0, react.useState)(null);
	const [toolNote, setToolNote] = (0, react.useState)(null);
	const [toolDetail, setToolDetail] = (0, react.useState)({
		status: "idle",
		id: "",
		items: [],
		note: "",
		error: null
	});
	const [toolQuery, setToolQuery] = (0, react.useState)("");
	const [manualDenied, setManualDenied] = (0, react.useState)("");
	const [schemaCache, setSchemaCache] = (0, react.useState)({});
	const [configEditorKey, setConfigEditorKey] = (0, react.useState)(null);
	const inventoryRef = (0, react.useRef)(null);
	const inventoryInFlight = (0, react.useRef)(false);
	const skillsSeq = (0, react.useRef)(0);
	const toolSeq = (0, react.useRef)(0);
	const schemaRef = (0, react.useRef)(/* @__PURE__ */ new Map());
	const refreshState = (0, react.useCallback)(async () => {
		const payload = await api("state");
		setState(payload);
		setLoadError(null);
		return payload;
	}, []);
	const load = (0, react.useCallback)(async () => {
		setLoading(true);
		setLoadError(null);
		try {
			await refreshState();
		} catch (caught) {
			setLoadError(messageOf(caught));
		} finally {
			setLoading(false);
		}
	}, [refreshState]);
	(0, react.useEffect)(() => {
		load();
	}, [load]);
	const loadInventory = (0, react.useCallback)(async (force = false) => {
		if (inventoryInFlight.current) return;
		if (!force && inventoryRef.current !== null) return;
		inventoryInFlight.current = true;
		setInventoryLoading(true);
		setInventoryError(null);
		try {
			const payload = await api("inventory");
			inventoryRef.current = payload.inventory;
			setInventory(payload.inventory);
		} catch (caught) {
			setInventoryError(messageOf(caught));
		} finally {
			inventoryInFlight.current = false;
			setInventoryLoading(false);
		}
	}, []);
	const refreshSkills = (0, react.useCallback)(async (primary, fallback = "") => {
		const ticket = ++skillsSeq.current;
		setSkillsSource({
			primary,
			fallback
		});
		if (!primary) {
			setSkills({
				status: "idle",
				items: [],
				error: null
			});
			return;
		}
		setSkills({
			status: "loading",
			items: [],
			error: null
		});
		const fetchSkills = async (id) => {
			return (await api(`skills?id=${encodeURIComponent(id)}`)).skills ?? [];
		};
		try {
			const items = await fetchSkills(primary);
			if (ticket === skillsSeq.current) setSkills({
				status: "ready",
				items,
				error: null
			});
			return;
		} catch (firstError) {
			if (fallback.length > 0 && fallback !== primary) try {
				const items = await fetchSkills(fallback);
				if (ticket === skillsSeq.current) setSkills({
					status: "ready",
					items,
					error: null
				});
				return;
			} catch (secondError) {
				if (ticket === skillsSeq.current) setSkills({
					status: "error",
					items: [],
					error: messageOf(secondError)
				});
				return;
			}
			if (ticket === skillsSeq.current) setSkills({
				status: "error",
				items: [],
				error: messageOf(firstError)
			});
		}
	}, []);
	const loadToolDetail = (0, react.useCallback)(async (id) => {
		const target = typeof id === "string" ? id.trim() : "";
		if (target.length === 0) return;
		const ticket = ++toolSeq.current;
		setToolDetail({
			status: "loading",
			id: target,
			items: [],
			note: "",
			error: null
		});
		try {
			const payload = await api(`tools?id=${encodeURIComponent(target)}`);
			if (ticket !== toolSeq.current) return;
			setToolDetail({
				status: "ready",
				id: target,
				items: payload.tools?.items ?? [],
				note: payload.tools?.note ?? "",
				error: null
			});
		} catch (caught) {
			if (ticket !== toolSeq.current) return;
			setToolDetail({
				status: "error",
				id: target,
				items: [],
				note: "",
				error: messageOf(caught)
			});
		}
	}, []);
	const loadSchema = (0, react.useCallback)(async (name) => {
		const target = typeof name === "string" ? name.trim() : "";
		if (target.length === 0) return;
		if (schemaRef.current.get(target) !== void 0) return;
		schemaRef.current.set(target, {
			status: "loading",
			fields: []
		});
		setSchemaCache(Object.fromEntries(schemaRef.current.entries()));
		try {
			const payload = await api(`plugin-schema?name=${encodeURIComponent(target)}`);
			schemaRef.current.set(target, payload.schema ?? {
				status: "error",
				fields: [],
				error: "插件配置定义返回为空"
			});
		} catch (caught) {
			schemaRef.current.set(target, {
				status: "error",
				fields: [],
				error: messageOf(caught)
			});
		}
		setSchemaCache(Object.fromEntries(schemaRef.current.entries()));
	}, []);
	const roster = state?.roster ?? [];
	const templates = (0, react.useMemo)(() => roster, [roster]);
	const templateChoices = (0, react.useMemo)(() => [FULL_TEMPLATE_OPTION, ...templates], [templates]);
	const writesBlocked = (state?.fileErrors?.length ?? 0) > 0;
	const env = {
		platform: state?.platform ?? "",
		hasProfileContext: state?.hasProfileContext !== false,
		services: state?.services ?? {}
	};
	const currentRow = (0, react.useMemo)(() => draft === null ? void 0 : roster.find((row) => row.id === draft.id), [roster, draft]);
	const toolTargetId = (0, react.useMemo)(() => {
		if (draft === null) return "";
		if (!isNew && typeof draft.id === "string" && draft.id.length > 0) return draft.id;
		const base = typeof draft.base === "string" ? draft.base : "";
		return base.length === 0 ? FULL_TEMPLATE_ID : base;
	}, [draft, isNew]);
	const deniedToolSet = (0, react.useMemo)(() => new Set(safeToolFilter(draft?.toolFilter).deny), [draft?.toolFilter]);
	const cuaDisabled = (0, react.useMemo)(() => isCuaDisabled(draft?.toolFilter), [draft?.toolFilter]);
	const dirty = mode === "edit" && draft !== null && (isNew || original === null || draftKey(draft) !== draftKey(original));
	const hasSkillTool = draft !== null && findSkillRows(draft.plugins).length > 0;
	const catalog = inventory?.catalog ?? null;
	const catalogIndex = (0, react.useMemo)(() => catalogLeafIndex(catalog?.tree ?? []), [catalog]);
	const currentLeaves = (0, react.useMemo)(() => draft === null ? [] : collectCurrentLeaves(draft.plugins), [draft]);
	const currentLeafMap = (0, react.useMemo)(() => new Map(currentLeaves.map((leaf) => [leaf.key, leaf])), [currentLeaves]);
	const extraLeaves = (0, react.useMemo)(() => inventory === null ? currentLeaves : currentLeaves.filter((leaf) => !catalogIndex.has(leaf.key)), [
		currentLeaves,
		catalogIndex,
		inventory
	]);
	const resetSkills = (0, react.useCallback)(() => {
		skillsSeq.current += 1;
		setSkills({
			status: "idle",
			items: [],
			error: null
		});
		setSkillsSource({
			primary: "",
			fallback: ""
		});
		setSkillFilter("");
		setManualSkill("");
	}, []);
	(0, react.useEffect)(() => {
		if (mode !== "edit" || draft === null) return;
		if (!hasSkillTool || skills.status !== "idle") return;
		refreshSkills(draft.base || draft.id, draft.id);
	}, [
		mode,
		draft,
		hasSkillTool,
		skills.status,
		refreshSkills
	]);
	(0, react.useEffect)(() => {
		if (mode !== "edit" || draft === null || toolTargetId.length === 0) return;
		if (toolDetail.id === toolTargetId && (toolDetail.status === "ready" || toolDetail.status === "loading" || toolDetail.status === "error")) return;
		loadToolDetail(toolTargetId);
	}, [
		mode,
		draft,
		toolTargetId,
		toolDetail.id,
		toolDetail.status,
		loadToolDetail
	]);
	const startNew = () => {
		const preferred = FULL_TEMPLATE_OPTION;
		setNewForm({
			templateId: preferred.id,
			id: uniquePresetId(state),
			name: `${presetName(preferred)} 副本`
		});
		setFormError(null);
		setError(null);
		setNotice(null);
		setToolNote(null);
		setMode("new");
	};
	const handleTemplateChange = (event) => {
		const nextId = event.target.value;
		setNewForm((current) => {
			const previous = templateChoices.find((row) => row.id === current.templateId);
			const next = templateChoices.find((row) => row.id === nextId);
			const previousAuto = previous === void 0 ? "" : `${presetName(previous)} 副本`;
			const nextAuto = next === void 0 ? "" : `${presetName(next)} 副本`;
			const name = current.name.trim().length === 0 || current.name === previousAuto ? nextAuto : current.name;
			return {
				...current,
				templateId: nextId,
				name
			};
		});
	};
	const createFromTemplate = async (event) => {
		if (event !== void 0) event.preventDefault();
		if (creating) return;
		const templateId = newForm.templateId.trim();
		const id = newForm.id.trim();
		const name = newForm.name.trim();
		if (templateId.length === 0) {
			setFormError("请选择一个模板");
			return;
		}
		if (!ID_PATTERN.test(id)) {
			setFormError("ID 只能使用小写字母、数字、点、下划线和连字符，且必须以字母或数字开头");
			return;
		}
		if (roster.some((row) => row.id === id) || (state?.presets ?? []).some((spec) => spec.id === id)) {
			setFormError(`ID「${id}」已被占用`);
			return;
		}
		if (name.length === 0) {
			setFormError("请填写预设名称");
			return;
		}
		setCreating(true);
		setFormError(null);
		try {
			const template = (await api(`template?id=${encodeURIComponent(templateId)}`)).template;
			const next = {
				id,
				name,
				description: template.description ?? "",
				order: "100",
				base: templateId,
				toolFilter: safeToolFilter(template.toolFilter),
				plugins: normalizeGroups(template.plugins, env)
			};
			setDraft(next);
			setOriginal(null);
			setIsNew(true);
			setMode("edit");
			setError(null);
			setNotice(null);
			setToolNote(null);
			setTab("visual");
			setJsonText("");
			setJsonError(null);
			setFormError(null);
			setSkillFilter("");
			setManualSkill("");
			setToolQuery("");
			setManualDenied("");
			setConfigEditorKey(null);
			setToolDetail({
				status: "idle",
				id: "",
				items: [],
				note: "",
				error: null
			});
			if (findSkillRows(next.plugins).length > 0) refreshSkills(templateId);
			else resetSkills();
			loadInventory();
		} catch (caught) {
			setFormError(messageOf(caught));
		} finally {
			setCreating(false);
		}
	};
	const editSpec = (spec) => {
		const next = toDraft(spec);
		next.plugins = normalizeGroups(next.plugins, env);
		setDraft(next);
		setOriginal(cloneValue(next));
		setIsNew(false);
		setMode("edit");
		setError(null);
		setNotice(null);
		setToolNote(null);
		setTab("visual");
		setJsonText("");
		setJsonError(null);
		setSkillFilter("");
		setManualSkill("");
		setToolQuery("");
		setManualDenied("");
		setConfigEditorKey(null);
		setToolDetail({
			status: "idle",
			id: "",
			items: [],
			note: "",
			error: null
		});
		if (findSkillRows(next.plugins).length > 0) refreshSkills(next.base || next.id, next.id);
		else resetSkills();
		loadInventory();
	};
	const goList = () => {
		if (mode === "edit" && draft !== null && (isNew || dirty)) {
			if (!window.confirm("当前修改尚未保存，确定放弃？")) return;
		}
		skillsSeq.current += 1;
		setMode("list");
		setDraft(null);
		setOriginal(null);
		setIsNew(false);
		setError(null);
		setNotice(null);
		setToolNote(null);
		setTab("visual");
		setJsonText("");
		setJsonError(null);
		setSkills({
			status: "idle",
			items: [],
			error: null
		});
		setSkillFilter("");
		setManualSkill("");
		toolSeq.current += 1;
		setToolDetail({
			status: "idle",
			id: "",
			items: [],
			note: "",
			error: null
		});
		setToolQuery("");
		setManualDenied("");
		setConfigEditorKey(null);
	};
	const handlePersonaChange = (value) => {
		setDraft((current) => {
			if (current === null) return current;
			const plugins = cloneValue(current.plugins);
			setPersonaPrefix(plugins, value);
			return {
				...current,
				plugins
			};
		});
	};
	const handleCatalogToggle = (node, ancestors, checked) => {
		if (draft === null) return;
		const result = applyCatalogToggle(draft.plugins, node, ancestors, checked);
		setDraft({
			...draft,
			plugins: result.plugins
		});
		setToolNote(result.note);
	};
	const handleExtraToggle = (leaf, checked) => {
		if (draft === null) return;
		const plugins = checked ? enableLeaf(draft.plugins, leaf.row, []) : disableLeaf(draft.plugins, leaf.key);
		setDraft({
			...draft,
			plugins
		});
		setToolNote(null);
	};
	const handleRowConfigChange = (key, nextConfig) => {
		setDraft((current) => {
			if (current === null) return current;
			const plugins = cloneValue(current.plugins);
			const found = findRowEntry(plugins, key);
			if (found === void 0) return current;
			if (!isRecord(nextConfig) || Object.keys(nextConfig).length === 0) delete found.row.config;
			else found.row.config = nextConfig;
			return {
				...current,
				plugins
			};
		});
	};
	const openConfigEditor = (key, name) => {
		setConfigEditorKey((current) => current === key ? null : key);
		loadSchema(name);
	};
	const setDeniedTools = (names) => {
		const deny = [...new Set(names)].filter((name) => typeof name === "string" && name.trim().length > 0 && name !== "run_code").map((name) => name.trim()).sort();
		setDraft((current) => current === null ? current : {
			...current,
			toolFilter: { deny }
		});
	};
	const toggleDeniedTool = (name, allowed) => {
		if (name === "run_code") return;
		const deny = new Set(deniedToolSet);
		if (allowed) deny.delete(name);
		else deny.add(name);
		setDeniedTools([...deny]);
	};
	const addManualDeniedTool = () => {
		const name = manualDenied.trim();
		if (name.length === 0) return;
		if (name.length > 256) {
			setError("工具名不能超过 256 个字符");
			return;
		}
		if (name === "run_code") {
			setError("run_code 是 PTC 程序入口，不能写进工具屏蔽列表");
			return;
		}
		setError(null);
		setDeniedTools([...deniedToolSet, name]);
		setManualDenied("");
	};
	const toggleSkill = (name, allowed) => {
		if (allowed && cuaDisabled && name === "computer-use") return;
		setDraft((current) => {
			if (current === null) return current;
			const excluded = getExcludedSkills(current.plugins);
			if (allowed) excluded.delete(name);
			else excluded.add(name);
			const plugins = cloneValue(current.plugins);
			setExcludedSkills(plugins, excluded);
			return {
				...current,
				plugins
			};
		});
	};
	const addManualSkill = () => {
		const name = manualSkill.trim();
		if (name.length === 0) return;
		if (!SKILL_PATTERN.test(name)) {
			setError("技能名只能使用小写字母、数字和连字符");
			return;
		}
		setError(null);
		setDraft((current) => {
			if (current === null) return current;
			const excluded = getExcludedSkills(current.plugins);
			excluded.add(name);
			const plugins = cloneValue(current.plugins);
			setExcludedSkills(plugins, excluded);
			return {
				...current,
				plugins
			};
		});
		setManualSkill("");
	};
	const parseJsonPlugins = () => {
		let parsed;
		try {
			parsed = JSON.parse(jsonText);
		} catch (caught) {
			setJsonError(`JSON 解析失败：${messageOf(caught)}`);
			return null;
		}
		try {
			validatePlugins(parsed);
		} catch (caught) {
			setJsonError(messageOf(caught));
			return null;
		}
		const normalized = normalizeGroups(parsed, env);
		setJsonError(null);
		return normalized;
	};
	const applyJson = () => {
		const parsed = parseJsonPlugins();
		if (parsed === null) return null;
		setDraft((current) => current === null ? current : {
			...current,
			plugins: parsed
		});
		return parsed;
	};
	const openJsonTab = () => {
		if (draft === null || tab === "json") return;
		setJsonText(JSON.stringify(draft.plugins, null, 2));
		setJsonError(null);
		setTab("json");
	};
	const openVisualTab = () => {
		if (tab !== "json") return;
		const parsed = parseJsonPlugins();
		if (parsed === null) return;
		setDraft((current) => current === null ? current : {
			...current,
			plugins: parsed
		});
		setJsonText("");
		setTab("visual");
	};
	const saveDraft = async () => {
		if (draft === null || saving) return;
		if (writesBlocked) {
			setError("预设数据文件存在错误，请先修复数据文件后再保存");
			return;
		}
		let plugins = draft.plugins;
		if (tab === "json") {
			const parsed = parseJsonPlugins();
			if (parsed === null) return;
			plugins = parsed;
			setDraft((current) => current === null ? current : {
				...current,
				plugins: parsed
			});
		}
		plugins = normalizeGroups(plugins, env);
		const toolFilter = safeToolFilter(draft.toolFilter);
		setDraft((current) => current === null ? current : {
			...current,
			plugins,
			toolFilter
		});
		const id = draft.id.trim();
		const name = draft.name.trim();
		const description = draft.description.trim();
		if (!ID_PATTERN.test(id)) {
			setError("ID 只能使用小写字母、数字、点、下划线和连字符，且必须以字母或数字开头");
			return;
		}
		if (name.length === 0) {
			setError("预设名称不能为空");
			return;
		}
		const order = draft.order === "" ? 100 : Number(draft.order);
		if (!Number.isFinite(order)) {
			setError("排序必须是数字");
			return;
		}
		try {
			validatePlugins(plugins);
		} catch (caught) {
			setError(messageOf(caught));
			return;
		}
		const dependencyConflicts = findDependencyConflicts(plugins, env);
		if (dependencyConflicts.length > 0) {
			setError(`依赖冲突：${formatDependencyConflicts(dependencyConflicts, plugins)}。请启用/加入依赖行，或停用依赖它的行后再保存。`);
			return;
		}
		setSaving(true);
		setError(null);
		setNotice(null);
		try {
			const next = toDraft((await api("save", {
				method: "POST",
				body: {
					create: isNew,
					preset: {
						id,
						name,
						description,
						order,
						base: draft.base,
						toolFilter,
						plugins
					}
				}
			})).preset);
			next.plugins = normalizeGroups(next.plugins, env);
			setDraft(next);
			setOriginal(cloneValue(next));
			setIsNew(false);
			setMode("edit");
			setTab("visual");
			setJsonText("");
			setJsonError(null);
			setToolNote(null);
			setNotice("已保存。新会话会使用新版本；已经开始的会话保持原组合。可在「Agent 预设」页把它设为默认。");
			loadInventory(true);
			loadToolDetail(id);
			try {
				await refreshState();
			} catch (caught) {
				setError(`已保存，但刷新列表失败：${messageOf(caught)}`);
			}
		} catch (caught) {
			setError(messageOf(caught));
		} finally {
			setSaving(false);
		}
	};
	const deleteDraft = async () => {
		if (draft === null || saving) return;
		if (isNew) {
			goList();
			return;
		}
		if (!window.confirm(`确定删除自定义预设「${draft.name || draft.id}」？此操作不可撤销。`)) return;
		setSaving(true);
		setError(null);
		try {
			await api("delete", {
				method: "POST",
				body: { id: draft.id }
			});
			await refreshState();
			loadInventory(true);
			skillsSeq.current += 1;
			setMode("list");
			setDraft(null);
			setOriginal(null);
			setIsNew(false);
			setNotice(null);
			setError(null);
			setToolNote(null);
			setTab("visual");
			setJsonText("");
			setJsonError(null);
			setSkills({
				status: "idle",
				items: [],
				error: null
			});
			setSkillFilter("");
			setManualSkill("");
			toolSeq.current += 1;
			setToolDetail({
				status: "idle",
				id: "",
				items: [],
				note: "",
				error: null
			});
			setToolQuery("");
			setManualDenied("");
			setConfigEditorKey(null);
		} catch (caught) {
			setError(messageOf(caught));
		} finally {
			setSaving(false);
		}
	};
	const excludedSkills = draft === null ? /* @__PURE__ */ new Set() : getExcludedSkills(draft.plugins);
	const effectiveExcludedSkills = cuaDisabled ? new Set([...excludedSkills, CUA_SKILL_NAME]) : excludedSkills;
	const skillItems = skills.items.map((item) => ({
		...item,
		manual: false
	}));
	const skillNames = new Set(skillItems.map((item) => item.name));
	for (const name of effectiveExcludedSkills) if (!skillNames.has(name)) skillItems.push({
		name,
		description: "当前模板的技能清单没有返回这个名称。",
		source: "manual",
		manual: true
	});
	const visibleSkills = skillItems.filter((item) => {
		const query = skillFilter.trim().toLowerCase();
		if (query.length === 0) return true;
		return item.name.toLowerCase().includes(query) || (item.description ?? "").toLowerCase().includes(query);
	});
	const selectedTemplate = newForm.templateId.length === 0 ? void 0 : templateChoices.find((row) => row.id === newForm.templateId);
	const hostPromptSections = inventory?.hostPrompt?.sections ?? [];
	const harnessIdentity = hostPromptSections.find((section) => section.name === "harness:identity")?.text ?? "";
	const otherHostSections = hostPromptSections.filter((section) => section.name !== "harness:identity" && typeof section.text === "string" && section.text.trim().length > 0);
	const catalogLeavesCount = inventory?.catalog?.counts?.leaves ?? 0;
	const catalogPresentCount = currentLeaves.filter((leaf) => catalogIndex.has(leaf.key)).length;
	const catalogWarnings = inventory?.catalog?.warnings ?? [];
	const deniedTools = [...deniedToolSet].sort();
	const visibleToolItems = (toolDetail.items ?? []).filter((tool) => {
		const query = toolQuery.trim().toLowerCase();
		if (query.length === 0) return true;
		return tool.name.toLowerCase().includes(query) || (tool.description ?? "").toLowerCase().includes(query) || toolLabel(tool.name).toLowerCase().includes(query) || toolDescription(tool.name).toLowerCase().includes(query);
	});
	if (loading && state === null) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
		className: "ps-root",
		children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
			className: "ps-loading",
			children: "正在读取预设…"
		})
	});
	if (loadError !== null && state === null) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
		className: "ps-root",
		children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Banner, {
			tone: "error",
			children: ["读取预设失败：", loadError]
		}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
			type: "button",
			className: "ps-button ps-button-outline",
			onClick: () => {
				load();
			},
			children: "重试"
		}) })]
	});
	return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
		className: "ps-root",
		children: [
			/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", {
				className: "ps-header",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
						className: "ps-title",
						children: "手动创建预设"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "ps-intro",
						children: "以现有预设为模板，手工修改系统提示词、开关插件行、调整每个插件的参数、按工具名逐个屏蔽模型工具、屏蔽技能。全量目录会列出所有预设的插件行以及宿主层的 link 插件和常驻工具（例如 forget），每个条目和模型工具都带中文说明。保存后，新会话可在「Agent 预设」页选用或设为默认。"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "ps-note",
						children: "预设是一个插件行列表；宿主插件由 profile 统一加载，不能按预设卸载，但宿主工具可以在预设里按名称隐藏。这里保留完整 JSON 编辑，并额外提供插件行配置与逐工具屏蔽。"
					})
				]
			}),
			state?.fileErrors?.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
				tone: "error",
				children: state.fileErrors.join("；")
			}) : null,
			loadError !== null ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Banner, {
				tone: "error",
				children: ["读取预设失败：", loadError]
			}) : null,
			mode === "list" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ps-toolbar",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: "ps-count",
						children: ["我的预设：", state?.presets?.length ?? 0]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ps-actions",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "ps-button ps-button-outline ps-button-sm",
							onClick: () => {
								load();
							},
							children: "刷新"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "ps-button ps-button-primary",
							disabled: writesBlocked,
							onClick: startNew,
							children: "＋ 新建预设"
						})]
					})]
				}),
				writesBlocked ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: "ps-hint",
					children: "预设数据文件存在错误，当前不能新建或保存；请先修复数据文件。"
				}) : null,
				(state?.presets?.length ?? 0) === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ps-empty",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
							className: "ps-empty-title",
							children: "还没有自定义预设"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "ps-empty-text",
							children: "选一个现有预设作为模板，改提示词和工具，做一份只属于你的模式。"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "ps-button ps-button-primary",
							disabled: writesBlocked,
							onClick: startNew,
							children: "从模板创建"
						})
					]
				}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "ps-cards",
					children: (state?.presets ?? []).map((spec) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("article", {
						className: "ps-card",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "ps-card-main",
							onClick: () => {
								editSpec(spec);
							},
							"aria-label": `编辑预设 ${spec.name}`,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: "ps-card-head",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "ps-card-title",
										children: spec.name
									}), spec.isDefault === true ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "ps-tag ps-tag-primary",
										children: "新会话默认"
									}) : null]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
									className: "ps-card-id",
									children: spec.id
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "ps-card-desc",
									children: spec.description || "（没有说明）"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: "ps-card-meta",
									children: [
										spec.base ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: "ps-tag",
											children: ["模板 ", templateBaseLabel(spec.base)]
										}) : null,
										spec.broken !== void 0 || spec.registrationError !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "ps-tag ps-tag-danger",
											children: "加载失败"
										}) : null,
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "ps-tag",
											children: "点击编辑"
										})
									]
								})
							]
						})
					}, spec.id))
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: "ps-note",
					children: "基础预设的启用/停用与默认选择仍在「Agent 预设」页；这里只管理由本插件创建的自定义预设。"
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("details", {
					className: "ps-migration",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("summary", { children: "迁移说明：把预设带到另一个 HOME" }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ps-migration-body",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
								className: "ps-hint",
								children: ["当前数据文件：", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: state?.dataFile ?? "<DSH_HOME>/preset-console/presets.json" })]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("ol", {
								className: "ps-migration-steps",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("li", { children: "在目标 HOME 的 profile 中安装本插件，以及预设用到的其他插件。" }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", { children: [
										"关闭目标 HOME 的 DSH，把上面的文件复制到 ",
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "<目标 HOME>/preset-console/presets.json" }),
										"；目标目录不存在时新建。"
									] }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", { children: [
										"目标 HOME 已有预设时，先备份原文件，再合并两个文件的 ",
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "presets" }),
										" 数组；重复 ID 会让数据文件报错，同一个 ID 只保留一条。"
									] }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("li", { children: "启动目标 DSH，在「Agent 预设」页选择或设为默认。新会话生效，已开始的会话保持不变。" })
								]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "ps-hint",
								children: "预设文件不含 API Key 和插件源码。"
							})
						]
					})]
				})
			] }) : null,
			mode === "new" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: "ps-actions",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: "ps-button ps-button-sm",
					onClick: goList,
					children: "← 返回我的预设"
				})
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("form", {
				className: "ps-panel ps-form",
				onSubmit: createFromTemplate,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ps-section-head",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
							className: "ps-section-title",
							children: "从模板创建"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "ps-section-desc",
							children: "选择一个内置或自定义预设作为起点。创建后会把完整组合复制到一个新的自定义预设中，之后互不影响。"
						})]
					}),
					formError === null ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
						tone: "error",
						children: formError
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
						className: "ps-field",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "ps-label",
								children: "模板"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("select", {
								className: "ps-select",
								value: newForm.templateId,
								onChange: handleTemplateChange,
								disabled: creating,
								children: templateChoices.map((row) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("option", {
									value: row.id,
									disabled: row.broken !== void 0,
									children: [
										presetName(row),
										"（",
										row.id === FULL_TEMPLATE_ID ? "完整兼容组合" : row.id,
										"）",
										row.broken === void 0 ? "" : " — 加载失败"
									]
								}, row.id))
							}),
							selectedTemplate === void 0 ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: "ps-hint",
								children: [
									selectedTemplate.description || BUILT_IN_DESCRIPTIONS[selectedTemplate.id] || "没有说明",
									" · ID: ",
									selectedTemplate.id
								]
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ps-field-row",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
							className: "ps-field",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "ps-label",
								children: "预设名称"
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								className: "ps-input",
								value: newForm.name,
								maxLength: 120,
								onChange: (event) => {
									setNewForm((current) => ({
										...current,
										name: event.target.value
									}));
								},
								placeholder: "例如：我的日常模式",
								disabled: creating
							})]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
							className: "ps-field",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "ps-label",
								children: "预设 ID"
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								className: "ps-input",
								value: newForm.id,
								maxLength: 64,
								onChange: (event) => {
									setNewForm((current) => ({
										...current,
										id: event.target.value
									}));
								},
								placeholder: "my-preset-1",
								disabled: creating,
								spellCheck: false
							})]
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "ps-hint",
						children: "ID 只用于会话记录和内部引用，创建后不可修改；请使用小写字母、数字、点、下划线和连字符。"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ps-actions",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "submit",
							className: "ps-button ps-button-primary",
							disabled: creating || writesBlocked || selectedTemplate === void 0,
							children: creating ? "正在读取模板…" : "创建并编辑"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "ps-button ps-button-outline",
							onClick: goList,
							disabled: creating,
							children: "取消"
						})]
					})
				]
			})] }) : null,
			mode === "edit" && draft !== null ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "ps-actions",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "ps-button ps-button-sm",
						onClick: goList,
						disabled: saving,
						children: "← 返回我的预设"
					})
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ps-editor-head",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ps-editor-heading",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
								className: "ps-editor-title",
								children: isNew ? "创建预设" : `编辑预设 · ${draft.name || draft.id}`
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
								className: "ps-editor-sub",
								children: [
									"ID：",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: draft.id }),
									draft.base ? ` · 模板：${templateBaseLabel(draft.base)}` : ""
								]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ps-card-meta",
								children: [currentRow?.isDefault === true ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "ps-tag ps-tag-primary",
									children: "新会话默认"
								}) : null, currentRow?.broken !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "ps-tag ps-tag-danger",
									title: currentRow.broken,
									children: "当前加载失败"
								}) : null]
							})
						]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ps-actions",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "ps-button ps-button-primary",
							onClick: () => {
								saveDraft();
							},
							disabled: saving || writesBlocked,
							children: saving ? "保存中…" : "保存"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "ps-button ps-button-danger",
							onClick: () => {
								deleteDraft();
							},
							disabled: saving,
							children: isNew ? "放弃" : "删除"
						})]
					})]
				}),
				error === null ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
					tone: "error",
					children: error
				}),
				notice === null ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
					tone: "success",
					children: notice
				}),
				writesBlocked ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
					tone: "error",
					children: "预设数据文件存在错误，当前不能保存；请先修复数据文件。"
				}) : null,
				currentRow?.registrationError !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Banner, {
					tone: "warning",
					children: ["注册失败：", currentRow.registrationError]
				}) : null,
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ps-panel",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ps-section-head",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
								className: "ps-section-title",
								children: "基本信息"
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "ps-section-desc",
								children: "名称和说明会出现在「Agent 预设」的卡片里。排序数字越小越靠前。"
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ps-field-row",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
								className: "ps-field",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "ps-label",
									children: "预设名称"
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									className: "ps-input",
									value: draft.name,
									maxLength: 120,
									onChange: (event) => {
										setDraft((current) => current === null ? current : {
											...current,
											name: event.target.value
										});
									},
									disabled: saving
								})]
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
								className: "ps-field",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "ps-label",
									children: "排序"
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									className: "ps-input",
									type: "number",
									value: draft.order,
									onChange: (event) => {
										setDraft((current) => current === null ? current : {
											...current,
											order: event.target.value
										});
									},
									disabled: saving
								})]
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ps-field-row",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
								className: "ps-field",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "ps-label",
										children: "预设 ID"
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
										className: "ps-input",
										value: draft.id,
										disabled: true,
										readOnly: true,
										spellCheck: false
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "ps-hint",
										children: isNew ? "创建后不可修改。" : "ID 创建后不可修改；要换 ID 请新建一个预设。"
									})
								]
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
								className: "ps-field",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "ps-label",
									children: "模板"
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									className: "ps-input",
									value: draft.base ? templateBaseLabel(draft.base) : "（无）",
									disabled: true,
									readOnly: true
								})]
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
							className: "ps-field",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "ps-label",
								children: "说明"
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("textarea", {
								className: "ps-textarea",
								value: draft.description,
								maxLength: 800,
								rows: 3,
								onChange: (event) => {
									setDraft((current) => current === null ? current : {
										...current,
										description: event.target.value
									});
								},
								placeholder: "这个模式适合做什么？",
								disabled: saving
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ps-tabs",
					role: "tablist",
					"aria-label": "编辑方式",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						role: "tab",
						"aria-selected": tab === "visual",
						className: `ps-tab${tab === "visual" ? " ps-tab-active" : ""}`,
						onClick: openVisualTab,
						children: "可视化"
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						role: "tab",
						"aria-selected": tab === "json",
						className: `ps-tab${tab === "json" ? " ps-tab-active" : ""}`,
						onClick: openJsonTab,
						children: "JSON 源码"
					})]
				}),
				tab === "visual" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ps-panel",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ps-section-head",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
									className: "ps-section-title",
									children: "系统提示词"
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "ps-section-desc",
									children: "这里只修改预设的 persona 前缀。完整的系统提示还包含宿主固定身份句，以及工具、技能和其他插件贡献的提示；宿主级部分在下方只读显示。"
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("textarea", {
								className: "ps-textarea",
								value: getPersonaPrefix(draft.plugins),
								rows: 9,
								onChange: (event) => {
									handlePersonaChange(event.target.value);
								},
								placeholder: "You are a coding agent powered by the {{model}} model.",
								disabled: saving
							}),
							findPersonaRow(draft.plugins) === void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "ps-hint",
								children: "当前模板没有 persona 行；填写内容并保存时会自动在开头新增一行。"
							}) : null,
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
								className: "ps-hint",
								children: [
									"支持 ",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "{{model}}" }),
									" 占位符，由 DSH 在模型请求时替换。"
								]
							}),
							harnessIdentity.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ps-identity",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: "ps-identity-label",
										children: ["宿主固定身份句（只读） · ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "harness:identity" })]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
										className: "ps-identity-text",
										children: harnessIdentity
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										className: "ps-hint",
										children: "这句由宿主 system-prompt 提供，不是 persona 行，也不受预设开关控制；所有预设默认都有。"
									})
								]
							}) : null
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ps-panel",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ps-section-head",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
									className: "ps-section-title",
									children: "工具与插件（全量目录）"
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
									className: "ps-section-desc",
									children: [
										"下面列出从所有预设合并出的全部插件行。当前预设没有的条目也会显示为未勾选；勾选后会加入当前预设，必要时连同其分组一起加入。每个条目下方都有中文说明；这里的开关作用于整行插件行，一个插件行可能注册多个模型工具，若只想隐藏其中某几个工具，用下方「逐个工具」的屏蔽列表。每行还可以通过「编辑行配置」调整插件导出的 Config 字段（例如 ",
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "dsh-tool-jobs" }),
										" 的 ",
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "allowWait" }),
										"）。"
									]
								})]
							}),
							toolNote === null ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
								tone: "warning",
								children: toolNote
							}),
							inventory !== null && inventoryError !== null ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Banner, {
								tone: "warning",
								children: ["刷新全量目录失败：", inventoryError]
							}) : null,
							catalogWarnings.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Banner, {
								tone: "warning",
								children: ["目录合并提示：", catalogWarnings.join("；")]
							}) : null,
							inventory === null ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
								inventoryLoading ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "ps-loading",
									children: "正在读取全部预设的插件目录…"
								}) : null,
								inventoryError !== null ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Banner, {
									tone: "error",
									children: ["读取全量目录失败：", inventoryError]
								}) : null,
								!inventoryLoading ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "ps-button ps-button-outline ps-button-sm",
									onClick: () => {
										loadInventory(true);
									},
									children: "重新读取目录"
								}) }) : null
							] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "ps-catalog-meta",
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
											"全量目录：",
											catalogLeavesCount,
											" 个可开关项"
										] }),
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
											"当前预设已包含：",
											catalogPresentCount,
											" 个"
										] }),
										inventoryLoading ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "正在刷新…" }) : null
									]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
									className: "ps-hint",
									children: [
										"分组行只作结构，实际开关在每个工具/插件行上。标准终端与持久终端工具注册同名工具，原生/PTC 工具根互斥：勾选其中一项会自动停用另一项；缺失分组首次加入时会带上组内服务和成员。带 ",
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "!!js" }),
										" 平台/宿主条件的行由环境自动决定，不能通过复选框强制开关；需要改条件时用 JSON 源码编辑。"
									]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "ps-tree ps-catalog-tree",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CatalogTree, {
										nodes: inventory.catalog.tree,
										current: currentLeafMap,
										env,
										onToggle: handleCatalogToggle,
										saving,
										configEditorKey,
										onOpenConfig: openConfigEditor,
										onCloseConfig: () => {
											setConfigEditorKey(null);
										},
										onConfigChange: handleRowConfigChange,
										schemaCache
									})
								}),
								extraLeaves.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "ps-extra-leaves",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h4", {
										className: "ps-subhead",
										children: "当前预设独有的额外行"
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: "ps-tree",
										children: extraLeaves.map((leaf) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ExtraLeaf, {
											leaf,
											env,
											onToggle: handleExtraToggle,
											saving,
											configEditorKey,
											onOpenConfig: openConfigEditor,
											onCloseConfig: () => {
												setConfigEditorKey(null);
											},
											onConfigChange: handleRowConfigChange,
											schemaCache
										}, leaf.key))
									})]
								}) : null
							] })
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ps-panel",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ps-section-head",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
									className: "ps-section-title",
									children: "逐个工具（深度配置）"
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
									className: "ps-section-desc",
									children: [
										"读取 ",
										toolTargetId === FULL_TEMPLATE_ID ? "全量基础（虚拟模板，保存后读取实际工具表）" : toolTargetId === "standard" ? "标准模板" : `预设「${toolTargetId}」`,
										" 中模型可见的工具及其参数；每个工具显示中文名称、中文用途和原始工具说明。取消勾选会把工具名加入预设的屏蔽列表；普通插件行仍然加载，只是模型看不到该工具。保存后对新会话生效。"
									]
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
								className: "ps-hint",
								children: [
									"当前列表 ",
									toolDetail.items.length,
									" 个工具，已屏蔽 ",
									deniedTools.length,
									" 个。工具明细反映当前已保存的预设；新建预设使用所选模板。全量基础是虚拟模板，保存前没有独立作用域，保存后再点「刷新工具明细」读取真实工具表。修改插件行或行配置后，请先保存，再刷新。普通插件独立注册的系统提示段落不会随工具屏蔽一起删除；宿主 CUA 会按预设跳过电脑操作工具及其 CUA 提示段，并自动隐藏 computer-use 技能。"
								]
							}),
							toolDetail.note ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
								tone: "warning",
								children: toolDetail.note
							}) : null,
							toolDetail.status === "loading" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "ps-loading",
								children: "正在读取预设可见工具…"
							}) : null,
							toolDetail.status === "error" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Banner, {
								tone: "warning",
								children: [
									"读取工具明细失败：",
									toolDetail.error,
									"。仍可在下方手动输入要屏蔽的工具名。"
								]
							}) : null,
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ps-skill-tools",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									className: "ps-input",
									value: toolQuery,
									onChange: (event) => {
										setToolQuery(event.target.value);
									},
									placeholder: "搜索工具名或说明…"
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "ps-button ps-button-outline ps-button-sm",
									onClick: () => {
										loadToolDetail(toolTargetId);
									},
									disabled: toolDetail.status === "loading",
									children: "刷新工具明细"
								})]
							}),
							(inventory?.runtimeTools?.length ?? 0) > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
								className: "ps-hint",
								children: [
									"运行时工具 ",
									inventory.runtimeTools.map((tool) => tool.name).join("、"),
									" 由 Agent 创建时注册；cua_run_code 可在上方按预设屏蔽，屏蔽后该预设不会创建 CUA 工具。"
								]
							}) : null,
							toolDetail.status === "ready" && visibleToolItems.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "ps-tool-list",
								children: visibleToolItems.map((tool) => {
									const denied = deniedToolSet.has(tool.name);
									const protectedTool = tool.name === TOOL_FILTER_RESERVED_TOOL;
									return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "ps-tool-row",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
											className: "ps-checkbox",
											type: "checkbox",
											checked: !denied,
											disabled: saving || protectedTool,
											"aria-label": `${denied ? "允许" : "屏蔽"} ${tool.name}`,
											onChange: (event) => {
												toggleDeniedTool(tool.name, event.target.checked);
											}
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: "ps-tree-text",
											children: [
												/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
													className: "ps-tree-title",
													children: [
														/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
															className: "ps-tree-label",
															children: toolLabel(tool.name)
														}),
														/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
															className: "ps-badge",
															children: tool.runtime ? "运行时" : tool.source === "host" ? "宿主/全局" : "预设作用域"
														}),
														denied ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
															className: "ps-badge ps-badge-warn",
															children: "已屏蔽"
														}) : null,
														protectedTool ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
															className: "ps-badge ps-badge-warn",
															children: "PTC 入口，不可屏蔽"
														}) : null
													]
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
													className: "ps-host-meta",
													children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: tool.name })
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ToolCopy, {
													name: tool.name,
													description: tool.description
												}),
												tool.parameterRows?.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
													className: "ps-tool-params",
													children: tool.parameterRows.map((param) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
														className: "ps-param-chip",
														title: param.description ?? "",
														children: [
															/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: param.name }),
															param.required ? "*" : "",
															" · ",
															param.type,
															param.options ? ` · ${param.options.map(optionLabel).join(" / ")}` : ""
														]
													}, param.name))
												}) : tool.runtime ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
													className: "ps-hint",
													children: "运行时工具，参数与工具定义由宿主提供者按 Agent 注册。"
												}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
													className: "ps-hint",
													children: "无参数"
												}),
												tool.parameters ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("details", {
													className: "ps-details ps-tool-schema",
													children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("summary", { children: "工具参数 JSON Schema" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("pre", { children: JSON.stringify(tool.parameters, null, 2) })]
												}) : null,
												tool.parametersTruncated ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
													className: "ps-hint",
													children: "参数 schema 过大，未在页面展开。"
												}) : null
											]
										})]
									}, tool.name);
								})
							}) : null,
							toolDetail.status === "ready" && toolDetail.items.length > 0 && visibleToolItems.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "ps-note",
								children: "没有匹配的工具。"
							}) : null,
							toolDetail.status === "ready" && toolDetail.items.length === 0 && toolDetail.note.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "ps-note",
								children: "当前作用域没有返回可见工具。"
							}) : null,
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ps-skill-add",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									className: "ps-input",
									value: manualDenied,
									onChange: (event) => {
										setManualDenied(event.target.value);
									},
									onKeyDown: (event) => {
										if (event.key === "Enter") {
											event.preventDefault();
											addManualDeniedTool();
										}
									},
									placeholder: "手动屏蔽当前列表之外的工具名，例如 mcp__srv__read_tools",
									disabled: saving,
									spellCheck: false
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "ps-button ps-button-outline ps-button-sm",
									onClick: addManualDeniedTool,
									disabled: saving || manualDenied.trim().length === 0,
									children: "屏蔽"
								})]
							}),
							deniedTools.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ps-denied-tools",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "ps-hint",
									children: "已屏蔽工具："
								}), deniedTools.map((name) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: "ps-denied-chip",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: name }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: "ps-chip-remove",
										"aria-label": `取消屏蔽 ${name}`,
										onClick: () => {
											setDeniedTools(deniedTools.filter((item) => item !== name));
										},
										disabled: saving,
										children: "×"
									})]
								}, name))]
							}) : null,
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
								className: "ps-hint",
								children: [
									"保存时，如果屏蔽列表非空，会自动追加一条 ",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "preset-console-tool-filter" }),
									" 行；它只对之后新建、使用该预设的 Agent 生效。已经开始的会话不会回写。屏蔽普通工具不会删除插件独立注册的提示段落；屏蔽 cua_run_code 时宿主 CUA 不会为该预设注册电脑操作工具，computer-use 技能也会一起隐藏。"
								]
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ps-panel",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ps-section-head",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
								className: "ps-section-title",
								children: "宿主常驻（所有预设共享）"
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "ps-section-desc",
								children: "这些插件和工具来自 profile 的 link/npm 安装或宿主运行时，全局生效，不属于某个预设，不能在这个页面按预设卸载。宿主工具可以在上方「逐个工具」里按预设屏蔽；cua_run_code 也可按预设屏蔽，宿主 CUA 会跳过该预设的注册。forget（旧版为 compress）、文件认领和公共黑板等就在这里。"
							})]
						}), inventory === null ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "ps-loading",
							children: "正在读取宿主插件与工具…"
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
							inventory.profilePlugins?.error ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Banner, {
								tone: "warning",
								children: ["读取 profile 插件失败：", inventory.profilePlugins.error]
							}) : null,
							(inventory.profilePlugins?.items?.length ?? 0) > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ps-host-section",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h4", {
									className: "ps-subhead",
									children: "宿主插件（profile 安装）"
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "ps-host-list",
									children: (inventory.profilePlugins.items ?? []).map((plugin) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "ps-host-row",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
											className: "ps-checkbox",
											type: "checkbox",
											checked: true,
											disabled: true,
											onChange: () => {},
											"aria-label": `${plugin.name} 已安装`
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: "ps-host-text",
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "ps-host-name",
												children: PROFILE_PLUGIN_LABELS[plugin.name] ?? plugin.name
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
												className: "ps-host-meta",
												children: [
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: plugin.name }),
													" · ",
													plugin.spec,
													plugin.linked ? " · link" : ""
												]
											})]
										})]
									}, plugin.name))
								})]
							}) : null,
							inventory.hostTools?.error ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Banner, {
								tone: "warning",
								children: ["读取宿主工具失败：", inventory.hostTools.error]
							}) : null,
							(inventory.hostTools?.items?.length ?? 0) + (inventory.runtimeTools?.length ?? 0) > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ps-host-section",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h4", {
										className: "ps-subhead",
										children: "宿主 / 运行时工具（全局注册，可按预设屏蔽）"
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
										className: "ps-hint",
										children: [
											"这些工具由宿主插件或运行时注册。勾选表示当前预设允许模型使用；取消勾选会把工具名加入当前预设的 ",
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "toolFilter.deny" }),
											"，插件本身仍由 profile 全局加载，不影响其他预设。保存后对新建 Agent 生效。cua_run_code 由 CUA 在 Agent 创建时注册，屏蔽后该预设的 Agent 不再获得电脑操作工具，computer-use 技能会随之一并隐藏。其中 team_task_* 等可能只在特定模式下出现。forget（旧版为 compress）来自 dsh-context-forgetting（原 dsh-context-decay），文件认领工具来自 dsh-file-claim。"
										]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "ps-host-tools",
										children: [(inventory.hostTools?.items ?? []).map((tool) => {
											const denied = deniedToolSet.has(tool.name);
											const protectedTool = tool.name === TOOL_FILTER_RESERVED_TOOL;
											return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												className: "ps-host-tool-row",
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
													className: "ps-checkbox",
													type: "checkbox",
													checked: !denied,
													disabled: saving || protectedTool,
													"aria-label": `${denied ? "允许" : "屏蔽"} ${tool.name}（当前预设）`,
													onChange: (event) => {
														toggleDeniedTool(tool.name, event.target.checked);
													}
												}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
													className: "ps-tree-text",
													children: [
														/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
															className: "ps-tree-title",
															children: [
																/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																	className: "ps-tree-label",
																	children: toolLabel(tool.name)
																}),
																HOST_TOOL_SOURCES[tool.name] !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																	className: "ps-badge",
																	children: HOST_TOOL_SOURCES[tool.name]
																}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																	className: "ps-badge",
																	children: "宿主工具"
																}),
																denied ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																	className: "ps-badge ps-badge-warn",
																	children: "当前预设已屏蔽"
																}) : null,
																protectedTool ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																	className: "ps-badge ps-badge-warn",
																	children: "PTC 入口，不可屏蔽"
																}) : null
															]
														}),
														/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
															className: "ps-host-meta",
															children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: tool.name })
														}),
														/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ToolCopy, {
															name: tool.name,
															description: tool.description
														})
													]
												})]
											}, tool.name);
										}), (inventory.runtimeTools ?? []).map((tool) => {
											const denied = deniedToolSet.has(tool.name);
											return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												className: "ps-host-tool-row",
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
													className: "ps-checkbox",
													type: "checkbox",
													checked: !denied,
													disabled: saving,
													"aria-label": `${denied ? "允许" : "屏蔽"} ${tool.name}（当前预设）`,
													onChange: (event) => {
														toggleDeniedTool(tool.name, event.target.checked);
													}
												}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
													className: "ps-tree-text",
													children: [
														/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
															className: "ps-tree-title",
															children: [
																/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																	className: "ps-tree-label",
																	children: toolLabel(tool.name)
																}),
																/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																	className: "ps-badge",
																	children: "运行时"
																}),
																tool.source ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																	className: "ps-badge",
																	children: tool.source
																}) : null,
																denied ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																	className: "ps-badge ps-badge-warn",
																	children: "当前预设已屏蔽"
																}) : null
															]
														}),
														/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
															className: "ps-host-meta",
															children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: tool.name })
														}),
														/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ToolCopy, {
															name: tool.name,
															description: tool.description
														})
													]
												})]
											}, tool.name);
										})]
									})
								]
							}) : null
						] })]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ps-panel",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ps-section-head",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
								className: "ps-section-title",
								children: "技能"
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
								className: "ps-section-desc",
								children: [
									"勾选表示允许模型使用该技能。取消勾选会把技能名写入所有 ",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "tool-skill" }),
									" 行的 ",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "excludedSkills" }),
									"。这里不修改技能目录本身；关闭 CUA 时 ",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "computer-use" }),
									" 技能会自动隐藏。"
								]
							})]
						}), !hasSkillTool ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
							className: "ps-note",
							children: [
								"当前组合没有 ",
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "tool-skill" }),
								" 行。可以先在「工具与插件」中查看技能相关行，或使用 JSON 源码添加。"
							]
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ps-skill-tools",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									className: "ps-input",
									value: skillFilter,
									onChange: (event) => {
										setSkillFilter(event.target.value);
									},
									placeholder: "搜索技能名称或说明…"
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "ps-button ps-button-outline ps-button-sm",
									onClick: () => {
										refreshSkills(skillsSource.primary, skillsSource.fallback);
									},
									disabled: skills.status === "loading",
									children: "刷新技能清单"
								})]
							}),
							skills.status === "loading" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "ps-loading",
								children: "正在读取当前模板的技能清单…"
							}) : null,
							skills.status === "error" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Banner, {
								tone: "warning",
								children: [
									"读取技能清单失败：",
									skills.error,
									"。仍可在下方手动输入技能名，或用 JSON 源码编辑 excludedSkills。"
								]
							}) : null,
							skills.status === "idle" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "ps-note",
								children: "技能清单尚未加载，点击「刷新技能清单」读取。"
							}) : null,
							skills.status === "ready" && skillItems.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "ps-note",
								children: "当前模板没有返回可用技能。"
							}) : null,
							skillItems.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "ps-skill-list",
								children: visibleSkills.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "ps-note ps-skill-empty",
									children: "没有匹配的技能。"
								}) : visibleSkills.map((item) => {
									const cuaLocked = cuaDisabled && item.name === "computer-use";
									return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
										className: "ps-skill",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
											className: "ps-checkbox",
											type: "checkbox",
											checked: !effectiveExcludedSkills.has(item.name),
											onChange: (event) => {
												toggleSkill(item.name, event.target.checked);
											},
											disabled: saving || cuaLocked
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: "ps-skill-main",
											children: [
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: "ps-skill-name",
													children: item.name
												}),
												item.description ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: "ps-skill-desc",
													children: item.description
												}) : null,
												/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
													className: "ps-skill-meta",
													children: [
														SKILL_SOURCE_LABELS[item.source] ?? item.source,
														item.provider ? ` · ${item.provider}` : "",
														item.manual ? " · 手动/模板原有" : "",
														cuaLocked ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
															className: "ps-badge ps-badge-warn",
															children: "随 CUA 关闭"
														}) : null
													]
												})
											]
										})]
									}, item.name);
								})
							}) : null,
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ps-skill-add",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									className: "ps-input",
									value: manualSkill,
									onChange: (event) => {
										setManualSkill(event.target.value);
									},
									onKeyDown: (event) => {
										if (event.key === "Enter") {
											event.preventDefault();
											addManualSkill();
										}
									},
									placeholder: "手动屏蔽一个技能名，例如 my-skill",
									disabled: saving,
									spellCheck: false
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "ps-button ps-button-outline ps-button-sm",
									onClick: addManualSkill,
									disabled: saving || manualSkill.trim().length === 0,
									children: "屏蔽"
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "ps-hint",
								children: "技能清单按当前模板读取；工作目录特有的技能可能不在列表里，可以手动输入。关闭 CUA 时，computer-use 会随电脑操作工具一起隐藏。"
							})
						] })]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "ps-panel",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ps-section-head",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
									className: "ps-section-title",
									children: "宿主级系统提示（只读）"
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "ps-section-desc",
									children: "这些提示段由宿主 system-prompt 和其他宿主插件提供，不随预设变化。上方 persona 文本框只覆盖其中的预设 persona 前缀。"
								})]
							}),
							inventory?.hostPrompt?.error ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Banner, {
								tone: "warning",
								children: ["读取宿主级提示失败：", inventory.hostPrompt.error]
							}) : null,
							harnessIdentity.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "ps-identity",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: "ps-identity-label",
									children: ["固定身份句 · ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "harness:identity" })]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
									className: "ps-identity-text",
									children: harnessIdentity
								})]
							}) : null,
							otherHostSections.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("details", {
								className: "ps-host-prompt-details",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("summary", { children: [
									"查看其余 ",
									otherHostSections.length,
									" 段宿主级提示"
								] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "ps-host-prompt-list",
									children: otherHostSections.map((section) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "ps-host-prompt-section",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: "ps-host-prompt-name",
											children: [PROMPT_SOURCE_LABELS[section.name] ?? section.name, /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: section.name })]
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("pre", {
											className: "ps-host-prompt-text",
											children: [section.text, section.truncated ? "\n…（已截断）" : ""]
										})]
									}, section.name))
								})]
							}) : null,
							inventory === null ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "ps-note",
								children: "宿主级提示清单会随全量目录一起加载。"
							}) : null
						]
					})
				] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ps-panel",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ps-section-head",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
								className: "ps-section-title",
								children: "插件组合 JSON"
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
								className: "ps-section-desc",
								children: [
									"直接编辑完整的 ",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "plugins" }),
									" 行列表。支持 ",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "{\"__jsExpr\": \"...\"}" }),
									" 形式的条件表达式。应用后会回到可视化编辑器；保存前还可以继续修改。逐工具屏蔽列表不在这个 JSON 中，保存时会作为独立的 ",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "preset-console-tool-filter" }),
									" 行自动生成。"
								]
							})]
						}),
						jsonError === null ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
							tone: "error",
							children: jsonError
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("textarea", {
							className: "ps-json",
							value: jsonText,
							onChange: (event) => {
								setJsonText(event.target.value);
							},
							spellCheck: false
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "ps-json-actions",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "ps-button ps-button-outline",
								onClick: () => {
									const parsed = applyJson();
									if (parsed !== null) {
										setJsonText(JSON.stringify(parsed, null, 2));
										setJsonError(null);
									}
								},
								children: "应用 JSON"
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "ps-button",
								onClick: openVisualTab,
								children: "应用并回到可视化"
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "ps-actions",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "ps-button ps-button-primary",
						onClick: () => {
							saveDraft();
						},
						disabled: saving || writesBlocked,
						children: saving ? "保存中…" : "保存"
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "ps-button ps-button-danger",
						onClick: () => {
							deleteDraft();
						},
						disabled: saving,
						children: isNew ? "放弃" : "删除"
					})]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: "ps-note",
					children: "只有新会话会采用保存后的版本；已经开始或已有回合的会话保持原组合。当前已有会话的预设选择不会自动改变。"
				})
			] }) : null
		]
	});
}
const inject = ["slots"];
/** Register the settings section and its scoped styles. */
function apply(ctx) {
	ctx.effect(() => {
		const style = document.createElement("style");
		style.dataset.plugin = "dsh-preset-console";
		style.textContent = STYLE;
		document.head.appendChild(style);
		return () => {
			style.remove();
		};
	}, "preset-console: styles");
	ctx.effect(() => ctx.slots.inject("settings.section", () => ctx.slots.register({
		name: "settings.section",
		id: "agent-presets-manual",
		order: 21,
		label: "手动创建预设"
	}, PresetConsoleSection)), "preset-console: settings section");
}
//#endregion
exports.apply = apply;
exports.inject = inject;


return module.exports;
} });
