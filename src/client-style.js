/** Browser styles for the preset console settings section. */
export const STYLE = `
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
`
