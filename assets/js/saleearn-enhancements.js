/* Sale Earn product-description WYSIWYG editor and role-aware guided tours.
 * This file only enhances the existing frontend; it does not change database schemas.
 */
(function () {
  'use strict';

  const css = `
  #pfDesc.se-desc-source{position:absolute!important;width:1px!important;height:1px!important;padding:0!important;margin:-1px!important;overflow:hidden!important;clip:rect(0,0,0,0)!important;white-space:nowrap!important;border:0!important;opacity:0!important;pointer-events:none!important}
  .se-desc-toolbar{display:flex;align-items:center;flex-wrap:wrap;gap:8px;padding:10px;border:1px solid #e6e5e3;border-radius:14px;background:#f9f8f7;margin:10px 0 8px}
  .se-desc-toolbar .btn{min-width:44px;min-height:44px;padding:8px 12px;border:1px solid #e3e4e8!important;background:#fff!important;color:#2c2c2b!important;border-radius:10px!important;box-shadow:none!important}
  .se-desc-toolbar .btn:hover,.se-desc-toolbar .btn[aria-pressed="true"]{border-color:#6257e8!important;background:#f2f0ff!important;color:#4538c9!important}
  .se-desc-toolbar .btn:disabled{opacity:.45;cursor:not-allowed}
  .se-desc-toolbar .se-desc-font-control,.se-desc-toolbar .se-desc-case-control{display:flex;flex-direction:column;gap:3px;min-width:150px;font-size:11px;font-weight:700;color:#555b68}
  .se-desc-toolbar .se-desc-font-control select,.se-desc-toolbar .se-desc-case-control select{height:38px;min-width:150px;border:1px solid #dedfe5;border-radius:9px;background:#fff;padding:0 10px;color:#2c2c2b;font:inherit}
  .se-desc-toolbar .se-desc-case-control select{height:38px;min-width:150px;border:1px solid #dedfe5;border-radius:9px;background:#fff;padding:0 10px;color:#2c2c2b;font:inherit}
  .se-desc-toolbar .se-desc-divider{height:30px;border-left:1px solid #dedfe5;margin:0 2px}
  [data-se-desc-live="true"]{box-sizing:border-box;min-height:260px;max-height:min(460px,52vh);overflow:auto;overflow-x:hidden;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;scrollbar-width:thin;scrollbar-color:#8f89db #f0eff6;resize:vertical;padding:18px 20px;border:1px solid #d9dce5;border-radius:15px;background:#fff;color:#2c2c2b;font:16px/1.65 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;overflow-wrap:anywhere;word-break:normal;outline:none;transition:border-color .16s,box-shadow .16s}
  [data-se-desc-live="true"]::-webkit-scrollbar,.se-help-chat-messages::-webkit-scrollbar,.se-tour-copy::-webkit-scrollbar{width:9px}
  [data-se-desc-live="true"]::-webkit-scrollbar-track,.se-help-chat-messages::-webkit-scrollbar-track,.se-tour-copy::-webkit-scrollbar-track{background:transparent}
  [data-se-desc-live="true"]::-webkit-scrollbar-thumb,.se-help-chat-messages::-webkit-scrollbar-thumb,.se-tour-copy::-webkit-scrollbar-thumb{border:2px solid transparent;border-radius:99px;background:#a9a5d5;background-clip:padding-box}
  [data-se-desc-live="true"].se-desc-scrollable{overflow-y:scroll;scrollbar-gutter:stable;scrollbar-color:#8279d3 #efedf5}
  [data-se-desc-live="true"].se-desc-scrollable::-webkit-scrollbar-track{background:#efedf5;border-radius:99px}
  [data-se-desc-live="true"].se-desc-scrollable::-webkit-scrollbar-thumb{border:2px solid #efedf5;background:#8f87d3}
  [data-se-desc-live="true"]:hover{border-color:#c3bfdc}
  [data-se-desc-live="true"]:focus{border-color:#6559e8;box-shadow:0 0 0 3px rgba(101,89,232,.14)}
  [data-se-desc-live="true"] p{margin:0 0 12px}
  [data-se-desc-live="true"] p:last-child{margin-bottom:0}
  [data-se-desc-live="true"] h2,[data-se-desc-live="true"] h3,[data-se-desc-live="true"] h4{margin:12px 0 8px;line-height:1.3}
  [data-se-desc-live="true"] ul,[data-se-desc-live="true"] ol{padding-left:24px;margin:8px 0 14px}
  [data-se-desc-live="true"] a{color:#4d45c6;text-decoration:underline;text-underline-offset:2px}
  [data-se-desc-live="true"] img{max-width:100%;height:auto;border-radius:10px}
  .se-desc-live-note{display:flex;align-items:center;gap:8px;margin:10px 0 8px;color:#626777;font-size:13px;line-height:1.5}
  .se-desc-live-note .se-live-dot{width:8px;height:8px;border-radius:50%;background:#46a171;box-shadow:0 0 0 3px #e8f1ec;flex:none}
  .se-tour-help{position:fixed;left:18px;bottom:18px;z-index:9990;display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:46px;padding:0 16px;border:1px solid #e4e3ef;border-radius:14px;background:#fff;color:#292840;font:700 14px/1 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;box-shadow:0 8px 24px rgba(26,27,47,.12);cursor:pointer;transition:background .16s,border-color .16s,box-shadow .16s}
  .se-tour-help:hover{border-color:#6d61e8;background:#f8f7ff;box-shadow:0 10px 28px rgba(26,27,47,.16)}
  .se-tour-help:focus-visible{outline:3px solid #aaa4ff;outline-offset:3px}
  .se-tour-help svg{width:19px;height:19px;flex:none;stroke:#5549d8;stroke-width:2;fill:none}

  .se-estimator{box-sizing:border-box;width:100%;max-width:360px;border:1px solid #e3e5ee;border-radius:18px;padding:16px;background:#fff;color:#1d2644;box-shadow:0 8px 24px #17203d0d;font:14px/1.4 system-ui,sans-serif}
  .se-estimator *{box-sizing:border-box}.se-estimator h3{margin:0 0 4px;font-size:17px;color:#17203d}.se-estimator p{margin:0 0 12px;font-size:12px;color:#626d80}.se-estimator label{display:block;font-size:12px;font-weight:700;margin:8px 0}.se-estimator input{display:block;width:100%;margin-top:4px;padding:8px 10px;border:1px solid #d7dbe6;border-radius:8px;background:white;color:#151d35;font:inherit}.se-estimator output{display:block;background:#182342;color:white;border-radius:11px;margin-top:12px;padding:12px;white-space:pre-line;font-size:13px}.se-estimator .se-est-note{font-size:11px;color:#626d80;margin:8px 0 0}.se-estimator-wrap{display:flex;justify-content:flex-end;margin:0 0 16px}.se-help-message.has-estimator{width:100%;max-width:100%;padding:0;background:transparent;border:0}.se-help-message.has-estimator .se-estimator{box-shadow:none}.se-estimator input:focus{outline:2px solid #6257e8;outline-offset:1px}
  .se-calc-row{display:flex;align-items:end;gap:10px;margin-top:9px}.se-calc-row label{flex:1;min-width:0;margin:0}.se-calc-row input[type=range]{width:100%;padding:0;border:0;accent-color:#5b50dc;height:20px;margin:5px 0}.se-calc-type{display:flex;align-items:center;gap:4px;width:48%}.se-calc-type input{min-width:0;margin:0}.se-calc-type button{flex:none;border:1px solid #d8d4ff;border-radius:8px;padding:8px;color:#4538c9;background:#f5f3ff;cursor:pointer;font:700 12px system-ui}
  .se-help-backdrop{position:fixed;inset:0;z-index:2147482000;background:rgba(15,18,35,.3);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);animation:seHelpBackdropIn .14s ease-out both}
  html.se-help-open,html.se-help-open body{overflow:hidden}
  .se-help-open .se-tour-help{visibility:hidden}
  .se-editor-focused .se-tour-help{visibility:hidden}
  .se-tour-help-menu{position:fixed;left:18px;bottom:74px;z-index:2147482010;width:min(410px,calc(100vw - 28px));padding:16px;border:1px solid #e8e7ef;border-radius:16px;background:#fff;color:#292840;box-shadow:0 18px 48px rgba(20,22,40,.2);font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
  .se-tour-help-menu.se-help-chat{display:flex;flex-direction:column;height:min(620px,calc(100dvh - 95px));padding:0;overflow:hidden;animation:seHelpChatIn .16s ease-out both}
  .se-help-chat-header{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:13px 15px;border-bottom:1px solid #ebeaf1;background:#fff}
  .se-help-chat-heading{min-width:0}
  .se-help-chat-heading h2{margin:0;font-size:16px;line-height:1.25}
  .se-help-chat-heading p{margin:3px 0 0;color:#717789;font-size:11px;line-height:1.35}
  .se-tour-help-menu .se-menu-close{flex:none;width:38px;height:38px;border:0;border-radius:10px;background:#f4f3f8;color:#3d3d49;font-size:21px;cursor:pointer}
  .se-help-chat-messages{display:flex;flex:1;min-height:0;flex-direction:column;gap:9px;overflow:auto;padding:13px;background:#fafaff;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;scrollbar-width:thin;scrollbar-color:#c8c5e5 transparent}
  .se-help-message{flex:0 0 auto;max-width:90%;padding:10px 12px;border:1px solid #e8e8f0;border-radius:14px;background:#fff;color:#424a5e;font-size:13px;line-height:1.5;white-space:pre-line;overflow-wrap:anywhere}

  .se-help-message.has-products{width:100%;max-width:100%;background:transparent;border:0;padding:0}
  .se-help-result-intro{padding:10px 12px;background:#fff;border:1px solid #e8e8f0;border-radius:12px;color:#424a5e}
  .se-help-product-list{display:grid;gap:8px;margin-top:8px}
  .se-help-product{display:flex;gap:10px;width:100%;text-align:left;padding:8px;border:1px solid #e5e4f0;border-radius:12px;background:#fff;color:#1f2433;cursor:pointer;font:inherit;white-space:normal}
  .se-help-product:hover,.se-help-product:focus-visible{border-color:#665ae4;outline-offset:2px;background:#faf9ff}
  .se-help-product-image{flex:none;width:72px;height:72px;border-radius:8px;background:#f0eff9;object-fit:cover}
  .se-help-product-placeholder{display:grid;place-items:center;color:#6d648f;font-size:12px;font-weight:700}
  .se-help-product-info{min-width:0;display:flex;flex-direction:column;justify-content:center;gap:4px}
  .se-help-product-title{font-size:13px;line-height:1.3;font-weight:750;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
  .se-help-product-meta{font-size:12px;color:#5c6280;line-height:1.3}.se-help-product-price{font-size:13px;color:#4d40ce;font-weight:800}
  .se-help-message.assistant{align-self:flex-start;border-top-left-radius:5px}
  .se-help-message.user{align-self:flex-end;border-color:#574bdd;background:#574bdd;color:#fff;border-top-right-radius:5px}
  .se-help-message-action{display:block;min-height:38px;margin-top:9px;padding:8px 10px;border:1px solid #d8d4ff;border-radius:9px;background:#f5f3ff;color:#493fd0;font:700 12px/1.25 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;cursor:pointer}
  .se-help-chat-prompts{display:flex;gap:6px;overflow-x:auto;padding:0 12px 10px;background:#fff;scrollbar-width:thin}
  .se-help-chat-prompts button,.se-tour-help-menu.se-help-chat button[data-guide]{flex:none;min-height:34px;padding:7px 10px;border:1px solid #e4e3ef;border-radius:999px;background:#fff;color:#4a4e61;font:650 11px/1.25 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;white-space:nowrap;cursor:pointer}
  .se-help-chat-prompts button:hover,.se-tour-help-menu.se-help-chat button[data-guide]:hover{border-color:#6d61e8;background:#f7f6ff}
  .se-help-chat-guides{display:flex;flex-wrap:wrap;gap:6px;padding:0 12px 10px;background:#fff}
  .se-tour-help-menu.se-help-chat button[data-guide]{min-height:32px;margin:0}
  .se-help-chat-form{display:flex;gap:8px;padding:10px 12px;border-top:1px solid #ebeaf1;background:#fff}
  .se-help-chat-form input{flex:1;min-width:0;height:42px;padding:0 12px;border:1px solid #dfe1e9;border-radius:11px;background:#fff;color:#292840;font:13px system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;outline:none}
  .se-help-chat-form input:focus{border-color:#6458e8;box-shadow:0 0 0 3px rgba(100,88,232,.14)}
  .se-help-chat-form button{min-width:58px;height:42px;padding:0 12px;border:0;border-radius:11px;background:#5549dc;color:#fff;font:700 13px system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;cursor:pointer}
  .se-help-chat-form button:hover{background:#4337c8}
  @keyframes seHelpChatIn{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}
  @keyframes seHelpBackdropIn{from{opacity:0}to{opacity:1}}
  .se-tour-layer{position:fixed;inset:0;z-index:2147483000;pointer-events:none;font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#1f2433}
  .se-tour-scroll-reset,.se-tour-scroll-reset *{scroll-behavior:auto!important}
  .se-tour-shade{position:fixed;inset:0;z-index:1;pointer-events:none;overflow:hidden;contain:layout paint}
  .se-tour-shade span{position:absolute;display:block;background:rgba(12,16,32,.56);pointer-events:none}
  .se-tour-outline{position:fixed;z-index:2;pointer-events:none;border:2px solid #6257e8;border-radius:12px;box-sizing:border-box;box-shadow:0 0 0 2px rgba(98,87,232,.18)}
  .se-tour-card{position:fixed;z-index:3;pointer-events:auto;box-sizing:border-box;width:min(380px,calc(100vw - 28px));max-height:min(82vh,620px);overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;padding:18px 20px 16px;border:1px solid rgba(255,255,255,.78);border-radius:18px;background:#fff;box-shadow:0 22px 65px rgba(7,10,26,.28);white-space:normal;overflow-wrap:anywhere;animation:seTourIn .18s ease-out}
  .se-tour-card h2{margin:7px 0 8px;font-size:20px;line-height:1.28;letter-spacing:-.02em;color:#202437}
  .se-tour-step-content{animation:seTourStepIn .16s ease-out both}
  .se-tour-meta{display:flex;align-items:center;justify-content:space-between;gap:8px;color:#5549d8;font-size:11px;font-weight:850;letter-spacing:.12em;text-transform:uppercase}
  .se-tour-copy{max-height:calc(82vh - 180px);overflow:auto;margin:0;color:#50586b;font-size:15px;line-height:1.55;white-space:normal;overflow-wrap:anywhere}
  .se-tour-progress{display:flex;gap:6px;margin:14px 0 13px}
  .se-tour-progress span{height:4px;flex:1;border-radius:9px;background:#e9eaf0}
  .se-tour-progress span.active{background:#5d52df}
  .se-tour-actions{display:flex;align-items:center;gap:8px;min-height:44px}
  .se-tour-actions .spacer{flex:1}
  .se-tour-actions button,.se-tour-confirm-actions button{min-height:44px;padding:0 14px;border:1px solid #e0e2e9;border-radius:10px;background:#fff;color:#394158;font:700 14px/1 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;cursor:pointer}
  .se-tour-actions button:hover,.se-tour-confirm-actions button:hover{border-color:#8178e7;background:#f7f6ff}
  .se-tour-actions button:focus-visible,.se-tour-confirm-actions button:focus-visible{outline:3px solid #aaa4ff;outline-offset:2px}
  .se-tour-actions .primary,.se-tour-confirm-actions .primary{border-color:#574bdd;background:#574bdd;color:#fff;box-shadow:0 3px 0 rgba(87,75,221,.17)}
  .se-tour-actions .primary:hover,.se-tour-confirm-actions .primary:hover{background:#4538c9;color:#fff}
  .se-tour-actions .skip{margin-right:auto;color:#5d667a}
  .se-tour-arrow{position:absolute;top:-10px;left:var(--se-arrow-x,50%);width:18px;height:12px;transform:translateX(-50%);background:#574bdd;clip-path:polygon(50% 0,0 100%,100% 100%)}
  .se-tour-card.is-above .se-tour-arrow{top:auto;bottom:-10px;transform:translateX(-50%);clip-path:polygon(0 0,100% 0,50% 100%)}
  .se-tour-card.is-remote .se-tour-arrow{display:none}
  .se-tour-dialog{position:fixed;z-index:3;left:50%;top:50%;transform:translate(-50%,-50%);width:min(420px,calc(100vw - 28px));padding:22px;border:1px solid #ebeaf2;border-radius:18px;background:#fff;box-shadow:0 24px 70px rgba(7,10,26,.35);pointer-events:auto;animation:seTourIn .18s ease-out}
  .se-tour-dialog h2{margin:0 0 8px;font-size:21px;line-height:1.3;color:#202437}
  .se-tour-dialog p{margin:0 0 18px;color:#555d70;font-size:15px;line-height:1.55}
  .se-tour-confirm-actions{display:flex;justify-content:flex-end;gap:9px;flex-wrap:wrap}
  .se-tour-dashboard-bell{display:inline-grid!important;place-items:center;width:44px;min-width:44px;height:44px;padding:0!important;position:relative}
  .se-tour-dashboard-bell svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
  @keyframes seTourIn{from{opacity:0}to{opacity:1}}
  @keyframes seTourStepIn{from{opacity:0;transform:translateY(3px)}to{opacity:1;transform:translateY(0)}}
  @media(max-width:767px){.se-tour-help{left:auto;right:14px;bottom:calc(86px + env(safe-area-inset-bottom,0px));z-index:2147481990;width:52px;height:52px;min-height:52px;padding:0;border-radius:50%}.se-tour-help span{display:none}.se-tour-help svg{width:22px;height:22px}.se-tour-help-menu.se-help-chat{left:12px;right:12px;top:auto;bottom:calc(12px + env(safe-area-inset-bottom,0px));width:auto;height:min(650px,calc(100dvh - 36px));max-height:calc(100dvh - 36px);border-radius:18px;box-shadow:0 22px 60px rgba(15,18,35,.3)}.se-help-chat-guides{flex-wrap:nowrap;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:thin}.se-help-chat-guides button{min-width:max-content}.se-help-backdrop{display:block}}
  @media(max-width:640px){.se-tour-card,.se-tour-step-content{animation:none!important}.se-tour-card{left:12px!important;right:12px!important;width:auto;max-height:min(70dvh,calc(100dvh - 24px));padding:16px 16px 14px}.se-tour-card h2{font-size:18px}.se-tour-copy{max-height:calc(70dvh - 150px);font-size:14px}.se-desc-toolbar{gap:6px;padding:8px}.se-desc-toolbar .se-desc-divider{display:none}.se-desc-toolbar .se-desc-case-control,.se-desc-toolbar .se-desc-font-control{min-width:132px;flex:1}.se-desc-toolbar .se-desc-case-control select,.se-desc-toolbar .se-desc-font-control select{min-width:0;width:100%}[data-se-desc-live="true"]{min-height:220px;max-height:min(360px,48dvh);padding:14px;font-size:16px}}
  @media(max-height:560px) and (max-width:767px){.se-tour-help-menu.se-help-chat{height:min(390px,calc(100dvh - 100px));bottom:calc(68px + env(safe-area-inset-bottom,0px))}.se-tour-help{bottom:calc(76px + env(safe-area-inset-bottom,0px))}}
  @media(prefers-reduced-motion:reduce){.se-tour-help,.se-tour-card,.se-tour-dialog,.se-tour-step-content,.se-help-backdrop,[data-se-desc-live="true"]{animation:none!important;transition:none!important}.se-tour-help:hover{transform:none}}
  `;
  const style = document.createElement('style');
  style.id = 'saleearn-enhancements-style';
  style.textContent = css;
  document.head.appendChild(style);

  /* Product description WYSIWYG editor */
  const editorStates = new WeakMap();
  const editorScrollObserver = typeof ResizeObserver === 'function'
    ? new ResizeObserver((entries) => entries.forEach((entry) => updateDescriptionScrollState(entry.target)))
    : null;
  const FONT_NAMES = ['Arial', 'Georgia', 'Verdana', 'Trebuchet MS', 'Times New Roman', 'Courier New'];
  const findSource = () => document.querySelector('#pfDesc');
  const findEditor = () => document.querySelector('[data-se-desc-live="true"]');
  const renderMarkdown = (value) => {
    try {
      if (typeof window.seRenderProductDescription === 'function') return window.seRenderProductDescription(value);
    } catch (error) { console.warn('Description preview could not render:', error); }
    return value ? `<p>${escapeHtml(value).replace(/\n/g, '<br>')}</p>` : '<p><br></p>';
  };
  const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
  function getStateForEditor(editor) { return editor ? editorStates.get(editor) : null; }
  function saveSelection(state) {
    const selection = window.getSelection();
    if (selection && selection.rangeCount && state.editor.contains(selection.anchorNode) && state.editor.contains(selection.focusNode)) {
      state.savedRange = selection.getRangeAt(0).cloneRange();
    }
  }
  function restoreSelection(state) {
    if (!state?.savedRange || !state.editor.isConnected) return false;
    try {
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(state.savedRange);
      return true;
    } catch { return false; }
  }
  function normalizeFont(value) {
    const raw = String(value || '').replace(/["']/g, '').split(',')[0].trim().toLowerCase();
    return FONT_NAMES.find((name) => name.toLowerCase() === raw) || '';
  }
  function inlineMarkdownFromNode(node) {
    if (node.nodeType === Node.TEXT_NODE) return node.nodeValue || '';
    if (node.nodeType !== Node.ELEMENT_NODE) return '';
    const el = node, tag = el.tagName.toLowerCase();
    if (tag === 'br') return '\n';
    if (tag === 'img') {
      const url = String(el.getAttribute('src') || '');
      if (!/^https:\/\//i.test(url)) return '';
      const alt = String(el.getAttribute('alt') || 'Description image').replace(/[\]\n]/g, ' ');
      const width = Math.max(80, Math.min(1600, Number(el.getAttribute('width') || 640)));
      const height = Math.max(80, Math.min(1200, Number(el.getAttribute('height') || 360)));
      return `![${alt}](${url}){width=${width} height=${height}}`;
    }
    if (['script', 'style', 'button', 'input', 'textarea'].includes(tag)) return '';
    let text = Array.from(el.childNodes).map(inlineMarkdownFromNode).join('');
    if (tag === 'strong' || tag === 'b') return text ? `**${text}**` : '';
    if (tag === 'em' || tag === 'i') return text ? `*${text}*` : '';
    if (tag === 'u') return text ? `__${text}__` : '';
    if (tag === 'code') return text ? `\`${text}\`` : '';
    if (tag === 'a') {
      const href = String(el.getAttribute('href') || '');
      return /^https:\/\//i.test(href) && text.trim() ? `[${text}](${href})` : text;
    }
    if (tag === 'font') {
      const family = normalizeFont(el.getAttribute('face'));
      return family && text ? `[[font=${family}]]${text}[[/font]]` : text;
    }
    if (tag === 'span') {
      const family = normalizeFont(el.style?.fontFamily || '');
      return family && text ? `[[font=${family}]]${text}[[/font]]` : text;
    }
    return text;
  }
  function blockMarkdown(node) {
    if (node.nodeType === Node.TEXT_NODE) return node.nodeValue || '';
    if (node.nodeType !== Node.ELEMENT_NODE) return '';
    const tag = node.tagName.toLowerCase();
    if (tag === 'ul' || tag === 'ol') {
      return Array.from(node.children).filter((x) => x.tagName === 'LI').map((li) => '- ' + inlineMarkdownFromNode(li).replace(/^\s+|\s+$/g, '')).join('\n');
    }
    if (tag === 'li') return '- ' + inlineMarkdownFromNode(node).trim();
    if (/^h[1-4]$/.test(tag)) {
      const level = tag === 'h2' ? '## ' : tag === 'h4' ? '### ' : '# ';
      return level + inlineMarkdownFromNode(node).trim();
    }
    if (tag === 'figure') {
      const image = node.querySelector('img');
      return image ? inlineMarkdownFromNode(image) : '';
    }
    if (tag === 'p') return inlineMarkdownFromNode(node).replace(/\n+$/g, '').trim();
    if (tag === 'br') return '';
    return Array.from(node.childNodes).map(blockMarkdown).join('\n');
  }
  function serializeEditor(editor) {
    return Array.from(editor.childNodes).map(blockMarkdown).filter((x) => x !== '').join('\n\n').replace(/\n{3,}/g, '\n\n').trim();
  }
  function updateToolbar(state) {
    const toolbar = state.field.querySelector('.se-desc-toolbar');
    if (!toolbar) return;
    for (const [action, command] of [['bold','bold'], ['italic','italic'], ['underline','underline']]) {
      const button = toolbar.querySelector(`[data-se-desc-action="${action}"]`);
      if (button) {
        let pressed = false;
        try { pressed = document.queryCommandState(command); } catch {}
        button.setAttribute('aria-pressed', String(pressed));
      }
    }
    const undo = toolbar.querySelector('[data-se-desc-history="undo"]');
    const redo = toolbar.querySelector('[data-se-desc-history="redo"]');
    if (undo) undo.disabled = !state.undo.length;
    if (redo) redo.disabled = !state.redo.length;
  }
  function updateDescriptionScrollState(editor) {
    if (!editor) return;
    editor.classList.toggle('se-desc-scrollable', editor.scrollHeight > editor.clientHeight + 2);
  }
  function syncSource(state) {
    const markdown = serializeEditor(state.editor);
    if (state.source.value !== markdown) {
      state.source.value = markdown;
      state.source.dispatchEvent(new Event('input', { bubbles: true }));
      state.source.dispatchEvent(new Event('change', { bubbles: true }));
    }
    try { window.seCaptureListingOptions?.(); } catch {}
    const preview = document.getElementById('seDescriptionPreview');
    if (preview && !preview.hidden) preview.innerHTML = renderMarkdown(markdown);
    updateToolbar(state);
    updateDescriptionScrollState(state.editor);
  }
  function recordBeforeEdit(state) {
    clearTimeout(state.historyTimer);
    const current = state.editor.innerHTML;
    if (current !== state.lastSnapshot) {
      state.undo.push(state.lastSnapshot);
      if (state.undo.length > 80) state.undo.shift();
      state.lastSnapshot = current;
    }
    state.undo.push(current);
    if (state.undo.length > 80) state.undo.shift();
    state.redo = [];
    updateToolbar(state);
  }
  function scheduleHistory(state) {
    clearTimeout(state.historyTimer);
    state.historyTimer = setTimeout(() => {
      const current = state.editor.innerHTML;
      if (current !== state.lastSnapshot) {
        state.undo.push(state.lastSnapshot);
        if (state.undo.length > 80) state.undo.shift();
        state.redo = [];
        state.lastSnapshot = current;
      }
      updateToolbar(state);
    }, 500);
  }
  function restoreHtml(state, html) {
    state.editor.innerHTML = html || '<p><br></p>';
    state.lastSnapshot = state.editor.innerHTML;
    state.savedRange = null;
    syncSource(state);
    state.editor.focus();
    updateToolbar(state);
  }
  function historyAction(state, direction) {
    clearTimeout(state.historyTimer);
    const current = state.editor.innerHTML;
    if (current !== state.lastSnapshot) {
      state.undo.push(state.lastSnapshot);
      if (state.undo.length > 80) state.undo.shift();
      state.lastSnapshot = current;
    }
    if (direction === 'undo') {
      if (!state.undo.length) return;
      state.redo.push(current);
      restoreHtml(state, state.undo.pop());
    } else {
      if (!state.redo.length) return;
      state.undo.push(current);
      restoreHtml(state, state.redo.pop());
    }
  }
  function transformText(value, mode) {
    const text = String(value || '');
    if (mode === 'upper') return text.toLocaleUpperCase();
    if (mode === 'lower') return text.toLocaleLowerCase();
    if (mode === 'capitalize') return text.toLocaleLowerCase().replace(/(^|[\s\-_\/])([\p{L}\p{N}])/gu, (_, separator, letter) => separator + letter.toLocaleUpperCase());
    if (mode === 'sentence') {
      let first = true;
      return text.toLocaleLowerCase().replace(/[\p{L}\p{N}]+/gu, (word) => {
        if (!first) return word;
        first = false;
        return word.charAt(0).toLocaleUpperCase() + word.slice(1);
      });
    }
    return text;
  }
  function applyCase(state, mode) {
    if (!mode) return;
    recordBeforeEdit(state);
    restoreSelection(state);
    state.editor.focus();
    const selection = window.getSelection();
    if (selection && selection.rangeCount && !selection.isCollapsed && state.editor.contains(selection.anchorNode) && state.editor.contains(selection.focusNode)) {
      const range = selection.getRangeAt(0);
      const fragment = range.extractContents();
      const walker = document.createTreeWalker(fragment, NodeFilter.SHOW_TEXT);
      const nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach((node) => { node.nodeValue = transformText(node.nodeValue, mode); });
      range.insertNode(fragment);
      selection.removeAllRanges();
      selection.addRange(range);
      state.savedRange = range.cloneRange();
    } else {
      const walker = document.createTreeWalker(state.editor, NodeFilter.SHOW_TEXT);
      const nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach((node) => { node.nodeValue = transformText(node.nodeValue, mode); });
    }
    state.lastSnapshot = state.editor.innerHTML;
    if (state.lastSnapshot === state.undo[state.undo.length - 1]) state.undo.pop();
    syncSource(state);
    updateToolbar(state);
  }
  function runCommand(state, action, fontChoice) {
    if (!state?.editor?.isConnected) return false;
    clearTimeout(state.historyTimer);
    restoreSelection(state);
    state.editor.focus();
    const selection = window.getSelection();
    const selected = !!(selection && selection.rangeCount && !selection.isCollapsed && state.editor.contains(selection.anchorNode) && state.editor.contains(selection.focusNode));
    if (action === 'font' && (!selected || (!FONT_NAMES.includes(String(fontChoice || '')) && fontChoice !== 'Default'))) {
      window.alert('Select text first to apply a font.'); return false;
    }
    let linkUrl = '', linkLabel = '';
    if (action === 'link') {
      let input = window.prompt('Paste a secure HTTPS link');
      if (!input) return false;
      try { const parsed = new URL(input); if (parsed.protocol !== 'https:') throw new Error(); linkUrl = parsed.href; }
      catch { window.alert('Please use a valid HTTPS link.'); return false; }
      if (!selected) { linkLabel = window.prompt('Link text', 'Open link') || ''; if (!linkLabel.trim()) return false; }
    }
    const before = state.editor.innerHTML;
    recordBeforeEdit(state);
    try {
      if (action === 'bold' || action === 'italic' || action === 'underline') document.execCommand(action, false, null);
      else if (action === 'list') document.execCommand('insertUnorderedList', false, null);
      else if (action === 'heading') {
        const node = selection?.anchorNode?.nodeType === 1 ? selection.anchorNode : selection?.anchorNode?.parentElement;
        const heading = node?.closest?.('h2,h3,h4');
        document.execCommand('formatBlock', false, heading ? 'p' : 'h3');
      } else if (action === 'font') {
        const family = String(fontChoice || '');
        if (!selected) { window.alert('Select text first to apply a font.'); return false; }
        if (family === 'Default') document.execCommand('removeFormat', false, null);
        else if (FONT_NAMES.includes(family)) document.execCommand('fontName', false, family);
      } else if (action === 'link') {
        if (!selected) {
          document.execCommand('insertText', false, linkLabel);
          document.execCommand('createLink', false, linkUrl);
        } else document.execCommand('createLink', false, linkUrl);
      } else return false;
    } catch (error) { console.warn('Description formatting failed:', error); }
    state.savedRange = null;
    state.lastSnapshot = state.editor.innerHTML;
    if (state.lastSnapshot === before && state.undo[state.undo.length - 1] === before) state.undo.pop();
    syncSource(state);
    updateToolbar(state);
    return true;
  }
  function addToolbarControls(field, state) {
    const toolbar = field.querySelector('.se-desc-toolbar');
    if (!toolbar || toolbar.dataset.seEnhanced === 'true') return;
    toolbar.dataset.seEnhanced = 'true';
    toolbar.querySelectorAll('[onclick*="seDescCommand"]').forEach((button) => {
      const match = button.getAttribute('onclick')?.match(/seDescCommand\('([^']+)'/);
      if (match) button.dataset.seDescAction = match[1];
    });
    const previewButton = toolbar.querySelector('[onclick*="seToggleDescriptionPreview"]');
    const insert = document.createElement('span');
    insert.className = 'se-desc-divider';
    insert.setAttribute('aria-hidden', 'true');
    toolbar.insertBefore(insert, previewButton || null);
    const makeButton = (label, title, action, text) => {
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'btn'; button.textContent = text;
      button.title = title; button.setAttribute('aria-label', label);
      button.dataset.seDescAction = action;
      button.addEventListener('mousedown', (event) => { saveSelection(state); event.preventDefault(); });
      button.addEventListener('click', () => action === 'undo' || action === 'redo' ? historyAction(state, action) : runCommand(state, action));
      return button;
    };
    const undo = makeButton('Undo', 'Undo last change (Ctrl/⌘+Z)', 'undo', 'Undo');
    undo.dataset.seDescHistory = 'undo';
    const redo = makeButton('Redo', 'Redo last undone change (Ctrl/⌘+Shift+Z)', 'redo', 'Redo');
    redo.dataset.seDescHistory = 'redo';
    toolbar.insertBefore(undo, insert);
    toolbar.insertBefore(redo, insert);
    const link = makeButton('Add link', 'Add an HTTPS link to selected text', 'link', 'Link');
    toolbar.insertBefore(link, previewButton || null);
    const label = document.createElement('label');
    label.className = 'se-desc-case-control';
    label.innerHTML = '<span>Text case</span><select aria-label="Change text case"><option value="">Choose case</option><option value="sentence">Sentence case</option><option value="capitalize">Capitalize Each Word</option><option value="upper">UPPERCASE</option><option value="lower">lowercase</option></select>';
    const select = label.querySelector('select');
    select.addEventListener('pointerdown', () => saveSelection(state));
    select.addEventListener('focus', () => saveSelection(state));
    select.addEventListener('change', () => { applyCase(state, select.value); select.value = ''; });
    toolbar.insertBefore(label, previewButton || null);
    const helper = field.querySelector('.se-desc-editor small');
    if (helper) helper.textContent = 'Edit directly in the live preview. Select text to format it; case changes apply to the selection or the full description.';
    const note = document.createElement('div');
    note.className = 'se-desc-live-note';
    note.innerHTML = '<span class="se-live-dot" aria-hidden="true"></span><span>Live formatting · Undo and redo supported</span>';
    const editor = state.editor;
    if (editor.parentNode) editor.parentNode.insertBefore(note, editor);
    updateToolbar(state);
  }
  function enhanceEditor(source) {
    if (!source || source.dataset.seWysiwygReady === 'true') return;
    const field = source.closest('.field') || source.parentElement;
    if (!field) return;
    const editor = document.createElement('div');
    editor.className = 'se-wysiwyg-surface se-description-text';
    editor.dataset.seDescLive = 'true';
    editor.contentEditable = 'true';
    editor.spellcheck = true;
    editor.setAttribute('role', 'textbox');
    editor.setAttribute('aria-multiline', 'true');
    editor.setAttribute('aria-label', 'Product description editor');
    editor.setAttribute('data-placeholder', 'Describe what buyers will receive, how it works, and what makes it useful…');
    editor.innerHTML = source.value.trim() ? renderMarkdown(source.value) : '<p><br></p>';
    source.classList.add('se-desc-source');
    source.setAttribute('aria-hidden', 'true');
    source.tabIndex = -1;
    source.dataset.seWysiwygReady = 'true';
    source.insertAdjacentElement('afterend', editor);
    const state = { source, field, editor, undo: [], redo: [], lastSnapshot: editor.innerHTML, savedRange: null, historyTimer: 0 };
    editorStates.set(editor, state);
    requestAnimationFrame(() => updateDescriptionScrollState(editor));
    editorScrollObserver?.observe(editor);
    if (field.dataset.seDescFocusHooks !== 'true') {
      field.dataset.seDescFocusHooks = 'true';
      field.addEventListener('focusin', () => document.documentElement.classList.add('se-editor-focused'));
      field.addEventListener('focusout', (event) => {
        if (event.relatedTarget && field.contains(event.relatedTarget)) return;
        setTimeout(() => {
          if (!field.contains(document.activeElement)) document.documentElement.classList.remove('se-editor-focused');
        }, 0);
      });
    }
    addToolbarControls(field, state);
    editor.addEventListener('input', () => {
      clearTimeout(state.historyTimer);
      syncSource(state);
      scheduleHistory(state);
    });
    editor.addEventListener('click', (event) => { if (event.target.closest('a')) event.preventDefault(); });
    editor.addEventListener('keyup', () => { saveSelection(state); updateToolbar(state); });
    editor.addEventListener('mouseup', () => { saveSelection(state); updateToolbar(state); });
    editor.addEventListener('focus', () => { saveSelection(state); updateToolbar(state); });
    editor.addEventListener('keydown', (event) => {
      const mod = event.ctrlKey || event.metaKey;
      if (mod && event.key.toLowerCase() === 'z') {
        event.preventDefault(); historyAction(state, event.shiftKey ? 'redo' : 'undo');
      } else if (mod && event.key.toLowerCase() === 'y') {
        event.preventDefault(); historyAction(state, 'redo');
      } else if (mod && ['b','i','u'].includes(event.key.toLowerCase())) {
        event.preventDefault(); runCommand(state, ({b:'bold',i:'italic',u:'underline'})[event.key.toLowerCase()]);
      }
    });
    editor.addEventListener('paste', (event) => {
      event.preventDefault();
      const text = (event.clipboardData || window.clipboardData)?.getData('text/plain') || '';
      document.execCommand('insertText', false, text);
      syncSource(state);
    });
  }
  const previousDescCommand = window.seDescCommand;
  window.seDescCommand = function (action, fontChoice) {
    const state = getStateForEditor(findEditor());
    if (!state) return previousDescCommand?.apply(this, arguments);
    return runCommand(state, action, fontChoice);
  };
  window.seDescRememberSelection = function () {
    const state = getStateForEditor(findEditor());
    if (state) saveSelection(state);
  };
  function enhanceEditors() { document.querySelectorAll('#pfDesc').forEach(enhanceEditor); }
  enhanceEditors();
  const editorObserver = new MutationObserver((records) => {
    for (const record of records) for (const node of record.addedNodes) {
      if (node.nodeType !== 1) continue;
      if (node.matches?.('#pfDesc')) enhanceEditor(node);
      node.querySelectorAll?.('#pfDesc').forEach(enhanceEditor);
    }
  });
  editorObserver.observe(document.body, { childList: true, subtree: true });

  /* Role-aware, first-visit guided tours */
  const STORAGE_PREFIX = 'saleearn-guided-tour-v3:';
  let activeTour = null;
  let overlay = null;
  let helpMenu = null;
  let helpBackdrop = null;
  let launchTimer = 0;
  const reduceMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  function appState() { try { if (typeof S !== 'undefined') return S; } catch {} return window.S || {}; }
  function currentUser() { return appState()?.currentUser || null; }
  function hasSignedInAccount() {
    const user = currentUser();
    return !!user && !!(user.authId || user.id || user.userId || user.email);
  }
  function currentRoute() {
    try { if (typeof window.routeNow === 'function') return String(window.routeNow() || 'home').split('?')[0]; } catch {}
    return String(location.hash || '#home').replace(/^#/, '').split('?')[0] || 'home';
  }
  function currentRole() {
    const user = currentUser();
    const role = String(user?.role || user?.userRole || user?.accountType || '').toLowerCase();
    try { if (user?.isAdmin || role === 'admin' || (typeof isAdmin === 'function' && isAdmin())) return 'admin'; } catch {}
    if (user?.isSeller || role === 'seller' || user?.sellerId || currentRoute().startsWith('dashboard/')) return 'seller';
    return 'buyer';
  }
  function identity() {
    const user = currentUser();
    return String(user?.id || user?.authId || user?.email || 'guest').toLowerCase().replace(/[^a-z0-9@._-]/g, '_');
  }
  function progress() {
    try { return JSON.parse(localStorage.getItem(STORAGE_PREFIX + identity()) || '{}') || {}; }
    catch { return {}; }
  }
  function saveStatus(key, status) {
    const data = progress();
    data[key] = { status, updatedAt: new Date().toISOString() };
    try { localStorage.setItem(STORAGE_PREFIX + identity(), JSON.stringify(data)); }
    catch (error) { console.warn('Guided tour progress could not be saved locally:', error); }
  }
  function isDone(key) { return ['completed','skipped'].includes(progress()[key]?.status); }
  function routeMatches(route) { return currentRoute() === route; }
  function goTo(route) {
    try { if (typeof window.go === 'function') window.go(route); else if (typeof go === 'function') go(route); }
    catch (error) { console.warn('Tutorial could not open route:', route, error); }
  }
  function selectorList(selector) { return Array.isArray(selector) ? selector : [selector]; }
  function visibleElement(element) {
    if (!element || !element.isConnected) return false;
    const style = getComputedStyle(element), rect = element.getBoundingClientRect();
    return style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 1 && rect.height > 1;
  }
  function findTarget(selector) {
    if (typeof selector === 'function') {
      try { return findTarget(selector()); } catch { return null; }
    }
    for (const query of selectorList(selector)) {
      if (!query) continue;
      if (query && typeof query === 'object' && query.nodeType === 1) {
        if (visibleElement(query)) return query;
        continue;
      }
      try {
        for (const el of document.querySelectorAll(query)) if (visibleElement(el)) return el;
      } catch {}
    }
    return null;
  }
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  let tourLayoutFrame = 0;
  function scheduleTourLayout() {
    if (!activeTour || !overlay?.isConnected || tourLayoutFrame) return;
    tourLayoutFrame = requestAnimationFrame(() => {
      tourLayoutFrame = 0;
      updateTourLayout();
    });
  }
  async function waitForTarget(step, tourRef) {
    for (let i = 0; i < 12; i++) {
      if (activeTour !== tourRef) return null;
      const target = findTarget(step.selector);
      if (target) return target;
      await sleep(50);
    }
    return null;
  }
  function bellSelectors() { return ['.dash-top .se-tour-dashboard-bell', '.topbar .se-notif-bell:not(.mobile-account)', '.mobile-account.se-notif-bell', '.se-notif-bell']; }
  function addDashboardTools() {
    if (!currentUser()) return;
    if (currentRoute() === 'dashboard/payouts' && currentUser()?.sellerId) {
      document.querySelectorAll('.dashboard-shell .dash-top').forEach((top) => {
        let actions = top.querySelector(':scope > div');
        if (!actions) { actions = document.createElement('div'); actions.style.cssText = 'display:flex;align-items:center;gap:8px;flex-wrap:wrap'; top.appendChild(actions); }
        if (!actions.querySelector('.se-income-calc-trigger')) {
          const button = document.createElement('button');
          button.type = 'button'; button.className = 'btn se-income-calc-trigger';
          button.setAttribute('aria-haspopup', 'dialog');
          button.innerHTML = '<span aria-hidden="true">▤</span><span>Income calculator</span>';
          button.addEventListener('click', () => openIncomeCalculator(button));
          actions.prepend(button);
        }
      });
    }
    document.querySelectorAll('.dashboard-shell .dash-top').forEach((top) => {
      let actions = top.querySelector(':scope > div');
      if (!actions) { actions = document.createElement('div'); actions.style.cssText = 'display:flex;align-items:center;gap:8px'; top.appendChild(actions); }
      if (!actions.querySelector('.se-tour-dashboard-bell')) {
        const bell = document.createElement('button');
        bell.type = 'button'; bell.className = 'btn se-notif-bell se-tour-dashboard-bell';
        bell.setAttribute('aria-label', 'Notifications'); bell.title = 'Notifications';
        bell.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></svg>';
        bell.addEventListener('click', () => { try { window.openSENotifications?.(); } catch {} });
        actions.prepend(bell);
      }
    });
  }
  function addHelpButton() {
    if (document.querySelector('.se-tour-help')) return;
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'se-tour-help'; button.setAttribute('aria-label', 'Open SaleEarn help chat'); button.setAttribute('aria-expanded', 'false'); button.title = 'Ask SaleEarn';
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H7l-3.5 2v-5.2A7.5 7.5 0 1 1 20 11.5Z"></path><path d="M8 11h.01M12 11h.01M16 11h.01"></path></svg><span>Ask SaleEarn</span>';
    button.addEventListener('click', openHelpMenu);
    document.body.appendChild(button);
  }
  const guides = {
    welcome: {
      key: 'welcome', label: 'Welcome tour', title: 'Welcome to Sale Earn',
      steps: [
        { selector: ['.hero h1', '.page h1', '#app h1'], title: 'Your marketplace home', text: 'Start here to explore digital products, find creators, and learn how Sale Earn works.' },
        { selector: ['.topbar .nav-actions button[onclick*="go(\\\'market\\\')"]', '.topbar .nav-actions button[onclick*="market"]', '.mobile-search'], title: 'Explore the marketplace', text: 'Browse categories, search for products, and open a listing to review its details before buying.' },
        { selector: bellSelectors, title: 'Notifications bell', text: 'The bell shows important updates about orders, payments, products, followers, and offers. It is the real notifications control—not a placeholder.' },
        { selector: ['.topbar .nav-actions button[onclick*="go(\\\'account\\\')"]', '.mobile-account:not(.se-notif-bell)', '.topbar .nav-actions button[onclick*="account"]'], title: 'Your account', text: 'Manage your profile, purchases, saved items, and help options here. Open Ask SaleEarn any time to replay this tour.' }
      ]
    },
    sellerDashboard: {
      key: 'seller-dashboard', label: 'Seller dashboard', title: 'Seller workspace overview',
      steps: [
        { route: 'dashboard/overview', selector: ['.dash-top h1', '.dash-content .metric-grid'], title: 'Seller overview', text: 'This is your seller home. Check your key sales figures, recent orders, and shortcuts here. Use the left menu to manage your store.' },
        { route: 'dashboard/overview', selector: ['.metric-grid', '.se-overview-row'], title: 'Sales and payout totals', text: 'These cards summarize total sales, what you may receive, amounts already received, and order counts. Open Payouts to review the detailed balance and history.' },
        { route: 'dashboard/overview', selector: ['.dash-content .chart', '.se-overview-row .chart'], title: 'Recent sales chart', text: 'The chart gives a quick view of sales over the last seven days. Use it to spot recent changes, then check individual orders for details.' },
        { route: 'dashboard/overview', selector: ['.se-recent-orders', '.dash-content .dash-card:has(.section-head)'], title: 'Recent orders', text: 'Review the newest order records and their statuses here. Open My Orders for the full list and individual order details.' },
        { route: 'dashboard/overview', selector: ['.dash-top .se-add-product', '.power-grid .power:nth-child(1)', '.se-quick-actions button:nth-of-type(1)'], title: 'Add a product', text: 'Start a new digital-product listing here. Add accurate product details, a working delivery link, and pricing before publishing.' },
        { route: 'dashboard/overview', selector: bellSelectors, title: 'Notifications', text: 'Use the bell for important order, payment, product, follower, and offer updates.' },
        { route: 'dashboard/overview', selector: '.dash-side .dash-link[onclick*="dashboard/products"]', title: 'My Products', text: 'Use this menu to create, review, or update your listings. Nearby links open your orders, payouts, and other seller tools.', openSellerNav: true },
        { route: 'dashboard/overview', selector: '.dash-side .dash-link[onclick*="dashboard/orders"]', title: 'Orders and payouts', text: 'My Orders shows purchase records and statuses. Choose Payouts in the same menu to check balances and payout history.', openSellerNav: true },
        { route: 'dashboard/overview', selector: ['.dash-side .dash-link[onclick*="dashboard/settings"]', '.dash-side .dash-link[onclick*="dashboard/subscription"]'], title: 'Store tools and plan', text: 'Store Settings, Subscription, ads, followers, and referral tools are in this menu. Review details there before changing account or plan settings.', openSellerNav: true }
      ]
    },
    productListing: {
      key: 'product-listing', label: 'Product listing guide', title: 'List your first product',
      steps: [
        { route: 'dashboard/add', selector: '#pfTitle', title: 'Product title', text: 'Write the exact product name buyers will recognize. Keep it specific, accurate, and easy to scan; the title appears on product cards and listing details.' },
        { route: 'dashboard/add', selector: ['#pfCategory', '#tagInput'], title: 'Category and keywords', text: 'Choose the category that best matches your product, then add a few accurate search terms. Avoid unrelated or repeated keywords.' },
        { route: 'dashboard/add', selector: '[data-se-desc-live="true"]', title: 'Live product description editor', text: 'Write in the large editor and style the result directly—no formatting commands are shown. Select text to bold, italicize, underline, add headings or lists; Undo and Redo help recover changes.' },
        { route: 'dashboard/add', selector: '#pfRights', title: 'Rights and permission confirmation', text: 'Check this only if you have the right or permission to sell or distribute every included item. Do not list unauthorized, misleading, or prohibited content.' },
        { route: 'dashboard/add2', selector: '.dash-form input[type="file"]', title: 'Product image', text: 'Choose a clear image that represents the product. The form limits the accepted image formats and file size; check the preview before continuing.' },
        { route: 'dashboard/add2', selector: ['#pfCount', '#pfSizeValue', '#fileLinksWrap'], title: 'Files and delivery links', text: 'Set the file count and total size, then add a clear title and secure working link for every file. Make sure buyers can access the correct downloads.' },
        { route: 'dashboard/add2', selector: '.dash-form .modal-footer .btn.primary', title: 'Check and continue', text: 'Before continuing, confirm the image, file count, size, and delivery links. You can go back to correct product details.' },
        { route: 'dashboard/add3', selector: ['#pfPrice', '#pfOld'], title: 'Set your price', text: 'Enter the current buyer price and, if showing a discount, the genuine regular price. Check the amount and currency before continuing.' },
        { route: 'dashboard/add3', selector: '.dash-form .modal-footer .btn.primary', title: 'Review and publish', text: 'Review the product information, delivery links, and price before publishing. Use Save as Draft if you are not ready to make the listing available.' }
      ]
    }
  };
  function routePageKey(route, role) {
    const normalized = route.replace(/^product\/[^/]+/, 'product/:id').replace(/^seller\/[^/]+/, 'seller/:id').replace(/^admin\/(seller|user)\/[^/]+/, 'admin/$1/:id');
    return `page:${role}:${normalized}`;
  }
  function currentPageTitle() {
    const selectors = ['.dash-top h1', '#app main h1', '#app .page h1', '#app h1', '.dash-content h2', '#app main h2'];
    const heading = selectors.map((selector) => findTarget(selector)).find(Boolean);
    return heading?.textContent?.trim() || currentRoute().split('/').pop().replace(/[-_]/g, ' ').replace(/\b\w/g, (x) => x.toUpperCase()) || 'This page';
  }
  function tourLabel(element) {
    if (!element) return '';
    const field = element.closest('.field,.form-group,.input-group');
    const linkedLabel = element.labels?.[0]?.textContent;
    const label = linkedLabel || field?.querySelector('label')?.textContent || element.getAttribute('aria-label') || element.getAttribute('title') || element.getAttribute('placeholder') || element.innerText || element.value || '';
    return String(label).replace(/\s+/g, ' ').replace(/[＋↗→←▣◈♙⚙⚠⌘⌁▦▤₹✓◷]/g, '').trim().slice(0, 72);
  }
  function tourSection(element, root) {
    const section = element.closest('.dash-card,.admin-card,.setting-card,.account-panel,.profile-card,.dash-form,.section,.section-card,.field');
    const heading = section?.querySelector('h2,h3,h4') || element.closest('section')?.querySelector('h2,h3,h4');
    return heading && root.contains(heading) ? heading.textContent.replace(/\s+/g, ' ').trim().slice(0, 64) : '';
  }
  function controlGuideText(element, label, pageTitle) {
    const tag = element.tagName.toLowerCase();
    const type = String(element.type || '').toLowerCase();
    const section = tourSection(element, element.closest('.dash-content,.admin-content,#app') || document);
    const context = section ? ` In ${section},` : '';
    if (type === 'checkbox' || element.getAttribute('role') === 'checkbox') return `This option is “${label}”. Read the full statement beside it and select it only when it accurately applies. A checked box may confirm a setting or permission.`;
    if (type === 'file') return `Use “${label}” to choose a file for ${pageTitle}.${context} Check the accepted format and size shown on the page, then confirm the preview before continuing.`;
    if (tag === 'select') return `“${label}” is a choice on ${pageTitle}.${context} Open the menu, compare the available options, and select the one that matches your needs.`;
    if (tag === 'input' || tag === 'textarea') return `“${label}” is an information field on ${pageTitle}.${context} Enter a clear, accurate value and read any helper text beside it. Avoid adding information that does not belong in this field.`;
    const onclick = element.getAttribute('onclick') || '';
    const route = onclick.match(/(?:go|navigateTo)\s*\(\s*['"]([^'"]+)/i)?.[1] || '';
    const navInfo = {
      home: 'Returns to the marketplace home page.',
      'dashboard/products': 'Opens product management so you can review or update listings.',
      'dashboard/orders': 'Opens order records and their statuses.',
      'dashboard/payouts': 'Opens payout balances and payout history.',
      'dashboard/partner': 'Opens partner-earnings information.',
      'dashboard/subscription': 'Opens seller plan details and limits.',
      'dashboard/ads': 'Opens the seller advertising tools.',
      'dashboard/followers': 'Opens the seller follower information.',
      'dashboard/referral': 'Opens referral program details.',
      'dashboard/settings': 'Opens store profile and preferences.',
      'dashboard/warnings': 'Opens notices that may need seller attention.'
    }[route];
    if (navInfo) return `“${label}” is a navigation option.${context} ${navInfo} Review the destination page before making changes.`;
    const action = tag === 'a' ? 'link' : 'button';
    return `“${label}” is an available ${action} on ${pageTitle}.${context} Read the nearby section and any confirmation before continuing; the action’s result appears on this page or its destination.`;
  }
  function currentPageGuide() {
    const role = currentRole(), route = currentRoute(), title = currentPageTitle();
    const root = findTarget(['.dash-content', '.admin-content', '#app main', '#app .page', '#app']);
    const candidates = [];
    const pageHeading = root && [...root.querySelectorAll('h1')].find(visibleElement);
    const introTarget = pageHeading || root;
    if (introTarget) candidates.push({
      element: introTarget,
      selector: introTarget,
      title: `${title} page overview`,
      text: `This is the ${title} page in your ${role} workspace. The guide will point out the visible sections and controls one at a time. Read each label and nearby help text before using an option.`
    });
    if (root) {
      const headings = [...root.querySelectorAll('h2,h3')]
        .filter((heading) => visibleElement(heading) && tourLabel(heading))
        .slice(0, 3);
      const seenSections = new Set();
      headings.forEach((heading) => {
        const label = tourLabel(heading);
        const key = label.toLowerCase();
        if (seenSections.has(key)) return;
        seenSections.add(key);
        // Highlight the actual bounded section, not a full-width heading line.
        // Large containers are left alone so the guide never selects a whole page.
        const section = heading.closest('.dash-card,.admin-card,.setting-card,.account-panel,.profile-card,.section-card,section');
        const sectionRect = section?.getBoundingClientRect();
        const sectionTarget = section && section !== root && root.contains(section) &&
          section.querySelector('h2,h3') === heading && visibleElement(section) &&
          sectionRect.height <= window.innerHeight * 0.85 ? section : heading;
        candidates.push({
          element: sectionTarget,
          selector: sectionTarget,
          title: `${label} section`,
          text: `This is the “${label}” section on ${title}. Review its information and controls here.`
        });
      });
      const controls = [...root.querySelectorAll('button,a[href],select,input:not([type="hidden"]),textarea,[role="button"]')]
        .filter((element) => visibleElement(element) && !element.disabled && !element.closest('.se-tour-layer,.se-tour-help-menu,.dash-table tbody,.admin-table tbody'))
        .map((element) => ({ element, label: tourLabel(element) }))
        .filter((item) => item.label);
      const seenControls = new Set();
      controls.forEach(({ element, label }) => {
        const tag = element.tagName.toLowerCase();
        const signature = `${tag}:${String(element.type || '').toLowerCase()}:${label.toLowerCase()}`;
        if (seenControls.has(signature)) return;
        if (/\b(delete|remove|sign out|log out|logout|cancel)\b/i.test(label)) return;
        seenControls.add(signature);
        const prefix = tag === 'input' || tag === 'textarea' || tag === 'select' ? 'Option' : 'Control';
        candidates.push({ element, selector: element, title: `${prefix}: ${label}`, text: controlGuideText(element, label, title) });
      });
    }
    candidates.sort((a, b) => {
      const aRect = a.element.getBoundingClientRect(), bRect = b.element.getBoundingClientRect();
      const verticalDelta = aRect.top - bRect.top;
      return Math.abs(verticalDelta) <= 10
        ? aRect.left - bRect.left
        : verticalDelta || aRect.left - bRect.left;
    });
    const steps = candidates.slice(0, 10).map(({ element, ...step }) => step);
    if (!steps.length) steps.push({ selector: '#app', title: `${title} page guide`, text: `This page is part of your ${role} workspace. Open Ask SaleEarn any time to replay this guide.` });
    return { key: routePageKey(route, role), label: `${title} page guide`, title: `${title} page guide`, steps: steps.slice(0, 10) };
  }
  function buildGuide(id) {
    if (id === 'currentPage') return currentPageGuide();
    return guides[id] || null;
  }
  function helpPageSummary() {
    const title = currentPageTitle();
    const root = findTarget(['.dash-content', '.admin-content', '#app main', '#app .page', '#app']);
    if (!root) return `You are on ${title}. I can explain common SaleEarn features or open a guided walkthrough.`;
    const sections = [...root.querySelectorAll('h2,h3')]
      .filter((heading) => visibleElement(heading))
      .map((heading) => heading.textContent.replace(/\s+/g, ' ').trim())
      .filter(Boolean)
      .filter((label, index, values) => values.indexOf(label) === index)
      .slice(0, 5);
    const controls = [...root.querySelectorAll('button,a[href],select,input:not([type="hidden"]),textarea')]
      .filter((element) => visibleElement(element) && !element.disabled)
      .map(tourLabel)
      .filter((label, index, values) => label && values.indexOf(label) === index)
      .slice(0, 5);
    const details = [];
    if (sections.length) details.push(`Sections: ${sections.join(', ')}.`);
    if (controls.length) details.push(`Visible options: ${controls.join(', ')}.`);
    return `You are on ${title} (${currentRole()} view). ${details.join(' ')} Tap “Guide this page” for a step-by-step tour of the visible controls.`;
  }
  function publicHelpProducts() {
    try {
      const rows = typeof window.studioVisibleProducts === 'function' ? window.studioVisibleProducts() : [];
      if (!Array.isArray(rows)) return [];
      const seen = new Set();
      return rows.filter((product) => {
        const id = String(product?.id || '');
        if (!id || !String(product?.title || '').trim() || seen.has(id)) return false;
        seen.add(id);
        if (String(product?.status || '').toLowerCase() !== 'active' || product?.hiddenByAdmin === true) return false;
        const approval = String(product?.approvalStatus || 'APPROVED').toUpperCase();
        return approval !== 'REJECTED' && (approval === 'APPROVED' || product?.publicLive === true);
      });
    } catch (error) {
      console.warn('Public catalog search is temporarily unavailable:', error);
      return [];
    }
  }
  function helpNormalize(value) {
    return String(value || '').toLocaleLowerCase()
      .normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();
  }
  function helpSellerLabel(product) {
    try {
      if (typeof publicSellerView === 'function') {
        const seller = publicSellerView(product?.sellerId);
        if (seller?.name && !/^(creator store|seller)$/i.test(seller.name)) return String(seller.name);
      }
    } catch {}
    return 'Creator Store';
  }
  function helpSellerAliases(products) {
    const seen = new Set();
    return products.map((product) => {
      const id = String(product?.sellerId || '');
      if (!id || seen.has(id)) return null;
      seen.add(id);
      let view = {};
      try { if (typeof publicSellerView === 'function') view = publicSellerView(id) || {}; } catch {}
      const aliases = [view.name, view.owner, view.handle]
        .map(helpNormalize)
        .filter((name) => name && !/^(creator|creator store|seller|store|user)$/.test(name));
      return { id, label: helpSellerLabel(product), aliases };
    }).filter(Boolean);
  }
  function helpProductSales(product) {
    if (window.__seSalesSnapshotReady !== true || typeof window.productSales !== 'function') return null;
    try { return Math.max(0, Number(window.productSales(product.id)) || 0); } catch { return null; }
  }
  function helpProductTime(product) {
    const raw = product?.created_at ?? product?.createdAt ?? product?.date ?? 0;
    const value = typeof raw === 'number' || /^\d+(?:\.\d+)?$/.test(String(raw)) ? Number(raw) : Date.parse(raw || '');
    return Number.isFinite(value) ? value : 0;
  }
  function helpRankProducts(products) {
    return [...products].sort((a, b) => {
      const aSales = helpProductSales(a), bSales = helpProductSales(b);
      if (aSales !== null && bSales !== null && aSales !== bSales) return bSales - aSales;
      return helpProductTime(b) - helpProductTime(a) || String(a.id).localeCompare(String(b.id));
    });
  }
  function helpPrice(product) {
    if (product?.price === null || product?.price === undefined || product?.price === '') return 'Price shown on the listing';
    try { if (typeof money === 'function') return String(money(product.price)); } catch {}
    const amount = Number(product.price);
    return Number.isFinite(amount) ? `₹${amount.toLocaleString('en-IN')}` : 'Price shown on the listing';
  }
  function helpProductSummary(product) {
    const title = String(product?.title || 'Untitled product').trim();
    const category = String(product?.category || '').trim();
    const description = String(product?.description || '').replace(/\s+/g, ' ').trim();
    const clippedDescription = description.length > 70
      ? `${description.slice(0, 67).trimEnd()}…`
      : description;
    const priceAndCategory = [helpPrice(product), category].filter(Boolean).join(' · ');
    const parts = [`${title}`, priceAndCategory, `Seller: ${helpSellerLabel(product)}`, clippedDescription ? `About: ${clippedDescription}` : ''];
    return parts.filter(Boolean).join('\n');
  }
  const HELP_STOP_WORDS = new Set('a an the is are was were do does did can could would should tell show me about info information details detail product item listing this that please what which who of for from by to in on at with and or ka ki ke ko kaunsa konsa batao bataye bata iske uske kisi mujhe price cost'.split(' '));
  function helpProductScore(question, product) {
    const query = helpNormalize(question);
    const title = helpNormalize(product?.title);
    if (!query || !title) return 0;
    if (query.includes(title)) return 1;
    const wanted = new Set(query.split(' ').filter((word) => word.length > 1 && !HELP_STOP_WORDS.has(word)));
    if (!wanted.size) return 0;
    const titleWords = new Set(title.split(' ').filter(Boolean));
    const metadata = helpNormalize(`${product?.category || ''} ${(product?.tags || []).join(' ')}`).split(' ');
    let score = 0;
    for (const word of wanted) {
      if (titleWords.has(word)) score += 1;
      else if (metadata.includes(word)) score += 0.35;
    }
    return score / wanted.size;
  }
  function helpCatalogAnswer(question) {
    const q = String(question || '').toLowerCase();
    const products = publicHelpProducts();
    const bestIntent = /\b(best|top|bestseller|best seller|most popular|popular|highest selling|top selling|sabse|zyada bikne|accha product)\b/.test(q);
    const sellerAliases = helpSellerAliases(products);
    let matchedSeller = sellerAliases
      .map((seller) => ({ seller, score: Math.max(0, ...seller.aliases.map((alias) => helpNormalize(q).includes(alias) ? alias.length : 0)) }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)[0]?.seller;
    const sellerIntent = /\b(seller|store|creator|shop|dukaan|dookan)\b/.test(q) || /\b(by|from|of)\b/.test(q);
    if (!matchedSeller && /\b(my|our|meri|apni)\s+(store|shop|dukaan|dookan)\b/.test(q)) {
      const mySellerId = String(currentUser()?.sellerId || '');
      matchedSeller = sellerAliases.find((seller) => seller.id === mySellerId) || null;
    }

    if (bestIntent && (matchedSeller || sellerIntent || /\b(product|listing|item)\b/.test(q))) {
      if (!products.length) return { text: 'The public product catalog is still loading or unavailable. Please try again in a moment.' };
      if (sellerIntent && !matchedSeller) return { text: 'I could not match that seller to a public store yet. Please type the seller’s exact store name, and I’ll check their live listings.' };
      const listings = matchedSeller ? products.filter((product) => String(product.sellerId || '') === matchedSeller.id) : products;
      if (!listings.length) return { text: `I couldn’t find an active public listing for ${matchedSeller?.label || 'that seller'} right now.` };
      const ranked = helpRankProducts(listings);
      const salesReady = window.__seSalesSnapshotReady === true && typeof window.productSales === 'function';
      const label = salesReady
        ? `Top-selling public listings${matchedSeller ? ` from ${matchedSeller.label}` : ''}:`
        : `Here are live listings${matchedSeller ? ` from ${matchedSeller.label}` : ''}. Verified sales ranking is not available yet:`;
      return helpChooseProducts(ranked.slice(0, 5), label);
    }

    const currentProductId = currentRoute().match(/^product\/([^/]+)/)?.[1];
    const asksAboutCurrent = currentProductId && /\b(this|current|here|ye|is|iske|iss)\b/.test(q) && /\b(product|listing|price|details|info|about)\b/.test(q);
    const scored = products.map((product) => ({ product, score: asksAboutCurrent && String(product.id) === decodeURIComponent(currentProductId) ? 2 : helpProductScore(question, product) }))
      .filter((item) => item.score >= 0.42)
      .sort((a, b) => b.score - a.score);
    const asksForProduct = scored.length > 0 || /\b(price|cost|details|detail|info|information|about|describe|tell me|how much|kitne|kitna|keemat|daam)\b/.test(q);
    if (!asksForProduct) return null;
    if (!products.length) return { text: 'I can search the live public catalog, but it is still loading. Please try again in a moment.' };
    if (!scored.length) return { text: 'I couldn’t match that to a current public listing. Try the product’s exact title or a few distinctive words from its name.' };
    if (scored.length > 1 && scored[0].score - scored[1].score < 0.08 && scored[0].score < 1) {
      return { text: `I found a few close matches. Which one do you mean?\n${scored.slice(0, 3).map((item, index) => `${index + 1}. ${item.product.title} — ${helpPrice(item.product)}`).join('\n')}` };
    }
    return { text: helpProductSummary(scored[0].product), productId: scored[0].product.id };
  }
  // Conversation context is kept in memory only, and only for this open chat.
  let helpConversation = { productId: null, choices: [], hindi: false, script: 'en', storeNameWizard: null };
  function helpHindi(q) {
    return /[\u0900-\u097f]/.test(q) || /\b(?:ek|ak)\s+title\b|\btitle\s+(?:de|do)\b/i.test(q) || /\b(hai|hain|ho|kya|kaise|kaisa|kaisi|kitna|kitne|kitni|batao|bataye|bata|mujhe|mera|meri|mere|iska|iske|yeh|ye|haan|nahi|karna|karun|karu|karo|kaha|kahan|kidhar|chahiye|chahie|kharid|bech|madad|namaste|shukriya|dhanyavad|paisa|paise|accha|achha|aur|wala|wali)\b/i.test(q);
  }
  function helpText(hi, en) {
    if (!helpConversation.hindi) return en;
    if (helpConversation.script !== 'dev') return hi;
    const dev = {
      'Listing ke mutabik:': 'लिस्टिंग के अनुसार:',
      'Product ki listing mein:': 'प्रोडक्ट की लिस्टिंग में:',
      'Is chatbot ko SaleEarn.com ki team ne banaya hai.': 'इस चैटबॉट को SaleEarn.com की टीम ने बनाया है।',
      'SaleEarn website ka link:': 'SaleEarn वेबसाइट का लिंक:',
      'Seller Dashboard ka link:': 'सेलर डैशबोर्ड का लिंक:',
      'Product ka link:': 'प्रोडक्ट का लिंक:',
      'Is store ka link:': 'इस स्टोर का लिंक:',
      'Namaste! 👋 Main SaleEarn ki listings aur website istemal karne mein madad kar sakta hoon. Aap kya jaan-na chahte hain?': 'नमस्ते! 👋 मैं SaleEarn के प्रोडक्ट और वेबसाइट इस्तेमाल करने में आपकी मदद कर सकता हूँ। आप क्या जानना चाहते हैं?',
      'Khushi hui madad karke! Aur kuch poochna ho to batayein.': 'आपकी मदद करके खुशी हुई! और कुछ पूछना हो तो बताइए।'
    };
    return dev[hi] || hi;
  }
  function helpPublicDescription(product) {
    // Do not display links or markup in a chat response.
    return String(product?.description || '').replace(/<[^>]*>/g, ' ')
      .replace(/https?:\/\/\S+|www\.\S+/gi, '').replace(/\s+/g, ' ').trim();
  }
  function helpProductFileInfo(product) {
    // Read only public display metadata. Never inspect or return delivery URLs.
    const rawNames = Array.isArray(product?.file_titles) ? product.file_titles
      : Array.isArray(product?.fileTitles) ? product.fileTitles : [];
    const names = rawNames.map((value) => {
      if (typeof value !== 'string') return '';
      const text = value.replace(/<[^>]*>/g, ' ').trim();
      if (!text || /^(?:https?:|data:|blob:|file:)/i.test(text)) return '';
      return text.split(/[\\/]/).pop().replace(/[?#].*$/, '').trim().slice(0, 100);
    }).filter(Boolean).slice(0, 10);
    const rawCount = product?.file_count ?? product?.fileCount;
    const count = rawCount != null && rawCount !== '' && Number.isFinite(Number(rawCount))
      ? Math.max(0, Math.min(50, Math.floor(Number(rawCount)))) : (names.length || null);
    const rawSize = product?.file_size_value ?? product?.fileSizeValue;
    const rawUnit = String(product?.file_size_unit ?? product?.fileSizeUnit ?? '').trim();
    const sizeValue = rawSize != null && rawSize !== '' && Number.isFinite(Number(rawSize)) && Number(rawSize) > 0
      ? Number(rawSize) : null;
    const sizeUnit = /^(?:B|KB|MB|GB|TB)$/i.test(rawUnit) ? rawUnit.toUpperCase() : '';
    const size = sizeValue != null ? `${Number(sizeValue.toFixed(2))}${sizeUnit ? ` ${sizeUnit}` : ''}` : '';
    return { count, names, size };
  }
  function helpShowProduct(product, question = '') {
    helpConversation.productId = String(product.id);
    helpConversation.choices = [];
    const title = String(product.title || '').trim();
    const desc = helpPublicDescription(product);
    const price = helpPrice(product);
    const prefix = helpText('Yeh listing mili:', 'Here is the listing:');
    const about = desc ? `\n${helpText('Listing mein:', 'Listing says:')} ${desc.slice(0, 240)}${desc.length > 240 ? '…' : ''}` : '';
    return { text: `${prefix}${about}`, productIds: [String(product.id)] };
  }

  function helpRouteId(kind) {
    const match = currentRoute().match(new RegExp('^' + kind + '/([^/]+)'));
    if (!match) return '';
    try { return decodeURIComponent(match[1]); } catch (_) { return match[1]; }
  }
  function helpCurrentProduct() {
    const id = helpRouteId('product');
    return id ? publicHelpProducts().find(p => String(p.id) === id) || null : null;
  }
  function helpCurrentSeller() {
    const id = helpRouteId('seller');
    if (!id) return null;
    try {
      const seller = typeof window.publicSellerView === 'function' ? window.publicSellerView(id) : (typeof publicSellerView === 'function' ? publicSellerView(id) : null);
      return seller ? { id, name: String(seller.name || 'Creator Store'), bio: String(seller.bio || '') } : null;
    } catch (_) { return null; }
  }
  function helpPageKind() {
    const r = currentRoute();
    if (/^product\//.test(r)) return 'product';
    if (/^seller\//.test(r)) return 'seller';
    if (/^dashboard\/partner/.test(r)) return 'partner';
    if (/^dashboard\/(add|add2|add3|products|drafts)/.test(r)) return 'listing';
    if (/^dashboard\//.test(r)) return 'dashboard';
    if (/^account/.test(r)) return 'account';
    if (/^cart/.test(r)) return 'cart';
    if (/^market/.test(r)) return 'market';
    return 'page';
  }
  function helpOpening() {
    const kind = helpPageKind(), product = helpCurrentProduct(), seller = helpCurrentSeller();
    if (kind === 'product') {
      if (!product) return 'Product page · Product details are loading or unavailable. Ask me again in a moment.';
      helpConversation.productId = String(product.id);
      const desc = helpPublicDescription(product);
      return `Product: ${product.title}\n${window.__seStaticHelp ? 'Saved page price (verify current listing): ' : 'Price: '}${helpPrice(product)}${desc ? '\nAbout: ' + desc.slice(0, 180) + (desc.length > 180 ? '…' : '') : ''}\nAsk about price, what's included, title, description, file names/size or seller.`;
    }
    if (kind === 'seller') {
      if (!seller) return 'Seller store · Store details are loading or unavailable. Ask me about this store or its products.';
      const bio = seller.bio.replace(/<[^>]*>/g, ' ').replace(/https?:\/\/\S+/gi, '').replace(/\s+/g, ' ').trim();
      return `Seller store: ${seller.name}${bio ? '\nAbout: ' + bio.slice(0, 180) + (bio.length > 180 ? '…' : '') : ''}\nAsk about this store or its public products.`;
    }
    const route = currentRoute();
    if (route === 'dashboard/add') return '📝 Product Information · Title, category, tags aur description banane mein madad chahiye? “Ek title do” poochhiye; main pehle aapka product samjhunga.';
    if (route === 'dashboard/add2') return '🖼️ Files & Details · Product image aur delivery details ka yeh step hai. Image banane ka option ya file details ke baare mein poochhiye.';
    if (route === 'dashboard/add3') return '💰 Pricing · Original aur current price review karein. Price ya income estimate ke baare mein poochhiye; actual fee apne plan par check karein.';
    const summaries = {
      partner: 'Partner Earnings · View your referral activity and rewards here. Ask how this page works.',
      listing: 'Seller products · Manage or create product listings here. Ask how to add or edit a listing.',
      dashboard: `Seller Dashboard · ${currentPageTitle()}. Ask about the options on this page.`,
      account: 'My Account · Manage your account and purchases. Ask about account navigation or support.',
      cart: 'Cart · Review your selected products before checkout. Ask how to continue.',
      market: 'Marketplace · Browse public digital products. Ask me to help you find one.',
      page: `${currentPageTitle()} · Ask me about this page, SaleEarn or a product.`
    };
    return summaries[kind];
  }
  function helpPrompts() {
    const map = {
      product: ['What is the price?', 'What will I learn?', 'What is included?', 'Who is the seller?'],
      seller: ['Tell me about this store', 'Show products in this store', 'Store link'],
      partner: ['Explain this page', 'How do partner earnings work?', 'Where is seller dashboard?'],
      listing: ['How do I list a product?', 'Explain this page', 'Where is seller dashboard?'],
      dashboard: ['Explain this page', 'How do I list a product?', 'How do partner earnings work?', 'Income calculator'],
      account: ['Where are my purchases?', 'How do I buy a product?', 'How do I contact support?'],
      cart: ['How do I buy a product?', 'Find a product', 'What is SaleEarn?'],
      market: ['How do I find a product?', 'Show products', 'What is SaleEarn?'],
      page: ['Explain this page', 'How do I find a product?', 'Where is seller dashboard?']
    };
    const route=currentRoute();
    const byRoute={
      'dashboard/add':['Ek title do','Title, description aur tags banao','How do I list a product?','Explain this page'],
      'dashboard/add2':['Image generate karo','What should I add on this page?','How do I list a product?','Explain this page'],
      'dashboard/add3':['How should I set a price?','Income calculator','Explain this page'],
      'dashboard/products':['My listed products','How do I list a product?','Explain this page'],
      'dashboard/orders':['Explain this page','How do I contact support?'],
      'dashboard/payouts':['Explain this page','How do I contact support?'],
      'dashboard/referral':['How does referral work?','Explain this page'],
      'dashboard/partner':['How does partner program work?','Explain this page'],
      'dashboard/subscription':['Explain this page','Where is seller dashboard?']
    };
    return byRoute[route] || map[helpPageKind()] || map.page;
  }
  function helpPromptIcon(prompt) {
    const q = String(prompt || '').toLowerCase();
    const paths = {
      money: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 9h18M7 15h3M16 14h.01"/>',
      search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
      store: '<path d="M4 10v9h16v-9M3 10l2-6h14l2 6a3 3 0 0 1-4 2 3 3 0 0 1-5 0 3 3 0 0 1-5 0 3 3 0 0 1-4-2ZM9 19v-5h6v5"/>',
      guide: '<circle cx="12" cy="12" r="9"/><path d="m15.8 8.2-2 5.6-5.6 2 2-5.6 5.6-2Z"/>',
      bag: '<path d="M5 8h14l1 12H4L5 8ZM9 9V7a3 3 0 0 1 6 0v2"/>',
      support: '<path d="M20 11a8 8 0 0 1-8 8H6l-3 2v-5a8 8 0 1 1 17-5ZM8 11h.01M12 11h.01M16 11h.01"/>'
    };
    const type = /price|income|earning|calculator|partner/.test(q) ? 'money' : /purchase|buy|cart|order/.test(q) ? 'bag' : /seller|store|dashboard/.test(q) ? 'store' : /list|page|guide|explain/.test(q) ? 'guide' : /support|contact/.test(q) ? 'support' : 'search';
    return `<svg viewBox="0 0 24 24" aria-hidden="true">${paths[type]}</svg>`;
  }
  function helpSiteLink(route) {
    try { return new URL(typeof window.seCleanPathForRoute === 'function' ? window.seCleanPathForRoute(route) : '/', 'https://saleearn.com').href; }
    catch (_) { return 'https://saleearn.com/'; }
  }
  function helpProductAnswer(product, type, hi) {
    if (!product) return { text: hi('Is page ki public product details abhi available nahi hain. Product load hone par dobara poochhein.', 'The public product details are not available yet. Please try again when the product loads.') };
    helpConversation.productId = String(product.id);
    const name = String(product.title || '').trim(), desc = helpPublicDescription(product);
    const files = helpProductFileInfo(product);
    const note = window.__seStaticHelp ? hi(' Yeh saved page ki jaankari hai; current listing par verify karein.', ' This information is from a saved page; verify it on the current listing.') : '';
    if (type === 'price') return {text: `${name}: ${helpPrice(product)}.${window.__seStaticHelp ? hi(' Yeh saved page ka price hai; current listing par verify karein.', ' This price is from a saved page; verify it on the current listing.') : ''}`};
    if (type === 'title') return {text: `${hi('Listing ka title:', 'The listing title is:')} ${name}${note}`};
    if (type === 'seller') return {text: window.__seStaticHelp ? hi('Is saved page par seller ka naam available nahi hai. Current listing check karein.', 'The seller name is not available on this saved page. Please check the current listing.') : hi(`Is listing ka seller: ${helpSellerLabel(product)}.`, `Seller for this listing: ${helpSellerLabel(product)}.`)};
    if (type === 'description') return {text: desc ? `${name}\n${hi('Listing ka description:', 'Listing description:')} ${desc.slice(0, 800)}${desc.length > 800 ? '…' : ''}${note}` : hi('Is listing mein description available nahi hai. Main andaza nahi lagaunga.', 'This listing has no description available, so I won’t guess.')};
    if (type === 'files') {
      const lines = [];
      if (files.count != null) lines.push(`${hi('Files ki sankhya:', 'Number of files:')} ${files.count}`);
      if (files.names.length) lines.push(`${hi('Listing mein dikhaye gaye file names:', 'File names shown in the listing:')}\n${files.names.map((file, index) => `${index + 1}. ${file}`).join('\n')}`);
      if (files.size) lines.push(`${hi('Listing mein diya total file size:', 'Total file size shown in the listing:')} ${files.size}`);
      if (!lines.length) return {text: hi('File name, sankhya ya size is public listing mein diya nahi gaya hai. Isliye main andaza nahi lagaunga; seller se confirm karein.', 'File names, count and size are not shown in this public listing, so I won’t guess. Please confirm with the seller.')};
      return {text: `${name}\n${lines.join('\n')}${note}`};
    }
    const prefix = type === 'learn' || type === 'benefits' || type === 'included'
      ? hi('Listing ke mutabik:', 'According to the listing:')
      : hi('Product ki listing mein:', 'The product listing says:');
    const parts = [];
    if (desc) parts.push(`${prefix} ${desc.slice(0, 650)}${desc.length > 650 ? '…' : ''}`);
    if (files.count != null) parts.push(`${hi('Files:', 'Files:')} ${files.count}${files.names.length ? ` — ${files.names.join(', ')}` : ''}${files.size ? ` · ${files.size}` : ''}`);
    if (!parts.length) return {text: hi('Is listing mein included content ya fayde ki jaankari nahi di gayi hai. Full details seller se confirm karein.', 'This listing does not specify its contents or benefits. Please confirm the exact details with the seller.')};
    const caveat = type === 'benefits' ? hi('\nYeh sirf listing mein likhi baat hai; extra features ya results guaranteed nahi hain.', '\nThis reflects only the listing; extra features or results are not guaranteed.') : '';
    return {text: `${name}\n${parts.join('\n')}${caveat}${note}`};
  }

  function helpChooseProducts(products, label) {
    const matches = products.slice(0, 5);
    helpConversation.choices = matches.map((product) => String(product.id));
    helpConversation.productId = null;
    if (matches.length === 1) return helpShowProduct(matches[0]);
    return { text: `${label}\n${helpText('Details ke liye product kholen ya number batayein.', 'Open a product or send its number for details.')}`, productIds: matches.map(p => String(p.id)) };
  }

  // Estimates are deliberately independent of orders, plans and payment state.
  const seMoney = n => '₹' + Number(n).toLocaleString('en-IN', {minimumFractionDigits:2, maximumFractionDigits:2});
  function estimate(price, buyers, fee) {
    if (![price,buyers,fee].every(Number.isFinite) || price < 0 || buyers < 0 || !Number.isInteger(buyers) || fee < 0 || fee > 100 || price > 1e9 || buyers > 1e8) return null;
    const gross = price * buyers, commission = gross * fee / 100;
    return {gross, commission, net:gross-commission};
  }
  function makeEstimator() {
    const box = document.createElement('section'); box.className='se-estimator';
    box.innerHTML = `<h3>Income calculator</h3><p>Slide or type your own numbers to explore an estimate.</p>
      <div class="se-calc-row"><label>Product price (₹)<input type="range" data-range="price" min="9" max="299" step="1" value="29" aria-label="Product price slider"><span class="se-range-limits"><span>₹9</span><span>₹299</span></span></label><div class="se-calc-type"><input name="price" aria-label="Product price in rupees; type any amount" type="number" min="0" max="1000000000" step="0.01" inputmode="decimal" value="29"></div></div>
      <div class="se-calc-row"><label>Expected buyers<input type="range" data-range="buyers" min="5" max="200" step="1" value="100" aria-label="Number of buyers slider"><span class="se-range-limits"><span>5</span><span>200</span></span></label><div class="se-calc-type"><input name="buyers" aria-label="Number of buyers; type any whole number" type="number" min="0" max="100000000" step="1" inputmode="numeric" value="100"></div></div>
      <div class="se-commission-row"><label for="">Commission (%)</label><select name="fee" aria-label="Commission percentage"><option value="10">10%</option><option value="15">15%</option><option value="20" selected>20%</option></select></div>
      <output aria-live="polite"></output><p class="se-est-note">Estimate only. Select the commission shown in your plan; the example is not a verified rate. Taxes, refunds, payment fees and other costs are excluded. Type values outside the slider range.</p>`;
    const fields = Object.fromEntries(['price','buyers','fee'].map(n=>[n,box.querySelector(`[name="${n}"]`)]));
    const output=box.querySelector('output');
    const update = () => {
      const values = Object.values(fields).map(e=>e.value.trim());
      if (values.some(v=>v==='')) { output.textContent='Enter price, buyers and commission.'; return; }
      const [price,buyers,fee]=values.map(Number), r=estimate(price,buyers,fee);
      output.textContent = r ? `Gross sales: ${seMoney(r.gross)}\nCommission (${fee}%): −${seMoney(r.commission)}\nEstimated earnings: ${seMoney(r.net)}` : 'Enter a valid price and a whole number of buyers.';
    };
    box.addEventListener('input', event=>{
      const e=event.target;
      if(e.dataset.range) fields[e.dataset.range].value=e.value;
      else if(e.name && e.value!=='') { const range=box.querySelector(`[data-range="${e.name}"]`); if(range) range.value=e.value; }
      update();
    });
    box.addEventListener('change', update);
    update(); return box;
  }
  function closeIncomeCalculator() {
    const overlay = document.querySelector('.se-income-calc-backdrop');
    if (!overlay) return;
    document.removeEventListener('keydown', overlay.__seKeydown);
    overlay.remove();
    overlay.__seTrigger?.focus?.();
  }
  function openIncomeCalculator(trigger) {
    if (document.querySelector('.se-income-calc-backdrop')) return;
    const overlay = document.createElement('div');
    overlay.className = 'se-income-calc-backdrop';
    overlay.setAttribute('role', 'presentation');
    overlay.__seTrigger = trigger || document.activeElement;
    const dialog = document.createElement('section');
    dialog.className = 'se-income-calc-dialog';
    dialog.setAttribute('role', 'dialog');
    dialog.setAttribute('aria-modal', 'true');
    dialog.setAttribute('aria-labelledby', 'se-income-calc-title');
    const header = document.createElement('header');
    header.className = 'se-income-calc-head';
    header.innerHTML = '<div><span class="se-income-calc-kicker">PAYOUT TOOLS</span><h2 id="se-income-calc-title">Income calculator</h2><p>Estimate earnings from sales you enter.</p></div>';
    const close = document.createElement('button');
    close.type = 'button'; close.className = 'se-income-calc-close';
    close.setAttribute('aria-label', 'Close income calculator'); close.textContent = '×';
    close.addEventListener('click', closeIncomeCalculator);
    header.appendChild(close);
    dialog.appendChild(header);
    const estimator = makeEstimator();
    estimator.querySelector('h3')?.remove();
    const intro = estimator.querySelector(':scope > p');
    if (intro) intro.textContent = 'Set a product price, expected buyers and commission rate to estimate your share.';
    estimator.classList.add('se-income-calc-estimator');
    dialog.appendChild(estimator);
    overlay.appendChild(dialog);
    overlay.addEventListener('click', (event) => { if (event.target === overlay) closeIncomeCalculator(); });
    overlay.__seKeydown = (event) => { if (event.key === 'Escape') { event.preventDefault(); closeIncomeCalculator(); } };
    document.addEventListener('keydown', overlay.__seKeydown);
    document.body.appendChild(overlay);
    estimator.querySelector('input[name="price"]')?.focus();
  }
  window.openSEIncomeCalculator = openIncomeCalculator;
  window.closeSEIncomeCalculator = closeIncomeCalculator;
  function earningsAnswer(raw) {
    const t=raw.toLowerCase().replace(/,/g,'');
    const money=t.match(/(?:₹|rs\.?|inr|rupees?)\s*(\d+(?:\.\d+)?)/i) || t.match(/(\d+(?:\.\d+)?)\s*(?:₹|rs\.?|inr|rupees?|rup(?:ee|ay|ye|e)?s?|रुपये?|रु)(?:\b|(?=\s)|$)/i);
    const people=t.match(/(\d+)\s*(?:logo(?:n)?|log|people|persons?|customers?|buyers?|sales|orders?|customers|लोगों|लोग|ग्राहक|बिक्री)/i) || t.match(/(?:sold|sales|buyers?|customers?)\s*(?:to\s*)?(\d+)/i);
    const followup = !money && !people && helpConversation.estimate && /(?:%|percent|प्रतिशत)/i.test(t) && (/commission|fee|charge|kato|cut|deduct|कमीशन|शुल्क/i.test(t) || /^\s*\d+(?:\.\d+)?\s*(?:%|percent|प्रतिशत)\s*$/.test(t));
    if ((!money || !people) && !followup) return null;
    const price=followup ? helpConversation.estimate.price : Number(money[1]), count=followup ? helpConversation.estimate.count : Number(people[1]);
    if (estimate(price,count,0)) helpConversation.estimate={price,count};
    const rates=[...t.matchAll(/(\d+(?:\.\d+)?)\s*(?:%|percent(?:age)?|प्रतिशत)/gi)].map(x=>Number(x[1]));
    if (!rates.length) { const r=estimate(price,count,0); return r ? {text:`Gross sales: ${seMoney(r.gross)} (${seMoney(price)} × ${count}). Commission rate kitna hai? Rate batayein ya Income calculator kholen. Yeh actual payout nahi hai.`} : {text:'Please enter a valid price and whole number of buyers.'}; }
    if (rates.length>5 || rates.some(rate=>!estimate(price,count,rate))) return {text:'Please enter a valid price, whole number of buyers and commission between 0% and 100%.'};
    const result=estimate(price,count,rates[0]);
    return {text:`${seMoney(price)} × ${count} buyers = gross sales ${seMoney(result.gross)}.\n` + rates.map(rate=>{const r=estimate(price,count,rate);return `${rate}% commission: ${seMoney(r.commission)}; aapko ${seMoney(r.net)}.`}).join('\n') + '\nEstimate only: taxes, refunds, payment fees aur other costs included nahi hain. Yeh actual payout ya verified commission nahi hai.'};
  }
  function ownProductsAnswer() {
    const user=currentUser(), sid=String(user?.sellerId || '');
    if (!hasSignedInAccount() || !sid) return {text:helpText('Apne products dekhne ke liye seller account se sign in karein aur Seller Dashboard → My Products kholen.','Sign in as a seller and open Seller Dashboard → My Products to see your listings.'),routeAction:'startSelling'};
    const state=appState();
    if (!Array.isArray(state.products)) return {text:helpText('Aapke products abhi load nahi hue. My Products kholkar check karein.','Your listings are not loaded yet. Check My Products.'),routeAction:'myProducts'};
    const list=state.products.filter(p=>String(p?.sellerId||'')===sid && p?.id);
    if (!list.length) return {text:helpText('Abhi loaded account data mein koi product nahi mila. My Products mein dobara check karein.','No listings were found in the loaded account data. Check My Products.'),routeAction:'myProducts'};
    const lines=list.map((p,i)=>`${i+1}. ${String(p.title||'Untitled')} — ${p.price != null && p.price !== '' && Number.isFinite(Number(p.price)) ? seMoney(p.price) : 'Price unavailable'} (${String(p.status||'status unavailable')})`);
    return {text:helpText(`Aapke loaded products (${list.length}):\n${lines.join('\n')}\nDrafts ya unloaded products alag ho sakte hain. Puri list My Products mein check karein.`,`Your loaded listings (${list.length}):\n${lines.join('\n')}\nDrafts or unloaded products may be missing. Check My Products for the full list.`),routeAction:'myProducts'};
  }
  function accountAnswer(q) {
    const who=/\b(mai|main|me|i)\s+(kaun|koun|kon|who|hu|hoon)\b|\bwho am i\b|मैं कौन/.test(q);
    const own=/\b(mera|meri|mere|maine|mene|apna|apne|my|i)\b|मेरा|मेरे|मेरी|मैंने/.test(q);
    const name=own && (/\b(name|naam|nam)\b|नाम/.test(q));
    const store=own && (/\b(store|stort|shop|dukan|dukaan|channel)\b|स्टोर|दुकान|चैनल/.test(q));
    const count=own && (/\b(product|products|listing|listings)\b|प्रोडक्ट|उत्पाद/.test(q)) && (/\b(how many|kitne|kitna|kitni|count|total|ab tak)\b|कितने|कितना/.test(q));
    if(!who && !name && !store && !count) return null;
    if(!hasSignedInAccount()) return {text:'Apni account details dekhne ke liye sign in karein. Main sirf current signed-in account ki loaded information bata sakta hoon.'};
    const user=currentUser(), state=appState(), sid=String(user?.sellerId||'');
    const seller=sid && state?.sellers && state.sellers[sid];
    const uname=String(user?.name||'').trim(), storeName=String(seller?.name||seller?.storeName||seller?.channelName||'').trim();
    if(count){if(!sid || !Array.isArray(state.products)) return {text:'Aapke products ka count abhi loaded nahi hai. My Products mein check karein.',routeAction:'myProducts'};
      const n=state.products.filter(p=>p?.id && String(p.sellerId||'')===sid).length;
      return {text:`Aapke account mein abhi ${n} product loaded ${n===1?'hai':'hain'}. Is count mein drafts aur unloaded products shamil nahi hain; total verify karne ke liye My Products dekhein.`,routeAction:'myProducts'};}
    if(name) return {text:uname?`Aapke signed-in account mein naam: ${uname}.`:'Aapka naam account data mein abhi available nahi hai. Profile check karein.'};
    if(store) { const youtube=String(state?.storeThemes?.[sid]?.youtube || '').trim(); const channel=youtube ? `\nSaved YouTube link: ${youtube.slice(0,300)}` : '\nYouTube channel ki jaankari abhi loaded nahi hai.'; return {text:(storeName?`Aapke seller store ka naam: ${storeName}.`:'Store ka naam abhi loaded nahi hai.') + (/channel|चैनल/.test(q) ? channel : ''),routeAction:'startSelling'}; }
    return {text:`Aap signed-in ${sid?'seller':'user'} hain.${uname?' Account naam: '+uname+'.':''}${storeName?' Seller store: '+storeName+'.':''} Main sirf is account ki loaded jaankari bata sakta hoon.`};
  }
  // Listing helper is a local template, not a language model. It uses only user-supplied facts.
  function listingFormAvailable() {
    return currentRoute()==='dashboard/add' && !!document.querySelector('#pfTitle') && !!document.querySelector('#pfDesc') && !!document.querySelector('#tagInput');
  }
  function listingBundle(idea) {
    const clean=String(idea||'').replace(/<[^>]*>/g,' ').replace(/https?:\/\/\S+/gi,'[link removed]').replace(/[ \t]+/g,' ').trim().slice(0,1800);
    if (clean.length<4 || !(clean.match(/[\p{L}\p{N}]/u))) return null;
    let title=clean.split(/[\n.!?।]/)[0].replace(/^(?:product|name|naam|title|product name|प्रोडक्ट|नाम)\s*[:：-]\s*/i,'').trim();
    // Keep the idea's subject as the heading; remaining details stay in the description.
    title=title.split(/\b(?:isme|ismein|is mein|jisme|jismein|jismen|includes|including|contains|with)\b|जिसमें|इसमें/i)[0].trim();
    title=title.replace(/^(?:yeh?|yeh mera|mera|meri|my|this is|it is)\s+/i,'').replace(/\b(?:hai|hain|hai ji|hoga|hogi)\s*$/i,'').trim();
    if(title.length>90) title=title.slice(0,90).replace(/\s+\S*$/,'').trim() || title.slice(0,90);
    if(!title) return null;
    const titleEmoji = /\b(course|class|lesson|learn|study|tutorial|पाठ|कोर्स)\b/.test(clean.toLowerCase()) ? '🎓'
      : /\b(ebook|book|guide|pdf|किताब|ईबुक)\b/.test(clean.toLowerCase()) ? '📘'
      : /\b(template|design|thumbnail|poster|graphic|डिजाइन|टेम्पलेट)\b/.test(clean.toLowerCase()) ? '🎨'
      : /\b(reel|video|shorts?|clip|editing|वीडियो|रील)\b/.test(clean.toLowerCase()) ? '🎬'
      : /\b(ai|artificial intelligence|prompt|automation|एआई)\b/.test(clean.toLowerCase()) ? '🤖' : '✨';
    if (!/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/u.test(title)) title = `${titleEmoji} ${title}`;
    const stop=new Set('product products listing title description tags tag keywords name naam banado banao chahiye bana likho likh do mujhe mere mera meri hai hain tha thi ka ke ki aur or ek ye yeh yah hai isme ismein wale wala wali mera meri my this the that with from for and are into about hai hindi english on in at to by of as up'.split(' '));
    const words=(clean.match(/[\p{L}\p{N}][\p{L}\p{N}'-]*/gu)||[]);
    const tags=[];
    for(const word of words){
      const t=word.replace(/^[-']+|[-']+$/g,'');
      if(t.length<2 || t.length>10 || stop.has(t.toLowerCase()) || /^\d+$/.test(t) || tags.some(x=>x.toLowerCase()===t.toLowerCase()))continue;
      tags.push(t); if(tags.length===3)break;
    }
    // A useful fallback can only be derived from a supplied short word, never an invented product claim.
    if(!tags.length) return null;
    const desc=helpConversation.hindi
      ? `Product ke baare mein\n${clean}\n\nKharidne se pehle details aur istemal ke adhikar dhyan se check karein.`
      : `About this product\n${clean}\n\nPlease review the product details and usage rights before purchasing.`;
    return {title,description:desc,tags};
  }
  function listingHelp(raw,q) {
    const wizard=helpConversation.listingWizard;
    const msg=(h,e,d)=>({text:helpConversation.hindi && helpConversation.script==='dev' && d ? d : helpText(h,e)});
    const yes=/^(?:yes|yeah|yep|y|ok|okay|sure|confirm|haan bana do|han bana do|ha bana do|haan karo|ha karo|haan|ha|han|hmm|bilkul|theek hai|thik hai|bana(?:o| do| do ji|iye)?|kar do|जी हाँ|हां|हाँ|जी|बना दो|ठीक है)[.! ]*$/.test(q);
    const cancel=/^(?:cancel|stop|quit|chhodo|chodo|rehne do|band karo|रद्द|रुको|छोड़ो)[.! ]*$/.test(q);
    const unrelated=/\b(refund|payment|payout|withdraw|score|my purchases|support|complaint|what is saleearn|earn money|kaise kama|price|pricing|kitna)\b|रिफंड|पेमेंट|स्कोर|सहायता|कीमत/.test(q);
    if (wizard && cancel) {helpConversation.listingWizard=null;return msg('Theek hai, draft banana rok diya. Koi form field nahi badli.','Okay, I stopped the draft. No form fields were changed.','ठीक है, ड्राफ्ट रोक दिया। फ़ॉर्म में कोई बदलाव नहीं किया।');}
    if(wizard && unrelated) return null;
    if(wizard?.stage==='details') {
      if(yes || raw.trim().length<4) return msg('Product ke baare mein thoda aur batayein: kya hai, kis topic par hai aur kya included hai?','Please share a little more: what is the product, its topic and what is included?','प्रोडक्ट के बारे में थोड़ा और बताएँ: यह क्या है, किस विषय पर है और इसमें क्या शामिल है?');
      const info=raw.trim().slice(0,1600);wizard.info=info;wizard.stage='confirm';
      const out=msg(`💡 Main samjha: ${info}\n\nKya yahi aapka product idea hai? Main isi ke basis par title, description aur tags bana doon? “Haan” likhiye, ya sahi details batayein.`,`💡 My understanding: ${info}\n\nIs this your product idea? Shall I create a title, description and tags from it? Reply “Yes”, or share a correction.`,`💡 मैंने समझा: ${info}\n\nक्या यही आपका प्रोडक्ट आइडिया है? इसी आधार पर टाइटल, डिस्क्रिप्शन और टैग बनाऊँ? “हाँ” लिखें या सही जानकारी बताएँ।`);
      out.quickReplies=helpConversation.hindi?['Haan, bana do','Details badalni hain']:['Yes','Change details'];return out;
    }
    if(wizard?.stage==='confirm') {
      if(yes) {
        const bundle=listingBundle(wizard.info);
        if(!bundle) {wizard.stage='details';return msg('Is idea se valid tags nahi ban paaye. Product ka topic ya format kuch aur shabdon mein batayein.','I could not make valid tags from that. Please describe the topic or format in a few more words.');}
        helpConversation.listingWizard=null;
        return {text:helpText('✨ Aapki di hui jaankari se yeh draft taiyar hai. Title, details aur tags check karke zarurat ke mutabik badlein; koi claim andaze se nahi joda.','✨ Here is a draft based on your information. Review and edit the title, details and tags; no unprovided product claims were added.'),listingBundle:bundle};
      }
      if(/^(?:no|nahi|nahin|na|change details|details badalni hain|badlo|galat|नहीं|बदलना है)$/.test(q)) {wizard.stage='details';return msg('Bilkul! Sahi product idea, format aur kya included hai batayein.','Sure! Tell me the corrected product idea, format and what is included.','ज़रूर! सही प्रोडक्ट आइडिया, फ़ॉर्मेट और इसमें क्या शामिल है, बताएँ।');}
      if (raw.trim().length>=4 && !/^(?:hello|hi|hey|help|madad|suno)\b/.test(q)) {
        wizard.info=raw.trim().slice(0,1600);
        const out=msg(`💡 Updated idea: ${wizard.info}\n\nKya isi se title, description aur tags bana doon? “Haan” likhiye.`,`💡 Updated idea: ${wizard.info}\n\nShall I create the title, description and tags from this? Reply “Yes”.`,`💡 नया आइडिया: ${wizard.info}\n\nक्या इसी से टाइटल, डिस्क्रिप्शन और टैग बनाऊँ? “हाँ” लिखें।`);
        out.quickReplies=helpConversation.hindi?['Haan, bana do','Details badalni hain']:['Yes','Change details'];return out;
      }
      return msg('Draft banane ke liye “Haan” likhiye, ya sahi details batayein.','Reply “Yes” to create the draft, or share corrected details.');
    }
    const wants=/\b(title|heading|description|tags?|keywords?|caption|listing content)\b|टाइटल|शीर्षक|विवरण|डिस्क्रिप्शन|टैग/.test(q);
    const action=/\b(de|do|bana\w*|generate|create|write|draft|suggest|rewrite|improve|likh\w*|make|help|chahiye|chaahiye)\b|बना|लिख|दे|चाहिए/.test(q);
    if(!wants || (!action && !(listingFormAvailable() && /^(?:title|description|tags?|टाइटल|डिस्क्रिप्शन|टैग)$/.test(q)))) return null;
    helpConversation.listingWizard={stage:'details'};
    const formTitle=listingFormAvailable()?String(document.querySelector('#pfTitle')?.value||'').trim():'';
    return msg(`📝 Zaroor! Pehle batayein aapka product kaisa hai: kis topic ka hai, format kya hai (jaise course, ebook ya template), aur usme kya included hai?${formTitle?'\nForm mein abhi title: '+formTitle+'. Zarurat ho to sahi details batayein.':''}\n\nMain pehle aapka idea confirm karunga, phir draft banaunga.`,
      `📝 Sure! First, what is your product about, what format is it (for example, a course, ebook or template), and what is included?${formTitle?'\nCurrent form title: '+formTitle+'. Correct it if needed.':''}\n\nI’ll confirm your idea before creating a draft.`,
      `📝 ज़रूर! पहले बताएँ: आपका प्रोडक्ट किस विषय पर है, उसका फ़ॉर्मेट क्या है और उसमें क्या शामिल है?${formTitle?'\nफ़ॉर्म में अभी टाइटल: '+formTitle+'.':''}\n\nमैं पहले आपका आइडिया कन्फर्म करूँगा, फिर ड्राफ्ट बनाऊँगा।`);
  }
  function applyListingBundle(bundle) {
    if (!/^dashboard\/add$/.test(currentRoute())) return 'Add all ke liye Product Information (step 1) kholen.';
    const title=document.querySelector('#pfTitle'), desc=document.querySelector('#pfDesc'), tag=document.querySelector('#tagInput');
    if(!title || !desc || !tag) return 'Listing fields abhi available nahi hain. Step 1 kholkar dobara try karein.';
    if(!bundle || !bundle.title || bundle.title.length>100 || !bundle.description || !bundle.tags?.length || bundle.tags.length>3 || bundle.tags.join(', ').length>100 || bundle.tags.some(t=>t.split(/\s+/).some(w=>w.length>10))) return 'Suggestion incomplete ya tags form limit se bade hain; pehle details check karein.';
    if(document.querySelector('#seTagChips') && (!document.querySelector('#seTagTypeInput') || typeof window.seRemoveTagChip!=='function' || typeof window.seAddTagChipFromInput!=='function')) return 'Tag controls abhi ready nahi hain. Kuch bhi change nahi kiya gaya; thodi der baad try karein.';
    if(!window.confirm('Add all title, description aur tags ko replace karega. Kya aap continue karna chahte hain?')) return 'Koi change nahi kiya gaya.';
    title.value=bundle.title; title.dispatchEvent(new Event('input',{bubbles:true})); title.dispatchEvent(new Event('change',{bubbles:true}));
    const editor=findEditor();
    if(editor){ editor.textContent=bundle.description; editor.dispatchEvent(new Event('input',{bubbles:true})); }
    else {desc.value=bundle.description;desc.dispatchEvent(new Event('input',{bubbles:true}));desc.dispatchEvent(new Event('change',{bubbles:true}));}
    if(document.querySelector('#seTagChips') && typeof window.seRemoveTagChip==='function' && typeof window.seAddTagChipFromInput==='function'){
      for(let i=0;i<10 && tag.value.trim();i++) window.seRemoveTagChip(0);
      if(tag.value.trim()) return 'Tags update nahi hue. Kripya form mein manually check karein.';
      const input=document.querySelector('#seTagTypeInput');
      for(const t of bundle.tags){input.value=t.slice(0,80);window.seAddTagChipFromInput();}
    } else {tag.value=bundle.tags.join(', ');tag.dispatchEvent(new Event('input',{bubbles:true}));tag.dispatchEvent(new Event('change',{bubbles:true}));}
    const state=appState(); if(state?.draft){state.draft.title=title.value;state.draft.description=desc.value;state.draft.tags=tag.value.split(',').map(x=>x.trim()).filter(Boolean);}
    return 'Title, description aur tags form mein add ho gaye. Publish karne se pehle sab check karein aur listing ke normal steps se save karein.';
  }

  function storeNameIdeas(details, round = 0) {
    const skip = new Set('i we you my our your the and for from with sell selling sells sale sales store shop business brand name naam kya rakhu rakhna rakhun rakhoge rakhungi mera meri mere apna apni hai hain hoon hu ke ka ki kaise mein mai main aur ya ek yeh ye iske iska iski digital products product creators creator audience people customers online sabhi ke liye'.split(' '));
    const words = helpNormalize(details).split(' ').filter(word => word.length > 2 && !skip.has(word) && !/^\d+$/.test(word));
    const base = (words.slice(0, 2).join(' ') || 'Creator').replace(/\b\p{L}/gu, char => char.toLocaleUpperCase()).slice(0, 22).trim();
    const suffixes = round % 2 === 0 ? ['Studio', 'Hub', 'Market', 'Works', 'House'] : ['Collective', 'Supply', 'Corner', 'Lab', 'Vault'];
    return suffixes.map(suffix => `${base} ${suffix}`).slice(0, 5);
  }
  function commitConfirmedStoreName(name) {
    const user = currentUser();
    const sellerId = String(user?.sellerId || '');
    const safeName = String(name || '').replace(/[\r\n\t]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 48);
    if (!hasSignedInAccount() || currentRole() !== 'seller' || !sellerId || !safeName) return;
    let attempts = 0, navigated = false;
    const apply = () => {
      if (!hasSignedInAccount() || currentRole() !== 'seller' || String(currentUser()?.sellerId || '') !== sellerId) return;
      if (currentRoute() !== 'dashboard/settings' || !document.getElementById('setName')) {
        if (!navigated && currentRoute() !== 'dashboard/settings') {
          navigated = true;
          try { if (typeof window.go === 'function') window.go('dashboard/settings'); else return; } catch { return; }
        }
        if (++attempts < 50) window.setTimeout(apply, 100);
        return;
      }
      const input = document.getElementById('setName');
      if (typeof window.saveAdvancedStoreSettings !== 'function') return;
      input.value = safeName;
      input.dispatchEvent(new Event('input', {bubbles:true}));
      input.dispatchEvent(new Event('change', {bubbles:true}));
      window.saveAdvancedStoreSettings();
    };
    window.setTimeout(apply, 0);
  }
  function storeNameHelp(raw, q) {
    const wizard = helpConversation.storeNameWizard;
    const inSellerDashboard = currentRole() === 'seller' && currentRoute().startsWith('dashboard/');
    const cancel = /^(?:cancel|stop|chhodo|chodo|rehne do|nahi|नहीं|रद्द|छोड़ो)[.! ]*$/.test(q);
    const request = /\b(store|stort|stroe|stoor|stor|shop|dukan|dukkan|dukaan|brand|business)\b/.test(q) && /\b(name|naam|suggest|suggestion|recommend|idea|better|good|accha|achha|behtar|rakh|set|change|bad|badiya)\b/.test(q)
      || /\b(name|naam)\b/.test(q) && /\b(suggest|suggestion|recommend|kya rakhu|rakhna|better|good|accha|achha|behtar)\b/.test(q) && !/\b(product|listing|title|description|tag)\b/.test(q)
      || /(?:स्टोर|दुकान|व्यवसाय).{0,18}(?:नाम|नाम सुझ|अच्छा|रखूं|रखना)|(?:नाम|नाम सुझ).{0,20}(?:स्टोर|दुकान|व्यवसाय)/.test(q);
    if (!wizard && !(inSellerDashboard && request)) return null;
    if (!hasSignedInAccount() || currentRole() !== 'seller') {
      helpConversation.storeNameWizard = null;
      return {text: helpText('Store ka naam suggest ya set karne ke liye apne seller account se sign in karein.', 'Sign in to your seller account to get or set a store-name suggestion.')};
    }
    if (cancel) {
      helpConversation.storeNameWizard = null;
      return {text: helpText('Theek hai, store-name suggestion rok diya. Koi setting nahi badli.', 'Okay, I stopped the store-name flow. No settings were changed.')};
    }
    if (!wizard) {
      helpConversation.storeNameWizard = {stage:'details', round:0};
      return {text: helpText('Aap abhi kaunsa product ya service bechte hain, aur aapke customer kaun hain? Yeh bata dein, phir main kuch store-name ideas dunga.', 'What do you sell, and who are your customers? Share that and I’ll suggest some store-name ideas.')};
    }
    if (wizard.stage === 'details') {
      if (raw.trim().length < 4 || /^(?:yes|haan|han|suggest|name|naam|ok|okay|theek|thik)$/i.test(q)) return {text: helpText('Thoda detail dein—jaise “reels templates aur editing tools, naye creators ke liye”.', 'Please add a little detail, for example “reels templates and editing tools for new creators”.')};
      wizard.details = raw.trim().slice(0, 500);
      wizard.stage = 'choose';
      wizard.round = 0;
      wizard.ideas = storeNameIdeas(wizard.details, wizard.round);
      return {text: helpText(`Aapke jawab se kuch ideas:
${wizard.ideas.map((idea, index) => `${index + 1}. ${idea}`).join('\n')}\n\nKoi number choose karein, ya “more suggestions” likhein. Naam/handle available hai ya nahi, publish se pehle check karein.`, `Here are a few ideas based on what you shared:
${wizard.ideas.map((idea, index) => `${index + 1}. ${idea}`).join('\n')}\n\nChoose a number, or ask for “more suggestions”. Check name and handle availability before publishing.`), quickReplies:['1','2','3']};
    }
    if (wizard.stage === 'choose') {
      if (/\b(more|another|different|better|good|accha|achha|behtar|pasand|not good|dont like|don't like|aur|kuch aur|sahi nahi|suggest|recommend)\b/.test(q) || /और|दूसरे|बेहतर|अच्छे|पसंद नहीं/.test(q)) {
        wizard.round += 1;
        wizard.ideas = storeNameIdeas(wizard.details, wizard.round);
        return {text: helpText(`Yeh kuch aur options hain:\n${wizard.ideas.map((idea, index) => `${index + 1}. ${idea}`).join('\n')}\n\nKoi number choose karein.`, `Here are more options:\n${wizard.ideas.map((idea, index) => `${index + 1}. ${idea}`).join('\n')}\n\nChoose a number.`), quickReplies:['1','2','3']};
      }
      if (/^(?:change details|details badlo|badalna hai|correct|edit)$/i.test(q)) { wizard.stage='details'; return {text:helpText('Theek hai—kya bechte hain aur kis ke liye, sahi details batayein.','Sure—tell me the corrected products and audience.')}; }
      const selected = q.match(/^(?:option|number|no|#)?\s*([1-5])(?:\s*(?:wala|waala|number))?$/i);
      let name = selected ? wizard.ideas[Number(selected[1]) - 1] : wizard.ideas.find(idea => helpNormalize(raw) === helpNormalize(idea));
      if (!name) return {text: helpText('List mein se 1–5 choose karein, ya aur options maangein.','Choose 1–5 from the list, or ask for more options.'), quickReplies:['1','2','3']};
      wizard.selected = name;
      wizard.stage = 'confirm';
      return {text: helpText(`Aapne “${name}” chuna. Kya main ise aapke store name ke roop mein set kar doon? “Set this name” likhein, ya cancel karein.`, `You chose “${name}”. Should I set this as your store name? Reply “Set this name” to confirm, or cancel.`), quickReplies:['Set this name','Cancel']};
    }
    if (wizard.stage === 'confirm') {
      if (/^(?:yes|y|ok|okay|set|set it|set this name|haan(?:\s+set(?:\s+kar(?:\s+do)?)?)?|han(?:\s+set(?:\s+kar(?:\s+do)?)?)?|ha(?:\s+set(?:\s+kar(?:\s+do)?)?)?|kar do|set kar(?: do)?|rakh do|isko set kar(?: do)?|ise set kar(?: do)?|bilkul|theek hai|thik hai|हाँ(?:\s+इसे सेट कर दो)?|हां(?:\s+इसे सेट कर दो)?|सेट कर दो)[.! ]*$/.test(q)) {
        const name = wizard.selected;
        helpConversation.storeNameWizard = null;
        commitConfirmedStoreName(name);
        return {text: helpText(`Theek hai, “${name}” set karne ke liye Store settings khol raha hoon.`, `Okay, opening Store settings to set “${name}”.`)};
      }
      if (/^(?:no|nahi|nahin|change|change name|another|badlo|नहीं|बदलें)(?:[ ,].*)?$/.test(q)) {
        wizard.stage = 'choose';
        if (/\b(better|good|another|different|more|accha|achha|pasand|not good|dont like|don't like)\b|बेहतर|अच्छे|पसंद नहीं/.test(q)) {
          wizard.round += 1;
          wizard.ideas = storeNameIdeas(wizard.details, wizard.round);
          return {text: helpText(`Koi baat nahi—yeh kuch aur options hain:\n${wizard.ideas.map((idea, index) => `${index + 1}. ${idea}`).join('\n')}`, `No problem—here are some more options:\n${wizard.ideas.map((idea, index) => `${index + 1}. ${idea}`).join('\n')}`), quickReplies:['1','2','3']};
        }
        return {text: helpText('Koi baat nahi. List se doosra number choose karein ya aur ideas maangein.', 'No problem. Choose another number or ask for more ideas.'), quickReplies:['1','2','3']};
      }
      return {text: helpText(`“${wizard.selected}” set karne ke liye “Set this name” likhein, ya cancel karein.`, `Reply “Set this name” to set “${wizard.selected}”, or cancel.`), quickReplies:['Set this name','Cancel']};
    }
    return null;
  }

  // Narrow, local intents. Never read shared order state as authoritative private data.
  function earningHelp(q) {
    const E = (h,e,d) => ({text: helpConversation.hindi && helpConversation.script === 'dev' && d ? d : helpText(h,e)});
    const list = /\b(earn|earning|earnings|income|kamai|kama\w*|paise?\s*(?:kaise|kes?e)|make money|earn money)\b|कमाई|कमा|पैसे.*कैसे/.test(q);
    const method = /\b(how|ways?|kaise|kese|kaisa|karu|kare|karna|sakte|sakti|sakta|start|shuru|yaha|yahaan|here|on sale\s*earn|sale\s*earn)\b|कैसे|तरीक|यहां|यहाँ/.test(q);
    const calc = /\b(calculat\w*|estimate|hisaab|hisab|per sale|commission rate|kitna milega)\b|कैलकुलेटर|हिसाब/.test(q) || /\d+\s*(?:%|rs|rupees|buyers?|customers?)/.test(q);
    const num = q.match(/(?:^|\s)([1-4१-४])(?:\s|$)/);
    const more = /\b(detail\w*|explain|about|bata\w*|samjha\w*|aur|more|tell|how|kaise|kese|wala|waala|wali|option|way|first|second|third|fourth)\b|बारे|विस्तार|बताए|बताओ|समझ|वाला|तरीक|पहला|दूसरा|तीसरा|चौथा/.test(q);
    let n = num ? ({'१':1,'२':2,'३':3,'४':4}[num[1]] || Number(num[1])) : 0;
    if (!n && /\b(first|pehla|pahla)\b|पहला|पहले/.test(q)) n=1;
    if (!n && /\b(second|dusra|doosra)\b|दूसरा/.test(q)) n=2;
    if (!n && /\b(third|tisra|teesra)\b|तीसरा/.test(q)) n=3;
    if (!n && /\b(fourth|chautha)\b|चौथा/.test(q)) n=4;
    if (!n && /\b(referral|refreal|referal|refferal|refer|invite)\b|रेफरल/.test(q) && (more || list)) n=2;
    if (!n && /\b(partner program|partner earnings|partner marketing)\b|पार्टनर/.test(q) && (more || list)) n=3;
    if (!n && /\b(collab|collaboration|collaborate)\b|कोलैब|सहयोग/.test(q) && (more || list)) n=4;
    if (!n && helpConversation.earningTopic && /^(?:aur|or|and|more)?\s*(?:detail\w*|explain|bata\w*|samjha\w*|more)(?:\s|$)|और.*(?:बत|विस्तार)|विस्तार से/.test(q)) n=helpConversation.earningTopic;
    if (n && ((num && helpConversation.earningOptions) || (!num && more) || (helpConversation.earningTopic && !num))) {
      helpConversation.earningTopic=n;
      const hi=[
        '🛍️ Product listing se kamai\n1. Seller account se Seller Dashboard → Add Product kholen.\n2. Apne rights wala digital product chun kar title, category, description aur image bharein.\n3. Price aur delivery details set karein; sab check karke publish karein. Approval ya plan limits lagu ho sakti hain.\n4. Listing ko relevant audience tak pahunchayein. Eligible sale ke baad applicable fees aur payout terms ke hisaab se earning hoti hai.\n\n💡 Kamai guaranteed nahi hai. Dashboard par current rules aur payout details check karein.',
        '🔗 Referral se kamai\nSeller Dashboard → Referral Program mein apna code dekhein aur share karein. Koi vyakti eligible plan/payment ke liye code use kare to applicable terms ke hisaab se referral reward mil sakta hai. Current rate, eligibility aur status wahi check karein; reward guaranteed nahi hai.',
        '📣 Partner program\nPartner Earnings mein apna partner link aur available promotion resources dekhein. Creators tak link ko sachchi jaankari ke saath pahunchayein. Eligible activity par program ke current rules ke mutabik reward mil sakta hai. Dashboard par eligibility aur terms check karein.',
        '🤝 Collaboration\nPartner Earnings ya Referral Program se Collab request ka option kholen. Apna idea aur kaise milkar kaam karna chahte hain batayein; request par aaya reply wahi check karein. Collaboration ya earning approval aur agreed terms par depend karti hai; guaranteed nahi hai.'
      ];
      const en=[
        '🛍️ Earn by listing a product\n1. Sign in as a seller and open Seller Dashboard → Add Product.\n2. Choose a digital product you have rights to sell; add its title, category, description and image.\n3. Set the price and delivery details, review and publish. Approval or plan limits may apply.\n4. Share the listing with a relevant audience. Eligible sales may generate earnings after applicable fees, subject to payout terms.\n\n💡 Earnings are not guaranteed; check current dashboard rules.',
        '🔗 Referral earnings\nOpen Seller Dashboard → Referral Program and share your referral code. An eligible plan/payment using it may earn a reward under the current terms. Check the current rate, eligibility and status there; rewards are not guaranteed.',
        '📣 Partner program\nOpen Partner Earnings to find your partner link and available promotional resources. Share accurate information with relevant creators. Eligible activity may earn rewards under the current program terms; check eligibility in the dashboard.',
        '🤝 Collaboration\nOpen the Collab request option in Partner Earnings or Referral Program. Explain your idea and how you would work together, then check for a reply there. Collaboration and any earnings depend on approval and agreed terms.'
      ];
      const dev=[
        '🛍️ प्रोडक्ट लिस्ट करके कमाई\n1. सेलर अकाउंट से Seller Dashboard → Add Product खोलें।\n2. जिस डिजिटल प्रोडक्ट को बेचने का अधिकार है, उसका नाम, कैटेगरी, विवरण और तस्वीर भरें।\n3. कीमत और डिलीवरी की जानकारी सेट करके जाँचें और पब्लिश करें। अप्रूवल या प्लान की सीमा लागू हो सकती है।\n4. लिस्टिंग को सही ऑडियंस तक पहुँचाएँ। पात्र बिक्री पर लागू फीस और पेआउट नियमों के अनुसार कमाई हो सकती है।\n\n💡 कमाई की गारंटी नहीं है। मौजूदा नियम डैशबोर्ड पर जाँचें।',
        '🔗 रेफरल से कमाई\nSeller Dashboard → Referral Program में अपना कोड देखें और शेयर करें। कोई व्यक्ति पात्र प्लान या पेमेंट में कोड इस्तेमाल करे तो नियमों के अनुसार रिवॉर्ड मिल सकता है। मौजूदा रेट, पात्रता और स्टेटस वहीं देखें।',
        '📣 पार्टनर प्रोग्राम\nPartner Earnings में अपना लिंक और उपलब्ध प्रमोशन सामग्री देखें। सही जानकारी के साथ क्रिएटर्स तक लिंक पहुँचाएँ। पात्र गतिविधि पर मौजूदा नियमों के अनुसार रिवॉर्ड मिल सकता है।',
        '🤝 कोलैबोरेशन\nPartner Earnings या Referral Program में Collab request खोलें। अपना आइडिया और साथ काम करने का तरीका बताएँ; जवाब वहीं देखें। कोलैब और कमाई अप्रूवल और तय शर्तों पर निर्भर हैं।'
      ];
      return E(hi[n-1],en[n-1],dev[n-1]);
    }
    if (list && method && !calc && !/\b(my|mera|meri|mere|balance|payout|withdraw|history)\b|मेरा|मेरी|निकासी/.test(q)) {
      helpConversation.earningOptions=true; helpConversation.earningTopic=null; helpConversation.pendingProducts=false; helpConversation.choices=[]; helpConversation.productId=null;
      return E('💰 SaleEarn par earning ke 4 tareeqe:\n1️⃣ Apna digital product list karke bechein.\n2️⃣ Referral code share karein; eligible activity par reward mil sakta hai.\n3️⃣ Partner program mein marketing karke eligible rewards paayein.\n4️⃣ Collaboration ke liye request bhejein aur agreed terms par kaam karein.\n\n👉 Kisi bhi option ka number poochhiye, jaise “1 wale ke baare mein detail mein batao”. Earnings aur eligibility current terms par depend karti hain.',
        '💰 Four ways to earn on SaleEarn:\n1️⃣ List and sell your own digital product.\n2️⃣ Share a referral code for eligible rewards.\n3️⃣ Market through the partner program for eligible rewards.\n4️⃣ Request a collaboration and work under agreed terms.\n\n👉 Ask about an option, for example “Tell me more about 1”. Earnings and eligibility depend on current terms.',
        '💰 SaleEarn पर कमाई के 4 तरीके:\n1️⃣ अपना डिजिटल प्रोडक्ट लिस्ट करके बेचें।\n2️⃣ रेफरल कोड शेयर करें; पात्र गतिविधि पर रिवॉर्ड मिल सकता है।\n3️⃣ पार्टनर प्रोग्राम में मार्केटिंग से पात्र रिवॉर्ड पाएँ।\n4️⃣ कोलैब की रिक्वेस्ट भेजकर तय शर्तों पर काम करें।\n\n👉 किसी भी विकल्प का नंबर पूछें, जैसे “1 वाले के बारे में विस्तार से बताओ”। कमाई मौजूदा शर्तों पर निर्भर है।');
    }
    return null;
  }
  function privateAccountHelp(q) {
    if (helpConversation.pendingProducts && /^(?:1|१|purchased products|bought products|kharide|खरीदे)(?:\s|$)/.test(q)) {
      helpConversation.pendingProducts=false; q='my purchased products';
    } else if (helpConversation.pendingProducts && /^(?:2|२|listed products|seller products|मेरी लिस्टिंग)(?:\s|$)/.test(q)) {
      helpConversation.pendingProducts=false; return ownProductsAnswer();
    }
    else if (helpConversation.pendingProducts) helpConversation.pendingProducts=false;
    const own=/\b(my|mine|i|i ve|i have|maine|mene|main|mai|mera|mare|meri|mere|apna|apne|apni)\b|मेरा|मेरे|मेरी|मैंने|अपने/.test(q);
    if (!own) return null;
    const E=(h,e,routeAction)=>({text:helpText(h,e),routeAction});
    if (/\b(score|skor)\b|स्कोर/.test(q)) {
      if (!hasSignedInAccount()) return E('🔐 Apna score dekhne ke liye pehle sign in karein.','🔐 Please sign in to check your score.');
      const u=currentUser(), seller=u?.sellerId && appState()?.sellers?.[String(u.sellerId)];
      const v=u?.sellerId ? (seller?.score ?? u.score) : null;
      if (v === null || v === undefined || v === '' || !Number.isFinite(Number(v)) || Number(v)<0 || Number(v)>100) return E('📊 Aapka score abhi account data mein available nahi hai. Seller profile par check karein; zarurat ho to Support se poochhein.','📊 Your score is not currently available in the loaded account data. Check your seller profile or contact Support.');
      return E(`📊 Aapke loaded account ka score: ${Number(v)}/100. Yeh latest server value se alag ho sakta hai; seller profile par verify karein.`,`📊 Your loaded account score: ${Number(v)}/100. It may not be the latest server value; verify it on your seller profile.`);
    }
    const products=/\b(product|products|item|items|order|orders|purchase|purchases|asset|assets)\b|प्रोडक्ट|उत्पाद|ऑर्डर|खरीद/.test(q);
    const bought=/\b(buy|bought|buyed|purchas\w*|kharid\w*|khareed\w*|liye|liya|bikhe)\b|खरीद|लिए/.test(q);
    const purchaseQuestion = /\b(what|which|list|how many|kitne|kitni|kitna|ab tak|kya)\b|क्या|कितने|कितनी|अब तक/.test(q);
    if (bought && (products || purchaseQuestion)) {
      if (!hasSignedInAccount()) return E('🔐 Apne purchases dekhne ke liye pehle sign in karein.','🔐 Sign in first to view your purchases.');
      return {text:helpText('🛍️ Main is build mein aapki purchases ya paid price ko securely verify nahi kar sakta. My Account → Orders mein successful orders aur har order ki price check karein; mismatch ho to Support se sampark karein.','🛍️ I cannot securely verify your purchases or paid prices in this build. Check successful orders and each order’s price in My Account → Orders; contact Support about a mismatch.'),routeAction:'myAccount'};
    }
    if (products && /\b(saved|save|wishlist|wish list|bookmarked|favourite|favorite)\b|सेव|पसंदीदा/.test(q)) {
      if (!hasSignedInAccount()) return E('🔐 Saved products dekhne ke liye sign in karein.','🔐 Sign in to view saved products.');
      return {text:helpText('🔖 Main saved items ki private list yahan se verify nahi kar sakta. My Account kholkar Saved/Wishlist section dekhein.','🔖 I cannot securely verify your private saved-items list here. Open My Account and check Saved/Wishlist.'),routeAction:'myAccount'};
    }
    if (/\b(cart|basket)\b|कार्ट/.test(q) && /\b(product|products|item|items|count|many|total|bill|amount|price|kitn|kitna|kitni|how much)\b|कितने|कितना|बिल/.test(q)) {
      if (!hasSignedInAccount()) return E('🔐 Cart check karne ke liye sign in karein.','🔐 Sign in to check your cart.');
      return {text:helpText('🛒 Main aapke cart ke products ya total ko securely verify nahi kar sakta. Cart kholkar item count aur checkout se pehle final bill check karein.','🛒 I cannot securely verify your cart items or total here. Open Cart to check the item count and final bill before checkout.'),routeAction:'cart'};
    }
    if (products && /\b(my|mine|mera|mare|meri|mere|apna|apne|apni)\b|मेरा|मेरे|मेरी|अपने/.test(q) && !/\b(sell|selling|seller|listed|listing|listings|bech\w*|upload\w*|add|price|title|description|tags?)\b|बेच|लिस्ट/.test(q)) {
      helpConversation.pendingProducts=true; helpConversation.earningOptions=false; helpConversation.earningTopic=null;
      return E('🛍️ Aap kaunse products pooch rahe hain?\n1️⃣ Jo aapne kharide hain\n2️⃣ Jo aapne seller ke roop mein list kiye hain\n\nBas “purchased products” ya “my listed products” likhiye.','🛍️ Which products do you mean?\n1️⃣ Products you purchased\n2️⃣ Products you listed as a seller\n\nPlease say “purchased products” or “my listed products”.');
    }
    return null;
  }
  function helpAnswer(question) {
    const raw = String(question || '').trim();
    const q = helpNormalize(raw).replace(/\b(?:fand|fined)\b/g,'find').replace(/\b(?:prodect|prodcut|produt)\b/g,'product');
    if (/\b(english|angrezi)\b|अंग्रेजी/.test(q) && /\b(speak|talk|reply|answer|bol|bolo|baat|bat|me|mein|in)\b|बोल|बात/.test(q)) { helpConversation.hindi = false; helpConversation.script = 'en'; }
    else if (/[\u0900-\u097f]/.test(raw)) { helpConversation.hindi = true; helpConversation.script = 'dev'; }
    else if (helpHindi(raw) || /\b(hindi|hinglish)\b/.test(q)) { helpConversation.hindi = true; helpConversation.script = 'roman'; }
    else if (/\b(how|what|where|why|which|please|tell me|can i|could i|do i|have i|my|purchased)\b/.test(q)) {helpConversation.hindi=false; helpConversation.script='en';}
    const hi = (a, b) => helpText(a, b);
    const role = currentRole();
    const products = publicHelpProducts();
    const say = (h, e, guideId) => ({text: hi(h, e), guideId});
    if ((/\b(image|images|photo|picture|thumbnail|cover|poster|banner|tasveer|chitra)\b|इमेज|फोटो|तस्वीर|चित्र/.test(q)) && (/\b(generate|create|make|bana\w*|banwa\w*|design|ai|chatgpt)\b|बना|जनरेट|डिज़ाइन/.test(q))) {
      return {text:hi('🖼️ Image banane ke liye ChatGPT kholiye. Wahan apna product aur image style batayein; koi private link ya account details share na karein. Image download karke Files & Details mein upload karein.','🖼️ Open ChatGPT to create an image. Describe your product and desired style there; do not share private links or account details. Download the image and upload it in Files & Details.'), linkUrl:'https://chatgpt.com/',linkLabel:'Open ChatGPT for image ↗'};
    }
    const privateAnswer = privateAccountHelp(q); if (privateAnswer) {helpConversation.earningOptions=false; helpConversation.earningTopic=null; return privateAnswer;}
    const earningAnswer = earningHelp(q); if (earningAnswer) return earningAnswer;
    if (helpConversation.earningOptions && !/^(?:[1-4१-४]|aur|more|detail|explain|first|second|third|fourth)\b/.test(q)) { helpConversation.earningOptions=false; helpConversation.earningTopic=null; }
    if (currentRoute()==='dashboard/add3' && /\b(price|pricing|daam|keemat|kimat)\b|कीमत|दाम/.test(q) && /\b(how|set|choose|kya|kaise|kese)\b|कैसे|क्या/.test(q)) return say('💰 Original aur current price apni product value aur audience ke hisaab se set karein. Preview mein discount aur apne current plan ki fee check karein. Publish se pehle sab confirm karein; sales ya kamai guaranteed nahi hai.','💰 Set the original and current price based on your product and audience. Review the discount preview and current plan fee before publishing. Sales or earnings are not guaranteed.');
    const storeNameAnswer = storeNameHelp(raw,q); if (storeNameAnswer) return storeNameAnswer;
    const listingWizardAnswer = currentRole() === 'seller' && currentRoute().startsWith('dashboard/') ? listingHelp(raw,q) : null; if (listingWizardAnswer) return listingWizardAnswer;
    const kind = helpPageKind();
    const pageProduct = helpCurrentProduct();
    const namedProduct = products.find(p => { const title = helpNormalize(p.title); return title.length >= 4 && q.includes(title); });
    const selectedProduct = namedProduct || pageProduct || products.find(p => String(p.id) === helpConversation.productId);
    const pageSeller = helpCurrentSeller();
    if (/^(?:cancel|stop|chhodo|chodo|rehne do|cancel karo)$/.test(q) && helpConversation.listingPending) {helpConversation.listingPending=false;return say('Theek hai, listing draft rok diya. Ab kya madad chahiye?', 'Okay, I stopped the listing draft. What would you like to do next?');}
    if (/^(?:naam|name|nam)(?: only| hi| batao| bata| bataiye)?$|^(?:only )?name$/.test(q) && helpConversation.lastAccountName) return {text:helpConversation.lastAccountName};
    const account=accountAnswer(q); if(account) {if (/\b(name|naam|nam)\b|नाम/.test(q)) helpConversation.lastAccountName=String(currentUser()?.name || '').trim(); helpConversation.listingPending=false; return account;}
    if (/\b(kitne|kitni|how many|number of|count)\b/.test(q) && /\b(page|pages|paj|panna)\b|पेज|पन्ने/.test(q)) {helpConversation.listingPending=false;return say('Mere paas website ke sabhi pages ki verified count nahi hai. Pages login aur role ke hisaab se bhi badal sakte hain. Aap kisi page ya menu ke baare mein pooch sakte hain.', 'I do not have a verified count of all website pages. Pages can vary by account and role. Ask me about a page or menu instead.');}
    if (/^(?:arey|are|oy|oye|sun|suno|hello|hi|reply to de|kya kar raha hai|kya kar rahe ho)(?:\s+(?:oy|oye|sun|suno|ji))?$/.test(q)) {helpConversation.listingPending=false;return say('Ji, main sun raha hoon. Aap kya jaan-na chahte hain?', 'I am listening. What would you like to know?');}
    if (!helpConversation.choices.length && /\b(best|top|accha|achha|behtar)\b/.test(q) && /\b(one|ek|ak|1)\b/.test(q)) return say('Aapko kis topic ka product chahiye aur budget kya hai? Main matching options dhoondhne mein madad karunga.', 'What topic and budget are you looking for? I can help find matching options.');
    if (helpConversation.choices.length && /\b(best|top|accha|achha|behtar)\b/.test(q) && !/\b(product|listing|website|site)\b/.test(q)) {helpConversation.listingPending=false;return say('Inmein se best aapki zarurat par depend karega. Topic aur budget bataiye, ya kisi ek ka number choose karein. Mere paas verified quality ranking nahi hai.', 'The best choice depends on your needs. Share your topic and budget, or choose a number. I do not have a verified quality ranking.');}
    if (helpConversation.choices.length && /\b(inme|inmein|isme|isme se|among these|from these)\b/.test(q) && /\b(ek|ak|one|1|choose|select|pick)\b/.test(q)) {const pick=products.find(p=>String(p.id)===helpConversation.choices[0]); if(pick){const result=helpShowProduct(pick);result.text=hi('Udaharan ke liye pehla option dekh sakte hain. Mere paas ise sabse best kehne ke liye verified rating nahi hai.','You could consider the first option as an example; I do not have verified ratings to call it the best.');return result;}}

    const arithmetic=earningsAnswer(raw); if(arithmetic) return arithmetic;
    if (/\b(calculat(?:e|or|ion)|estimat(?:e|or)|hisab|hisaab|calculator)\b|कैलकुलेटर|हिसाब/.test(q) && /\b(earn|earning|income|kamai|sales|sale|price|prise|commission|hisab|hisaab)\b|कमाई|कीमत|कमीशन|हिसाब/.test(q)) return {text:'Price, buyers aur commission daalein:',calculator:true};
    if ((/\b(my|mere|meri|mera|maine|mene|apne|apna|apni)\b|मेरे|मेरी|अपने/.test(q)) && (/\b(products?|listings?|items?)\b|प्रोडक्ट|उत्पाद/.test(q)) && !(/\b(price|prise|description|title|tags?|list kaise|how to list|add)\b|कीमत|टाइटल|विवरण|टैग/.test(q))) return ownProductsAnswer();
    const earnIntent = /\b(earn|earning|earnings|income|kamai|kama|kamaunga|kamaunga|kamaungi|kamaun|kamaoge|kamaega|kamaenge|kama sakta|kama sakti|kama lunga|kitna milega)\b|कमाई|कमा/.test(q);
    if (earnIntent && /\b(kitna|kitni|kitne|how much|estimate|hisaab|hisab)\b|कितना|कितनी|हिसाब/.test(q)) return {text:hi('Kamai ka pakka wada nahi kiya ja sakta. Product price, buyers aur apne plan ki commission chun kar estimate dekhein:', 'Earnings cannot be guaranteed. Enter your price, buyers and plan commission for an estimate:'),calculator:true};
    const promoteIntent = /\b(promot\w*|pramot\w*|pramote|marketing|market kar|advertis\w*|ads?|share|traffic|reach|viral)\b|प्रमो|प्रचार|विज्ञापन|शेयर/.test(q);
    const videoIntent = /\b(video|videos|reels?|shorts?|clip|content|वीडियो)\b|रील|वीडियो|शॉर्ट/.test(q);
    if (videoIntent && /\b(minute|minutes|second|seconds|length|duration|lamba|lambi|kitne min|kitni der|kitna time|long|duration)\b|मिनट|सेकंड|लंबाई|कितनी देर/.test(q)) return say('Short video ke liye 15–30 seconds se shuru karke 30–60 seconds bhi test karein; zarurat ho to detail ke liye longer video banayein. Pehle 2–3 seconds mein clear hook rakhein. Platform limits aur audience retention dekhkar length badlein—koi fixed length ya views ki guarantee nahi hai.','Try 15–30 seconds for a short video and test 30–60 seconds too; use a longer video when detail needs it. Give a clear hook in the first 2–3 seconds. Adjust for platform limits and audience retention; no length guarantees views.');
    if (videoIntent && /\b(kaisa|kaise|kaisi|bana\w*|make|create|idea|script|format|how|kya)\b|कैस|बन|स्क्रिप्ट|आइडिया/.test(q)) return say('Video ka simple format:\n1. Shuru mein audience ki problem ya sawal batayein.\n2. Product ka ek sachcha benefit aur chhota demo dikhayein.\n3. End mein clear call-to-action: listing link dekhein.\n4. Saaf audio, readable captions aur vertical frame rakhein; apne rights wale visuals/music hi use karein.','A simple video structure:\n1. Open with the audience’s problem.\n2. Show one accurate benefit and a short demo.\n3. End with a clear call to view the listing.\n4. Use clear audio, readable captions and vertical framing; use only visuals and music you have rights to.');
    if (promoteIntent && /\b(kaha|kahan|kidhar|where|platform|jagah|channel|instagram|youtube|whatsapp|facebook)\b|कहां|कहाँ|किधर|जगह/.test(q)) return say('Apni audience jahan active ho wahan shuru karein: Instagram Reels, YouTube Shorts, relevant Facebook communities ya permission-based WhatsApp groups. Apni profile/bio mein product link rakhein. Har community ke rules follow karein; spam na karein.','Start where your audience spends time: Instagram Reels, YouTube Shorts, relevant Facebook communities or permission-based WhatsApp groups. Put the product link in your profile or bio, follow community rules and avoid spam.');
    if (promoteIntent) return say('Product promote karne ke liye:\n1. Pehle target audience aur unki problem samjhein.\n2. Product ka useful demo ya short video banayein aur sachche benefits batayein.\n3. Relevant social channels par share karke listing ka link dein; spam na karein.\n4. Views, link clicks aur sales track karke alag hooks test karein. Paid ads se pehle budget aur terms check karein; sales guaranteed nahi hain.','To promote your product:\n1. Define your audience and their problem.\n2. Share a useful demo or short video with accurate benefits.\n3. Post on relevant channels and link to your listing without spamming.\n4. Track views, clicks and sales, then test different hooks. Check your budget and terms before paid ads; sales are not guaranteed.');
    if (/\b(sales? nahi|bikri nahi|sale nahi|no sales|not selling|buyers? nahi|customer nahi)\b|बिक्री नहीं|खरीदार नहीं/.test(q)) return say('Pehle listing ka title, image, price aur description check karein. Relevant audience tak useful demo pahunchayein, link sahi khul raha hai ya nahi dekhein aur views se sales tak har step track karein. Ek baar mein ek cheez badal kar test karein; result guaranteed nahi hai.','Review your listing title, image, price and description. Share a useful demo with the right audience, check the link and measure views through to sales. Test one change at a time; results are not guaranteed.');
    if ((/\b(product|products|listing|item)\b|प्रोडक्ट|उत्पाद/.test(q)) && (/\b(list|listing|add|upload|publish|list kar|kaise list)\b|लिस्ट|जोड़|अपलोड/.test(q)) && (/\b(kaise|how|karo|karu|kare|karna|karun|steps)\b|कैसे|करें/.test(q))) return {text:hi('1. Seller Dashboard → Add Product kholen.\n2. Title, category, tags aur description bharein; rights confirm karein.\n3. Image, files aur delivery details add karein.\n4. Price set karein, sab check karein aur draft save ya publish karein.','1. Open Seller Dashboard → Add Product.\n2. Enter title, category, tags and description; confirm your rights.\n3. Add images, files and delivery details.\n4. Set the price, review, then save a draft or publish.'),guideId:role === 'seller' ? 'productListing' : undefined,routeAction:'startSelling'};
    if (/(?:\b(?:hindi|hinglish)\b|हिंदी|हिन्दी)/.test(q) && /\b(speak|talk|reply|answer|bol|bolo|boliye|baat|bat|me|mein|kar|karo)\b|बोल|बात|जवाब/.test(q)) {
      helpConversation.hindi = true;
      return {text: helpConversation.script === 'dev' ? 'हाँ, बोलिए! आप क्या सहायता चाहते हैं?' : 'Haan, boliye! Aap kya sahayata chahte hain?'};
    }
    if (/\b(english|angrezi)\b|अंग्रेजी/.test(q) && /\b(speak|talk|reply|answer|bol|bolo|baat|bat|me|mein|in)\b|बोल|बात/.test(q)) return {text: 'Sure! I can reply in English. How can I help you?'};
    if (/\b(who (made|created|built|developed)|who is (your|the) (creator|developer)|kisne (banay|banaya|bnaya|banayi|banaya hai)|kaun banaya|kise banaya)\b|किसने बनाया|किसने बनाय/.test(q)) return say('Is chatbot ko SaleEarn.com ki team ne banaya hai.', 'This chatbot was made by the SaleEarn.com team.');
    const wantsLink = /\b(link|url|address|website ka pata|site ka pata)\b|लिंक|वेबसाइट का पता/.test(q);
    if (wantsLink) {
      if (/\b(dashboard|dashbord|deshboard|deshbord)\b|डैशबोर्ड/.test(q)) return {text: hi('Seller Dashboard ka link:', 'Seller Dashboard link:'), linkUrl: helpSiteLink('dashboard/overview'), linkLabel: 'Seller Dashboard'};
      if (/\b(this product|product|listing|is product|ye product)\b|प्रोडक्ट|उत्पाद/.test(q) && selectedProduct) return {text: hi('Product ka link:', 'Product link:'), linkUrl: helpSiteLink('product/' + encodeURIComponent(String(selectedProduct.id))), linkLabel: 'Open product'};
      if (/\b(store|seller|dukaan|shop)\b|स्टोर|दुकान/.test(q) && pageSeller) return {text: hi('Is store ka link:', 'This store link:'), linkUrl: helpSiteLink('seller/' + encodeURIComponent(pageSeller.id)), linkLabel: pageSeller.name};
      return {text: hi('SaleEarn website ka link:', 'SaleEarn website link:'), linkUrl: 'https://saleearn.com/', linkLabel: 'saleearn.com'};
    }
    if (kind === 'seller' && /\b(store|seller|shop|dukaan|dukan|is store|this store)\b|स्टोर|दुकान|विक्रेता/.test(q)) {
      if (!pageSeller) return say('Store details abhi load nahi hui hain. Thodi der baad phir poochhein.', 'Store details are still loading. Please try again shortly.');
      if (/\b(product|products|listing|listings|items|dikhao|dikha|show|available|milte|kya kya)\b|प्रोडक्ट|उत्पाद|दिखाओ/.test(q)) {
        const listing = products.filter(p => String(p.sellerId || '') === pageSeller.id);
        if (!listing.length) return say('Is store ki public listings abhi nahi mili ya load nahi hui hain.', 'No public listings from this store are available or loaded right now.');
        return helpChooseProducts(helpRankProducts(listing), hi(`${pageSeller.name} ki public listings:`, `Public listings from ${pageSeller.name}:`));
      }
      const bio = pageSeller.bio.replace(/<[^>]*>/g, ' ').replace(/https?:\/\/\S+/gi, '').replace(/\s+/g, ' ').trim();
      return {text: `${hi('Store', 'Store')}: ${pageSeller.name}${bio ? '\n' + hi('Store ke baare mein', 'About the store') + ': ' + bio.slice(0, 400) : ''}`};
    }
    if (/\b(partner earnings|referral earning|partner rewards|referral program)\b|पार्टनर अर्निंग|रेफरल/.test(q)) return say('Partner Earnings page par referral activity aur rewards dekhe ja sakte hain. Wahan dikhayi gayi eligibility aur terms check karein; main reward amount ya status verify nahi kar sakta.', 'The Partner Earnings page shows referral activity and rewards. Check the eligibility and terms shown there; I cannot verify a reward amount or status.');
    const productQuestion = /\b(price|prise|prize|cost|rate|how much|kitne|kitna|kitni|daam|dam|keemat|kimat|costs|priced)\b|कीमत|दाम|कितने|कितना|कितनी/.test(q);
    const productFileQuestion = /\b(file|files|document|documents|download)\b.{0,24}\b(size|name|names|naam|count|number|many|kitne|kitni|kitna|hai)\b|\b(how many files?|kitne files?|kitni files?|file names?|file name|file size|file count|filename|files included)\b|फ़ाइल|फाइल/.test(q) && /\b(size|name|names|naam|count|number|many|kitne|kitni|kitna|hai|kya|batao|bataiye|file|files)\b|फ़ाइल|फाइल/.test(q);
    const productTitleQuestion = /\b(title|heading|product name|name of (?:this|the) product|iska title|is ka title|title kya)\b|शीर्षक|टाइटल/.test(q);
    const productDescriptionQuestion = /\b(description|describe|details|detail|desc)\b|विवरण|डिस्क्रिप्शन/.test(q);
    const productBenefitQuestion = /\b(benefit|benefits|advantage|advantages|fayda|faayda|faide|faayde|what do i get|kya milega)\b|फायदा|फायदे|लाभ|क्या मिलेगा/.test(q);
    const learningQuestion = /\b(what (will|can|do|would) (?:(?:i|we|you) )?learn|what (will|can) (i|we) get|what is (inside|included|in it)|what.s included|contents|syllabus|curriculum|sikh|seekh|sikhe|seekhne|kya milega|kya kya (hai|milega)|isme kya|is mein kya|andar kya|kya sikh|what does it include|what is in it)\b|क्या सीख|क्या मिलेगा|इसमें क्या|अंदर क्या|क्या है/.test(q);
    const sellerQuestion = /\b(who (is|sells|created) (the |this )?(seller|product|it)|who is the seller|seller (name|kaun)|seller kaun|kisne (becha|banaya product))\b|विक्रेता कौन|सेलर कौन/.test(q);
    const thisProduct = /\b(this|it|its|these|current|product|item|listing|course|isme|is|iss|iska|iski|iske|ye|yeh|uska|uski|yeh wala)\b|इस|यह|ये|उत्पाद|प्रोडक्ट|कोर्स/.test(q);
    if (selectedProduct && (namedProduct || kind === 'product' || (thisProduct && helpConversation.productId))) {
      if (productQuestion) return helpProductAnswer(selectedProduct, 'price', hi);
      if (productFileQuestion) return helpProductAnswer(selectedProduct, 'files', hi);
      if (productTitleQuestion) return helpProductAnswer(selectedProduct, 'title', hi);
      if (productDescriptionQuestion) return helpProductAnswer(selectedProduct, 'description', hi);
      if (productBenefitQuestion) return helpProductAnswer(selectedProduct, 'benefits', hi);
      if (learningQuestion) return helpProductAnswer(selectedProduct, 'included', hi);
      if (sellerQuestion) return helpProductAnswer(selectedProduct, 'seller', hi);
      if ((thisProduct || /\b(detail|details|description|about)\b/.test(q)) && /\b(what|about|detail|details|describe|description|explain|batao|bataiye|bataye|kya|jankari|information|info)\b|बताओ|बताइए|जानकारी|क्या/.test(q)) return helpProductAnswer(selectedProduct, 'detail', hi);
    }
    if (kind === 'product' && !pageProduct && (productQuestion || productFileQuestion || productTitleQuestion || productDescriptionQuestion || productBenefitQuestion || learningQuestion)) return helpProductAnswer(null, 'detail', hi);
    if (/\b(where (are|is)|how (do|can) i (see|find)|kaha|kahan|kaise)\b/.test(q) && /\b(my )?(purchases|purchase|orders|order)\b/.test(q)) return say('My Account kholkar Orders ya Purchases section dekhein. Main aapka order status verify nahi kar sakta.', 'Open My Account and check Orders or Purchases. I cannot verify your order status.');
    if (/\b(how (do|can) i (buy|purchase)|how to buy|kharidna kaise|kaise kharide|buy a product)\b|कैसे खरीद/.test(q)) return say('Product page par details aur price check karein, phir available Buy/Cart option se checkout karein. Payment confirm karne se pehle total check karein.', 'Review the product details and price, then use the available Buy/Cart option to proceed to checkout. Check the total before confirming payment.');
    const accountIssue = /\b(refund|cancel|cancellation|failed|failure|deducted|stuck|missing|not received|not working|issue|problem|help support|support|customer care|contact|complaint|scam|fraud|chargeback|otp|password)\b|रिफंड|समस्या|शिकायत|संपर्क|पासवर्ड|पैसे कट|नहीं मिला|फेल/.test(q) || /\b(paise kat|paisa kat|nahi mila|nahi aaya|nahi aa|problem|shikayat|madad chahiye)\b/.test(q);
    if (accountIssue) return say('Is mamle mein main aapke account, payment ya refund ka status verify nahi kar sakta. Account ke Help/Message Us se Support se baat karein aur samasya batayein. OTP, password ya card details chat mein share na karein.', 'I cannot verify your account, payment or refund status. Please use Help/Message Us in your account to contact Support and describe the issue. Do not share OTPs, passwords or card details here.');
    if (/^(hi+|hello+|hey+|hii+|hlo|helo|namaste|namaskar|नमस्ते|नमस्कार|हेलो|हाय|good morning|good evening)(\s+(there|ji|hello|hi|saleearn|sale earn))*$/.test(q)) return say('Namaste! 👋 Main SaleEarn ki listings aur website istemal karne mein madad kar sakta hoon. Aap kya jaan-na chahte hain?', 'Hello! 👋 I can help you find SaleEarn products and use the website. What would you like to know?');
    if (/\b(how are you|kaise ho|kaise hain|kaisi ho)\b|कैसे हो|कैसे हैं/.test(q)) return say('Main yahan aapki madad ke liye hoon! Aap kya jaan-na chahte hain?', 'I’m here to help! What would you like to know?');
    if (/^(thanks|thank you|thankyou|thx|shukriya|dhanyavad|धन्यवाद|शुक्रिया)(\s+(you|ji|so much))*$/.test(q)) return say('Khushi hui madad karke! Aur kuch poochna ho to batayein.', 'You’re welcome! Let me know if I can help with anything else.');
    if (/^(bye|goodbye|good bye|alvida|अलविदा)$/.test(q)) return say('Phir milenge! Zarurat ho to pooch lijiyega.', 'Goodbye! Feel free to ask whenever you need help.');
    if (/\b(who are you|what can you do|your name|tum kaun|aap kaun|kya kar sakte)\b|तुम कौन|आप कौन|क्या कर सकते/.test(q)) return say('Main SaleEarn ka website help assistant hoon. Products dhoondhne, listings samajhne aur website ke options batane mein madad karta hoon. Main private account ya payment status verify nahi kar sakta.', 'I’m the SaleEarn website help assistant. I can help find public listings and explain website features, but I cannot verify private account or payment status.');
    if (/\b(sale ?earn|this website|this site|ye website|yeh website)\b|वेबसाइट/.test(q) && /\b(what|about|kya|kaise|hai|work|use)\b|क्या|कैसे/.test(q)) return say('SaleEarn digital products ka marketplace hai. Yahan aap products browse karke unki listing dekh sakte hain; seller tools se product listing bhi bana sakte hain.', 'SaleEarn is a digital-products marketplace. You can browse listings and use the seller tools to create a listing.');
    if (/\b(dashboard|dashbord|deshboard|deshbord)\b/.test(q) && /\b(where|how|open|find|kaha|kahan|kidhar|kaise|khole|khul|hai)\b|कहां|कहाँ|कैसे/.test(q)) {
      return { text: hi('Seller Dashboard kholne ke liye upar Start Selling dabayein; mobile par neeche Sell dabayein. Seller account/access ki zarurat ho sakti hai.', 'To open Seller Dashboard, select Start Selling at the top, or Sell in the mobile navigation. Seller access may be required.'), routeAction: 'startSelling' };
    }
    if (/\b(sell|selling|bech|bechna|beche|list kar|listing kaise|add product|create product|list a product|product listing)\b|बेच|लिस्ट|प्रोडक्ट जोड़/.test(q) && !/\b(best|top|popular|sabse)\b/.test(q)) {
      return {text: hi('1. Seller Dashboard → Add Product kholen.\n2. Title, category, tags aur description bharein; rights confirm karein.\n3. Image, files aur delivery links add karein.\n4. Price set karein, sab check karein aur draft save ya publish karein.','1. Open Seller Dashboard → Add Product.\n2. Enter title, category, tags and description; confirm your rights.\n3. Add the image, files and delivery links.\n4. Set the price, review, then save a draft or publish.'),guideId: role === 'seller' ? 'productListing' : undefined,routeAction:'startSelling'};
    }
    if (/\b(refund|return policy|refund policy|commission|fees|fee|charges|charge|guarantee|license|licence|copyright|resell rights)\b|रिफंड|कमीशन|शुल्क|लाइसेंस/.test(q)) return say('Is baat ka pakka jawab mere paas nahi hai. Product ki listing aur website ki terms check karein, ya Help/Message Us se Support se poochhein. Main andaza nahi lagaunga.', 'I don’t have a verified answer for that. Please check the listing and website terms, or ask Support through Help/Message Us. I won’t guess.');
    if (/\b(order|orders|purchase|purchased|payout|withdraw|payment|paid|transaction|paisa|paise|bhugtan)\b|ऑर्डर|भुगतान|पेमेंट|पैसे/.test(q)) return say('Orders ya purchases dekhne ke liye apne account ka Orders/Purchases section kholen. Seller payout ke liye Payouts dekhein. Main kisi order ya payment ka asli status verify nahi kar sakta; problem ho to Help/Message Us se Support se baat karein.', 'Open Orders/Purchases in your account to review orders; sellers can check Payouts. I cannot verify an order or payment status. For an issue, contact Support through Help/Message Us.');
    if (/\b(dashboard|overview|kamai|earning|earnings|bikri|sales)\b|कमाई|बिक्री/.test(q) && !/\b(best|top|popular|sabse)\b/.test(q)) return role === 'seller' ? say('Seller overview mein Total sales, To Receive, Received aur recent orders jaise sections milte hain. Apne account ka actual data dashboard par dekhein.', 'The seller overview includes Total sales, To Receive, Received and recent orders. Check your dashboard for your actual figures.', 'sellerDashboard') : say('Seller Dashboard mein sales aur orders ki information milti hai. Main aapki personal earnings verify nahi kar sakta.', 'The Seller Dashboard shows sales and orders. I cannot verify your personal earnings.');
    if (/\b(notification|notifications|bell|alert|ghanti)\b|सूचना|नोटिफिकेशन/.test(q)) return say('Upar bell icon par tap karke notifications dekhein.', 'Tap the bell icon at the top to see notifications.', 'welcome');
    if (/\b(plan|plans|subscription|upgrade)\b|प्लान|सब्सक्रिप्शन/.test(q)) return say('Subscription section mein available plans, price aur terms compare karein; confirm karne se pehle details check karein.', 'Open Subscription to compare available plans, prices and terms before confirming.');
    if (/\b(ads|advertising|advertise|promotion|promote|boost)\b|प्रचार/.test(q)) return say('Seller workspace mein My Ads kholen. Promotion shuru karne se pehle settings aur dikhaya gaya kharcha check karein.', 'Open My Ads in the seller workspace. Check campaign settings and the displayed cost before starting.');
    if (!hasSignedInAccount() && /\b(tutorial|guide|tour|walkthrough)\b|ट्यूटोरियल/.test(q)) return say('Guided tour ke liye sign in karein. Aap page ke kisi option ke baare mein yahan pooch sakte hain.', 'Sign in to use the guided tour. You can also ask me about an option on this page.');
    if (/\b(tutorial|guide|tour|walkthrough)\b|ट्यूटोरियल/.test(q)) return say('Neeche “Guide this page” dabayein; yeh current screen ke options dikhayega.', 'Choose “Guide this page” below for a walkthrough of the current screen.', 'currentPage');
    if (/\b(this page|current page|this screen|ye page|yeh page|is page|yaha|yahaan)\b|इस पेज|यह पेज/.test(q)) return { text: helpPageSummary(), guideId: 'currentPage' };
    const choice = q.match(/^(?:number |no |option |विकल्प )?([1-5])(?: wala| waala| वाला)?$/);
    if (choice && helpConversation.choices.length) {
      const product = products.find((p) => String(p.id) === helpConversation.choices[Number(choice[1])-1]);
      if (product) return helpShowProduct(product, q);
      return say('Yeh option ab available nahi hai. Product ko dobara search karein.', 'That option is no longer available. Please search for the product again.');
    }
    const followup = /^(?:how much is (?:it|this)|kitne? ka hai|kitne ki hai|कीमत क्या है)$/.test(q) || /^(?:aur |and )?(?:is|this|it|its|iske|iska|iski|ye|yeh|उसका|इसका|इसके)?\s*(?:price|cost|rate|kitne|kitna|kitni|daam|keemat|kimat|details|detail|about|description|kya hai|क्या|कीमत|दाम|बारे में)(?:\s+(?:kya|hai|kitna|kitni|batao|bataiye|is it|hai kya))*$/.test(q);
    if (followup && helpConversation.productId) {
      const product = products.find((p) => String(p.id) === helpConversation.productId);
      if (product) return helpShowProduct(product, q);
      helpConversation.productId = null;
      return say('Yeh listing ab available nahi dikh rahi. Koi doosra product search karein.', 'That listing is no longer available. Please search for another product.');
    }
    if (followup && !helpConversation.productId) return say(helpConversation.choices.length ? 'Kis product ka? Upar diye gaye options mein se number ya naam batayein.' : 'Kis product ka? Uska naam batayein, main listing check karunga.', helpConversation.choices.length ? 'Which product? Please choose a number or name from the options above.' : 'Which product? Please share its name so I can check the listing.');
    if (/^(?:what|which|list|show|tell|kaun|kaunse|kaun sa|kya|kya kya|list)?\s*(?:products?|listings?)\s*(?:do you have|are available|available|dikhao|batao|hai|hain|available hai)?$/.test(q)) {
      if (!products.length) return say('Public catalog abhi load nahi hua ya available nahi hai. Thodi der baad phir poochhein.', 'The public catalog is still loading or unavailable. Please try again shortly.');
      return helpChooseProducts(helpRankProducts(products), hi('Yeh kuch public listings hain:', 'Here are some public listings:'));
    }
    // Search only public live listings. No pre-generated prices or private order data.
    const best = /\b(best|top|bestseller|best seller|most popular|popular|top selling|sabse zyada bikne)\b/.test(q);
    if (best && /\b(product|products|listing|seller|store|dukaan)\b/.test(q)) {
      const answer = helpCatalogAnswer(raw);
      if (answer) return answer;
    }
    if (/\b(something|somthing|anything|kuch|koi)\b/.test(q) && /\b(better|good|accha|achha|behtar|best)\b/.test(q)) return say('Aap kis type ka product chahte hain—reels bundle, course ya ebook? Topic aur budget bhi bata dein.', 'What kind of product are you looking for—a reels bundle, course or ebook? Please share a topic and budget too.');
    const stop = new Set('a an the is are am was what which who where how much do does can could would should i me my your you please tell show find search looking for want need like about details detail info information price cost rate product products item items listing listings give hai hain ho kya kaise konsa kaunsa kaun sa kaisi kaise batao bataye bata dikhana dikhao dijiye chahiye chahie mujhe mera meri mere iske iska iski uska ye yeh ka ki ke ko mein mai main se par aur wala wali mujko mujhko muje mujhko chahie chahta chahti kuch koi dedo dilao need something better suggest recommend recommendations kitna kitni kitne daam kimat keemat rupees under less than below सस्ता मुझे क्या कोई है दिखाओ बताओ के का की में इस इसके इसका प्रोडक्ट उत्पाद कीमत दाम कौन कौनसा और चाहिए'.split(' '));
    const aliases = { reels:'reel', clips:'clip', courses:'course', ebooks:'ebook', books:'ebook', bundal:'bundle', bundles:'bundle', cartrroon:'cartoon', cartroon:'cartoon', cartrron:'cartoon', cartton:'cartoon', cartoons:'cartoon', cartoonreel:'cartoon', videos:'video', सस्ता:'cheap', रील:'reel', रील्स:'reel', कोर्स:'course', किताब:'ebook' };
    const words = q.split(' ').map(w => aliases[w] || w).filter(w => w.length > 1 && !stop.has(w) && !/^\d+$/.test(w));
    const generic = new Set(['reel','course','ebook','bundle','video','clip','digital','cheap','sasta','sasti']);
    const hasCatalogIntent = /\b(product|products|listing|course|courses|reel|reels|bundle|bundles|ebook|ebooks|price|cost|daam|keemat|kimat|kitna|kitne|kitni|sasta|cheap|search|browse|find|kharid|khareed|buy)\b|प्रोडक्ट|उत्पाद|कीमत|दाम|रील|कोर्स|खरीद/.test(q) || words.length > 0;
    const near = (a,b) => {
      if (a === b) return true;
      if (a.length < 5 || b.length < 5 || Math.abs(a.length-b.length)>2) return false;
      if (a.startsWith(b) || b.startsWith(a)) return true;
      let previous = Array.from({length:b.length+1}, (_,i)=>i);
      for (let i=1;i<=a.length;i++) { const row=[i]; for(let j=1;j<=b.length;j++) row[j]=Math.min(row[j-1]+1,previous[j]+1,previous[j-1]+(a[i-1]===b[j-1]?0:1)); previous=row; }
      return previous[b.length] <= (Math.max(a.length,b.length)>=7?2:1);
    };
    const meaningful = words.filter(w => !generic.has(w));
    let scored = products.map(p => {
      const txt = helpNormalize(`${p.title || ''} ${p.category || ''} ${Array.isArray(p.tags) ? p.tags.join(' ') : ''} ${helpPublicDescription(p).slice(0,400)}`);
      const tokens = txt.split(' ').map(w => aliases[w] || w);
      let score = 0, distinct = 0;
      for (const w of words) if (tokens.some(t => near(w,t))) { score += generic.has(w) ? 1 : 4; if (!generic.has(w)) distinct++; }
      return {p, score, distinct};
    }).filter(x => x.score > 0 && (!meaningful.length || x.distinct > 0));
    const amountMatch = q.match(/(?:under|below|less than|upto|up to|तक|से कम)\s*(?:rs\s*)?(\d+)/) || q.match(/(\d+)\s*(?:rs|rupees|रुपये)?\s*(?:se kam|ke andar|tak|से कम|तक)/);
    if (amountMatch) scored = scored.filter(x => x.p.price !== '' && x.p.price != null && Number.isFinite(Number(x.p.price)) && Number(x.p.price) <= Number(amountMatch[1]));
    scored.sort((a,b) => b.score - a.score || a.p.title.localeCompare(b.p.title));
    const directCatalogName = words.length > 0 && words.length <= 4 && words.some(w => w.length >= 4 && products.some(p => helpNormalize(String(p.title || '')).split(' ').includes(w)));
    if (scored.length && (hasCatalogIntent && /\b(product|products|listing|course|courses|reel|reels|bundle|bundles|ebook|ebooks|price|cost|search|find|browse|buy|kharid|khareed)\b|प्रोडक्ट|उत्पाद|रील|कोर्स/.test(q) || directCatalogName)) {
      const topDistinct = scored[0].distinct;
      const matches = scored.filter(x => x.distinct === topDistinct).slice(0,5).map(x => x.p);
      return helpChooseProducts(matches, hi('Mujhe yeh matching listings mili:', 'Here are matching listings:'));
    }
    if (/\b(find|search|browse|buy|kharid|khareed|marketplace|market)\b|खरीद|खोज/.test(q) && !words.some(w => !generic.has(w) && !['find','search','browse','buy','kharid','khareed','marketplace','market'].includes(w))) return say('Marketplace mein search ya category se products dekhein. Aap yahan bhi product ka naam, jaise “SEO course” ya “reels bundle”, pooch sakte hain.', 'Use marketplace search or categories to browse. You can also ask me for a product by name, such as “SEO course” or “reels bundle”.');
    if (hasCatalogIntent && /\b(product|products|listing|course|reel|bundle|ebook|price|cost|daam|keemat|kitna|kitne|kitni)\b|प्रोडक्ट|उत्पाद|कीमत|दाम|रील|कोर्स/.test(q)) {
      if (!products.length) return say('Public products abhi load nahi hue ya available nahi hain. Thodi der baad phir poochhein.', 'The public catalog is still loading or unavailable. Please try again shortly.');
      return say('Mujhe is naam se koi matching public listing nahi mili. Product ka naam ya kuch khaas shabd batayein.', 'I could not find a matching public listing. Please share the product name or a few distinctive words.');
    }
    return say('Main aapki baat poori tarah samajh nahi paya. Product ka naam ya website ke jis feature ke baare mein poochna hai, thoda aur batayein. Account ya payment ki dikkat ho to Help/Message Us mein Support se baat karein.', 'I’m not sure I understood. Please share the product name or tell me a little more about the website feature. For an account or payment issue, contact Support through Help/Message Us.');
  }
  function closeHelpMenu(restoreFocus = false) {
    if (helpMenu?.isConnected) helpMenu.remove();
    helpMenu = null;
    if (helpBackdrop?.isConnected) helpBackdrop.remove();
    helpBackdrop = null;
    document.documentElement.classList.remove('se-help-open');
    const button = document.querySelector('.se-tour-help');
    button?.setAttribute('aria-expanded', 'false');
    if (restoreFocus) button?.focus({ preventScroll: true });
  }
  function addHelpMessage(menu, author, text, guideId, productId, productIds, routeAction, linkUrl, linkLabel, calculator, listingBundle, quickReplies) {
    const messages = menu.querySelector('.se-help-chat-messages');
    const bubble = document.createElement('div');
    bubble.className = `se-help-message ${author}`;
    if (productIds?.length) {
      bubble.classList.add('has-products');
      const intro = document.createElement('div'); intro.className='se-help-result-intro'; intro.textContent=text; bubble.appendChild(intro);
      const list=document.createElement('div'); list.className='se-help-product-list';
      const available=publicHelpProducts();
      productIds.slice(0,5).forEach((id, index) => {
        const product=available.find(p=>String(p.id)===String(id)); if(!product)return;
        const item=document.createElement('button'); item.type='button'; item.className='se-help-product'; item.dataset.chatProduct=String(product.id);
        const image=document.createElement('img'); image.className='se-help-product-image'; image.alt=''; image.loading='lazy';
        const fallback=()=>{const box=document.createElement('span');box.className='se-help-product-image se-help-product-placeholder';box.textContent='SaleEarn';image.replaceWith(box)};
        const raw=String(product.image||'');
        try { const url=new URL(raw,location.href); if(raw && (url.protocol==='http:'||url.protocol==='https:'||/^data:image\/(png|jpeg|webp|gif);base64,/i.test(raw))) {image.addEventListener('error',fallback,{once:true});image.src=url.href;} else image.dataset.noImage='1'; } catch { image.dataset.noImage='1'; }
        item.appendChild(image); if(image.dataset.noImage)fallback();
        const info=document.createElement('span');info.className='se-help-product-info';
        const title=document.createElement('span');title.className='se-help-product-title';title.textContent=`${index+1}. ${product.title}`;
        const meta=document.createElement('span');meta.className='se-help-product-meta';meta.textContent=[product.category,helpSellerLabel(product)].filter(Boolean).join(' · ');
        const price=document.createElement('span');price.className='se-help-product-price';price.textContent=helpPrice(product);
        info.append(title,meta,price);item.appendChild(info);list.appendChild(item);
      }); bubble.appendChild(list);
    } else bubble.textContent = text;
    if (productId) {
      const action = document.createElement('button');
      action.type = 'button'; action.className = 'se-help-message-action'; action.dataset.chatProduct = String(productId);
      action.textContent = 'Open product';
      bubble.appendChild(action);
    }
    if (linkUrl) {
      try { const url = new URL(linkUrl); if (url.protocol === 'https:' && (url.hostname === 'saleearn.com' || url.href === 'https://chatgpt.com/')) { const link = document.createElement('a'); link.className = 'se-help-message-action'; link.href = url.href; link.textContent = linkLabel || 'Open link'; if(url.hostname==='chatgpt.com'){link.target='_blank';link.rel='noopener noreferrer';} bubble.appendChild(link); } } catch (_) {}
    }
    if (listingBundle) {
      bubble.classList.add('has-listing-draft');
      for (const [label,value] of [['Title',listingBundle.title],['Description',listingBundle.description],['Tags',listingBundle.tags.join(', ')]]) {
        const section=document.createElement('section');section.className='se-chat-draft-section';
        const head=document.createElement('div');head.className='se-chat-draft-head';
        const name=document.createElement('strong');name.textContent=label;
        const copy=document.createElement('button');copy.type='button';copy.className='se-chat-copy';copy.setAttribute('aria-label',`Copy ${label}`);copy.title=`Copy ${label}`;copy.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="11" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h2"/></svg><span>Copy</span>';copy._copyValue=value;
        const body=document.createElement('p');body.textContent=value;head.append(name,copy);section.append(head,body);bubble.appendChild(section);
      }
      const action=document.createElement('button');action.type='button';action.className='se-help-message-action';action.dataset.listingApply='1';action.textContent='Add all to listing';action._listingBundle=listingBundle;action.hidden=!listingFormAvailable();bubble.appendChild(action);
    }
    if (quickReplies?.length) for(const reply of quickReplies.slice(0,3)){const button=document.createElement('button');button.type='button';button.className='se-help-message-action';button.dataset.chatQuick=reply;button.textContent=reply;bubble.appendChild(button);}
    if (calculator) { bubble.classList.add('has-estimator'); const intro=document.createElement('div'); intro.className='se-help-result-intro'; intro.textContent=text; bubble.textContent=''; bubble.append(intro,makeEstimator()); }
    if (routeAction === 'myProducts') { const action=document.createElement('button'); action.type='button'; action.className='se-help-message-action'; action.dataset.chatRoute='myProducts'; action.textContent='Open My Products'; bubble.appendChild(action); }
    if (routeAction === 'startSelling') {
      const action=document.createElement('button');action.type='button';action.className='se-help-message-action';action.dataset.chatRoute='startSelling';action.textContent='Open Seller Dashboard';bubble.appendChild(action);
    }
    if (routeAction === 'myAccount' || routeAction === 'cart') {
      const action=document.createElement('button');action.type='button';action.className='se-help-message-action';action.dataset.chatRoute=routeAction;action.textContent=routeAction === 'cart' ? 'Open Cart' : 'Open My Account';bubble.appendChild(action);
    }
    if (guideId && hasSignedInAccount()) {
      const action = document.createElement('button');
      action.type = 'button'; action.className = 'se-help-message-action'; action.dataset.chatGuide = guideId;
      action.textContent = guideId === 'productListing' ? 'Start product listing guide' : guideId === 'sellerDashboard' ? 'Open seller dashboard guide' : guideId === 'welcome' ? 'Replay welcome guide' : 'Guide this page';
      bubble.appendChild(action);
    }
    messages.appendChild(bubble);
    if (bubble.getBoundingClientRect().height > messages.clientHeight) {
      messages.scrollTop += bubble.getBoundingClientRect().top - messages.getBoundingClientRect().top;
    } else {
      messages.scrollTop = messages.scrollHeight;
    }
  }
  function sendHelpQuestion(menu, input, question) {
    const text = String(question || '').trim().slice(0, 2000);
    if (!text) return;
    menu.classList.add('is-conversation');
    menu.querySelectorAll('[data-chat-quick]').forEach(button=>{button.disabled=true;});
    addHelpMessage(menu, 'user', text);
    const answer = helpAnswer(text);
    addHelpMessage(menu, 'assistant', answer.text, answer.guideId, answer.productId, answer.productIds, answer.routeAction, answer.linkUrl, answer.linkLabel, answer.calculator, answer.listingBundle, answer.quickReplies);
    input.value = '';
    input.focus({ preventScroll: true });
  }
  function createHelpMenu() {
    closeHelpMenu();
    helpConversation = { productId: null, choices: [], hindi: false, script: 'en', storeNameWizard: null };
    const menu = document.createElement('section');
    menu.className = 'se-tour-help-menu se-help-chat'; menu.setAttribute('role', 'dialog'); menu.setAttribute('aria-modal', window.matchMedia?.('(max-width: 767px)').matches ? 'true' : 'false'); menu.setAttribute('aria-labelledby', 'se-help-title');
    const role = currentRole();
    const items = hasSignedInAccount() ? [
      ['currentPage', 'Guide this page'],
      ...(role === 'seller' ? [['sellerDashboard', 'Seller dashboard'], ['productListing', 'Product listing']] : [['welcome', 'Welcome tour']])
    ] : [];
    const prompts = helpPrompts();
    menu.innerHTML = `<header class="se-help-chat-header"><div class="se-help-brand"><span class="se-help-brand-mark" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M7 7.5h18a2.5 2.5 0 0 1 2.5 2.5v10a2.5 2.5 0 0 1-2.5 2.5h-8l-5.5 4v-4H7A2.5 2.5 0 0 1 4.5 20V10A2.5 2.5 0 0 1 7 7.5Z"/><path d="M11 15h.01M16 15h.01M21 15h.01"/></svg></span><div class="se-help-chat-heading"><h2 id="se-help-title">SaleEarn</h2><p>Your marketplace guide · English / हिंदी</p></div></div><div class="se-help-chat-controls"><button type="button" class="se-chat-new" aria-label="Start a new chat" title="New chat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 1 1-2.3-5.7L20 7.5"/><path d="M20 3v4.5h-4.5"/></svg></button><button type="button" class="se-menu-close" aria-label="Close chat" title="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div></header><div class="se-help-chat-messages" aria-live="polite" aria-relevant="additions text"></div><section class="se-help-chat-suggestions" aria-label="Suggested questions"><div class="se-help-chat-prompt-label"><span aria-hidden="true">✦</span> TRY ASKING</div><div class="se-help-chat-prompts">${prompts.map((prompt) => `<button type="button" data-chat-prompt="${escapeHtml(prompt)}"><span class="se-help-prompt-icon" aria-hidden="true">${helpPromptIcon(prompt)}</span><span class="se-help-prompt-text">${escapeHtml(prompt)}</span><svg class="se-help-prompt-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 8h8M8.5 4.5 12 8l-3.5 3.5"/></svg></button>`).join('')}</div></section><div class="se-help-chat-guides">${items.map(([id,label]) => `<button type="button" data-guide="${id}">${escapeHtml(label)}</button>`).join('')}</div><form class="se-help-chat-form"><input type="text" maxlength="2000" aria-label="Ask SaleEarn a question" placeholder="Ask SaleEarn anything…"><button type="submit" aria-label="Send message" title="Send"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m21 3-7.2 18-3.7-7.1L3 10.2 21 3Z"/><path d="M10.1 13.9 21 3"/></svg></button></form>`;
    menu.querySelector('.se-menu-close').addEventListener('click', () => closeHelpMenu(true));
    menu.querySelector('.se-chat-new').addEventListener('click', () => {
      helpConversation = { productId: null, choices: [], hindi: false, script: 'en', storeNameWizard: null };
      menu.classList.remove('is-conversation');
      menu.querySelector('.se-help-chat-messages')?.replaceChildren();
      addHelpMessage(menu, 'assistant', helpOpening());
      menu.querySelector('.se-help-chat-form input')?.focus({ preventScroll: true });
    });
    const input = menu.querySelector('.se-help-chat-form input');
    menu.querySelector('.se-help-chat-form').addEventListener('submit', (event) => {
      event.preventDefault();
      sendHelpQuestion(menu, input, input.value);
    });
    menu.addEventListener('click', (event) => {
      const copy=event.target.closest('.se-chat-copy');
      if(copy){(async()=>{
        let copied=false;
        try {if(navigator.clipboard?.writeText && window.isSecureContext){await navigator.clipboard.writeText(copy._copyValue);copied=true;}} catch(_) {}
        if(!copied){let area;try {area=document.createElement('textarea');area.value=copy._copyValue;area.style.position='fixed';area.style.left='-9999px';document.body.appendChild(area);area.select();copied=!!document.execCommand('copy');}catch(_){} finally{area?.remove();}}
        copy.querySelector('span').textContent=copied?'Copied':'Select text';
        setTimeout(()=>{if(copy.isConnected)copy.querySelector('span').textContent='Copy';},1800);
      })();return;}
      const apply=event.target.closest('[data-listing-apply]');
      if(apply){const message=applyListingBundle(apply._listingBundle);addHelpMessage(menu,'assistant',message);return;}
      const quick=event.target.closest('[data-chat-quick]');
      if(quick && !quick.disabled){sendHelpQuestion(menu,input,quick.dataset.chatQuick);return;}
      const prompt = event.target.closest('[data-chat-prompt]');
      if (prompt) { sendHelpQuestion(menu, input, prompt.dataset.chatPrompt); return; }
      const routeButton = event.target.closest('[data-chat-route]');
      if (routeButton) { const dest=routeButton.dataset.chatRoute; closeHelpMenu(); if (dest === 'myProducts' && typeof window.go === 'function') window.go('dashboard/products'); else if (dest === 'myAccount' && typeof window.go === 'function') window.go('account'); else if (dest === 'cart' && typeof window.go === 'function') window.go('cart'); else if (typeof window.startSelling === 'function') window.startSelling(); return; }
      const productButton = event.target.closest('[data-chat-product]');
      if (productButton) {
        const rawId=productButton.dataset.chatProduct || '';
        if (!publicHelpProducts().some(p=>String(p.id)===rawId)) { addHelpMessage(menu,'assistant',helpText('Yeh listing ab available nahi hai. Dobara search karein.','This listing is no longer available. Please search again.')); return; }
        const productId = encodeURIComponent(rawId);
        closeHelpMenu();
        try { if (typeof window.go === 'function') window.go(`product/${productId}`); } catch {}
        return;
      }
      const guideButton = event.target.closest('[data-guide],[data-chat-guide]');
      if (!guideButton) return;
      const id = guideButton.dataset.guide || guideButton.dataset.chatGuide;
      const guide = buildGuide(id);
      closeHelpMenu();
      if (guide && hasSignedInAccount()) startGuide(id, { manual: true });
    });
    if (window.matchMedia?.('(max-width: 767px)').matches) {
      const backdrop = document.createElement('button');
      backdrop.type = 'button'; backdrop.className = 'se-help-backdrop'; backdrop.setAttribute('aria-label', 'Close help chat');
      backdrop.addEventListener('click', () => closeHelpMenu(true));
      document.body.appendChild(backdrop);
      helpBackdrop = backdrop;
      document.documentElement.classList.add('se-help-open');
    }
    document.body.appendChild(menu);
    menu.querySelector('.se-help-chat-heading h2')?.style.setProperty('color', '#fff', 'important');
    menu.querySelector('.se-help-chat-heading p')?.style.setProperty('color', 'rgba(255,255,255,.82)', 'important');
    helpMenu = menu;
    document.querySelector('.se-tour-help')?.setAttribute('aria-expanded', 'true');
    addHelpMessage(menu, 'assistant', helpOpening());
    if (window.innerWidth > 767) input.focus({ preventScroll: true });
  }
  function openHelpMenu() {
    if (activeTour) { confirmSkip(); return; }
    if (helpMenu?.isConnected) { closeHelpMenu(true); return; }
    createHelpMenu();
  }
  function normalizeTargetRect(target) {
    const rect = target.getBoundingClientRect();
    const pad = 3;
    const left = Math.max(4, rect.left - pad), top = Math.max(4, rect.top - pad);
    const right = Math.min(window.innerWidth - 4, rect.right + pad), bottom = Math.min(window.innerHeight - 4, rect.bottom + pad);
    const style = getComputedStyle(target);
    const corner = (value) => {
      const radii = String(value || '0px').trim().split(/\s+/);
      const toPixels = (part, size) => {
        const amount = Number.parseFloat(part) || 0;
        return String(part).includes('%') ? amount * size / 100 : amount;
      };
      return {
        x: toPixels(radii[0], rect.width) + pad,
        y: toPixels(radii[1] || radii[0], rect.height) + pad
      };
    };
    const corners = [
      corner(style.borderTopLeftRadius), corner(style.borderTopRightRadius),
      corner(style.borderBottomRightRadius), corner(style.borderBottomLeftRadius)
    ];
    // Even square elements get a gently rounded guide boundary; preserve
    // larger native radii (including asymmetric and percentage radii).
    const borderRadius = `${corners.map((value) => `${Math.max(10, value.x)}px`).join(' ')} / ${corners.map((value) => `${Math.max(10, value.y)}px`).join(' ')}`;
    return { left, top, right, width: Math.max(28, right - left), height: Math.max(28, bottom - top), centerX: (left + right) / 2, bottom, borderRadius };
  }
  function updateTourLayout() {
    if (!activeTour?.target || !overlay?.isConnected || overlay.classList.contains('is-confirming')) return;
    const target = activeTour.target;
    if (!visibleElement(target)) return;
    const rect = normalizeTargetRect(target);
    const geometryKey = `${window.innerWidth}x${window.innerHeight}:${rect.left.toFixed(1)}:${rect.top.toFixed(1)}:${rect.width.toFixed(1)}:${rect.height.toFixed(1)}:${rect.borderRadius}`;
    if (activeTour.geometryKey === geometryKey) return;
    activeTour.geometryKey = geometryKey;
    const outline = overlay.querySelector('.se-tour-outline');
    const shadePieces = overlay.querySelectorAll('.se-tour-shade span');
    const viewportWidth = window.innerWidth, viewportHeight = window.innerHeight;
    const maskTop = Math.max(0, Math.min(viewportHeight, rect.top));
    const maskBottom = Math.max(maskTop, Math.min(viewportHeight, rect.bottom));
    const maskLeft = Math.max(0, Math.min(viewportWidth, rect.left));
    const maskRight = Math.max(maskLeft, Math.min(viewportWidth, rect.right));
    const shadeRects = [
      [0, 0, viewportWidth, maskTop],
      [0, maskBottom, viewportWidth, Math.max(0, viewportHeight - maskBottom)],
      [0, maskTop, maskLeft, Math.max(0, maskBottom - maskTop)],
      [maskRight, maskTop, Math.max(0, viewportWidth - maskRight), Math.max(0, maskBottom - maskTop)]
    ];
    shadePieces.forEach((piece, index) => {
      const [x, y, width, height] = shadeRects[index] || [0, 0, 0, 0];
      piece.style.left = `${x}px`; piece.style.top = `${y}px`;
      piece.style.width = `${width}px`; piece.style.height = `${height}px`;
    });
    const card = overlay.querySelector('.se-tour-card');
    if (outline) { outline.style.left = `${rect.left}px`; outline.style.top = `${rect.top}px`; outline.style.width = `${rect.width}px`; outline.style.height = `${rect.height}px`; outline.style.borderRadius = rect.borderRadius; }
    if (!card) return;
    card.style.transform = '';
    // In tight viewports, keep the card outside the highlighted section by
    // making the explanatory copy scroll instead of covering the target.
    const copy = card.querySelector('.se-tour-copy');
    if (copy) {
      copy.style.maxHeight = '';
      const available = Math.max(rect.top - 28, window.innerHeight - rect.bottom - 28);
      const cardHeight = card.getBoundingClientRect().height;
      if (cardHeight > available && available >= 140) {
        const copyHeight = copy.getBoundingClientRect().height;
        copy.style.maxHeight = `${Math.max(38, copyHeight - (cardHeight - available) - 2)}px`;
      }
    }
    if (window.innerWidth <= 640) {
      card.style.left = '12px'; card.style.right = '12px'; card.style.width = 'auto';
      const height = card.getBoundingClientRect().height || 260;
      const belowTop = rect.bottom + 16;
      if (belowTop + height <= window.innerHeight - 12) {
        card.style.top = `${belowTop}px`; card.style.bottom = 'auto'; card.classList.remove('is-above','is-remote');
      } else if (rect.top - height - 16 >= 12) {
        card.style.top = `${rect.top - height - 16}px`; card.style.bottom = 'auto'; card.classList.add('is-above'); card.classList.remove('is-remote');
      } else {
        card.style.top = 'auto'; card.style.bottom = '12px'; card.classList.remove('is-above'); card.classList.add('is-remote');
      }
      card.style.setProperty('--se-arrow-x', `${Math.max(26, Math.min(window.innerWidth - 52, rect.centerX - 12))}px`);
      return;
    }
    card.style.right = 'auto'; card.style.width = 'min(380px, calc(100vw - 28px))';
    const width = card.getBoundingClientRect().width || Math.min(380, window.innerWidth - 28);
    const height = card.getBoundingClientRect().height || 260;
    const maxLeft = Math.max(14, window.innerWidth - width - 14);
    const sidebar = document.querySelector('.dash-side');
    const sidebarEdge = window.innerWidth > 900 && visibleElement(sidebar) ? sidebar.getBoundingClientRect().right + 14 : 14;
    const left = Math.max(14, Math.min(maxLeft, Math.max(sidebarEdge, rect.centerX - width / 2)));
    const below = rect.bottom + height + 14 <= window.innerHeight - 12;
    const above = rect.top - height - 14 >= 12;
    const remote = !below && !above;
    const top = below ? rect.bottom + 14 : above ? rect.top - height - 14 :
      (rect.top > window.innerHeight - rect.bottom ? 12 : Math.max(12, window.innerHeight - height - 12));
    card.style.left = `${left}px`; card.style.top = `${top}px`; card.style.bottom = 'auto';
    card.classList.toggle('is-above', above && !below);
    card.classList.toggle('is-remote', remote);
    card.style.setProperty('--se-arrow-x', `${Math.max(26, Math.min(width - 26, rect.centerX - left))}px`);
  }
  function ensureOverlay() {
    if (overlay?.isConnected) return overlay;
    overlay = document.createElement('div');
    overlay.className = 'se-tour-layer';
    overlay.innerHTML = '<div class="se-tour-shade" aria-hidden="true"><span></span><span></span><span></span><span></span></div><div class="se-tour-outline" aria-hidden="true"></div><section class="se-tour-card" role="dialog" aria-modal="true" aria-labelledby="se-tour-title" aria-describedby="se-tour-copy"></section>';
    document.body.appendChild(overlay);
    return overlay;
  }
  function renderStep() {
    if (!activeTour || !activeTour.target) return;
    activeTour.geometryKey = null;
    const layer = ensureOverlay(), step = activeTour.steps[activeTour.index];
    const card = layer.querySelector('.se-tour-card');
    const count = activeTour.steps.length;
    const transitioning = !!activeTour.transitioning;
    const stepText = `${step.text}${activeTour.targetUnavailable ? ' This control is not visible right now. You can continue or go back without skipping this step.' : ''}`;
    card.innerHTML = `<div class="se-tour-arrow" aria-hidden="true"></div><div class="se-tour-step-content"><div class="se-tour-meta"><span>Page guide</span><span>${activeTour.index + 1} / ${count}</span></div><h2 id="se-tour-title">${escapeHtml(step.title)}</h2><p id="se-tour-copy" class="se-tour-copy">${escapeHtml(stepText)}</p><div class="se-tour-progress" aria-label="Step ${activeTour.index + 1} of ${count}">${activeTour.steps.map((_, i) => `<span class="${i <= activeTour.index ? 'active' : ''}"></span>`).join('')}</div><div class="se-tour-actions"><button type="button" class="skip" data-tour-skip ${transitioning ? 'disabled' : ''}>Skip guide</button><span class="spacer"></span><button type="button" data-tour-prev ${activeTour.index === 0 || transitioning ? 'disabled' : ''}>Previous</button><button type="button" class="primary" data-tour-next ${transitioning ? 'disabled' : ''}>${activeTour.index === count - 1 ? 'Finish' : 'Next'}</button></div></div>`;
    card.querySelector('[data-tour-skip]').addEventListener('click', confirmSkip);
    card.querySelector('[data-tour-prev]').addEventListener('click', () => moveStep(-1));
    card.querySelector('[data-tour-next]').addEventListener('click', () => moveStep(1));
    updateTourLayout();
    card.querySelector('[data-tour-next]')?.focus({ preventScroll: true });
  }
  async function showStep() {
    const tourRef = activeTour;
    if (!tourRef) return;
    const stepToken = tourRef.stepToken = (tourRef.stepToken || 0) + 1;
    let step = tourRef.steps[tourRef.index];
    if (step.route && !routeMatches(step.route)) {
      goTo(step.route);
      await sleep(170);
    }
    if (step.openSellerNav && window.innerWidth <= 900) {
      const workspace = document.querySelector('.se-workspace');
      if (workspace && !workspace.classList.contains('se-menu-open')) {
        if (typeof window.seWorkspaceMenu === 'function') window.seWorkspaceMenu(true);
        else document.querySelector('.se-nav-toggle')?.click();
        tourRef.openedSellerNav = true;
        await sleep(80);
      }
    }
    let target = await waitForTarget(step, tourRef);
    if (activeTour !== tourRef || tourRef.stepToken !== stepToken) return;
    if (!target) {
      // Keep the requested step in place when its control is late or not rendered.
      // A stable page heading/root lets the user continue or navigate backward.
      tourRef.targetUnavailable = true;
      target = findTarget(['.dash-content h1', '.admin-content h1', '.dash-content', '.admin-content', '#app main h1', '#app .page h1', '#app main', '#app .page', '#app']) || document.body;
      tourRef.target = target;
      step = { ...step, title: step.title || 'Page guide', text: step.text || 'Use this screen to continue.' };
      tourRef.steps[tourRef.index] = step;
    } else {
      tourRef.targetUnavailable = false;
      tourRef.target = target;
      document.documentElement.classList.add('se-tour-scroll-reset');
      target.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'auto' });
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      document.documentElement.classList.remove('se-tour-scroll-reset');
      if (activeTour !== tourRef || tourRef.stepToken !== stepToken) return;
    }
    renderStep();
  }
  function startGuide(id, options = {}) {
    if (!hasSignedInAccount()) return;
    closeHelpMenu();
    const guide = buildGuide(id);
    if (!guide || !guide.steps?.length) return;
    const steps = guide.steps.slice(0, 10).map((step) => ({ ...step }));
    // Keep authored guide order stable; missing controls must never reorder or skip steps.
    activeTour = { id, key: guide.key, label: guide.label, steps, index: options.startIndex || 0, manual: !!options.manual, target: null, routeAtStart: currentRoute() };
    if (activeTour.index >= steps.length) activeTour.index = 0;
    showStep();
  }
  function confirmSkip() {
    const card = overlay?.querySelector('.se-tour-card');
    if (!card || !activeTour || activeTour.transitioning) return;
    activeTour.stepToken = (activeTour.stepToken || 0) + 1;
    card.innerHTML = `<div class="se-tour-meta"><span>Pause guide?</span><span>${activeTour.index + 1} / ${activeTour.steps.length}</span></div><h2 id="se-tour-title">Skip this tutorial?</h2><p class="se-tour-copy">You can restart it anytime from Help &amp; tutorials. Confirm only if you want to skip the rest of this guide now.</p><div class="se-tour-confirm-actions"><button type="button" data-tour-continue>Keep going</button><button type="button" class="primary" data-tour-confirm-skip>Confirm skip</button></div>`;
    card.querySelector('[data-tour-continue]').addEventListener('click', () => { overlay?.classList.remove('is-confirming'); renderStep(); });
    card.querySelector('[data-tour-confirm-skip]').addEventListener('click', () => finishTour('skipped'));
    card.querySelector('[data-tour-continue]')?.focus({ preventScroll: true });
    card.style.left = '50%'; card.style.top = '50%'; card.style.right = 'auto'; card.style.bottom = 'auto'; card.style.transform = 'translate(-50%,-50%)';
    overlay?.classList.add('is-confirming');
  }
  function finishTour(status) {
    if (!activeTour) return;
    if (activeTour.openedSellerNav) {
      try { window.seWorkspaceMenu?.(false); } catch {}
    }
    saveStatus(activeTour.key, status);
    activeTour = null;
    overlay?.remove(); overlay = null;
    scheduleAutoGuide(500);
  }
  async function moveStep(delta) {
    const tourRef = activeTour;
    if (!tourRef || tourRef.transitioning) return;
    const next = tourRef.index + delta;
    if (next < 0) return;
    if (next >= tourRef.steps.length) return finishTour('completed');
    tourRef.transitioning = true;
    const card = overlay?.querySelector('.se-tour-card');
    card?.querySelectorAll('[data-tour-prev],[data-tour-next],[data-tour-skip]').forEach((button) => { button.disabled = true; });
    tourRef.index = next;
    if (overlay?.classList.contains('is-confirming')) overlay.classList.remove('is-confirming');
    try {
      await showStep();
    } finally {
      if (activeTour === tourRef) {
        tourRef.transitioning = false;
        const currentCard = overlay?.querySelector('.se-tour-card');
        const prev = currentCard?.querySelector('[data-tour-prev]');
        const nextButton = currentCard?.querySelector('[data-tour-next]');
        const skip = currentCard?.querySelector('[data-tour-skip]');
        if (prev) prev.disabled = tourRef.index === 0;
        if (nextButton) nextButton.disabled = false;
        if (skip) skip.disabled = false;
      }
    }
  }
  function startIndexForRoute(guideId) {
    if (guideId !== 'productListing') return 0;
    if (currentRoute().startsWith('dashboard/add3')) return 7;
    if (currentRoute().startsWith('dashboard/add2')) return 4;
    return 0;
  }
  function cancelActiveTour() {
    if (activeTour?.openedSellerNav) {
      try { window.seWorkspaceMenu?.(false); } catch {}
    }
    activeTour = null;
    overlay?.remove();
    overlay = null;
  }
  function handleRouteChange() {
    closeHelpMenu();
    if (!hasSignedInAccount()) {
      cancelActiveTour();
      addHelpButton();
      scheduleAutoGuide(0);
      return;
    }
    if (activeTour) {
      const route = currentRoute();
      const expectedRoute = activeTour.steps[activeTour.index]?.route;
      if (route !== activeTour.routeAtStart && route !== expectedRoute) cancelActiveTour();
    }
    scheduleAutoGuide(500);
  }
  function scheduleAutoGuide(delay = 650) {
    clearTimeout(launchTimer);
    launchTimer = setTimeout(() => {
      if (!hasSignedInAccount()) {
        cancelActiveTour();
        addHelpButton();
        return;
      }
      addDashboardTools(); addHelpButton();
      if (activeTour || helpMenu) return;
      const route = currentRoute(), user = currentUser();
      if (user && route === 'home' && !isDone('welcome')) return startGuide('welcome');
      if (user && currentRole() === 'seller' && route === 'dashboard/overview' && !isDone('seller-dashboard')) return startGuide('sellerDashboard');
      if (user && currentRole() === 'seller' && /^dashboard\/add(?:2|3)?$/.test(route) && !isDone('product-listing')) return startGuide('productListing', { startIndex: startIndexForRoute('productListing') });
      if (currentRole() === 'seller' && (route === 'dashboard/overview' || /^dashboard\/add(?:2|3)?$/.test(route))) return;
      const excludedRoute = /^(?:auth|login|signin|signup|register|forgot|reset|verify|checkout|payment|payment-success|payment-failed|cashfree|terms|privacy|cookies)(?:\/|$)/i.test(route);
      const pageExists = !!findTarget(['.dash-content', '.admin-content', '#app main', '#app .page']);
      if (route !== 'home' && !excludedRoute && pageExists) {
        const guide = currentPageGuide();
        if (!isDone(guide.key)) startGuide('currentPage');
      }
    }, delay);
  }
  addDashboardTools(); addHelpButton();
  let observerUpdateTimer = 0;
  const tourObserver = new MutationObserver((records) => {
    const insideTourUi = (node) => {
      const element = node?.nodeType === 1 ? node : node?.parentElement;
      return !!element?.closest('.se-tour-layer,.se-tour-help-menu,.se-tour-help,.se-income-calc-backdrop,.se-estimator');
    };
    const pageChanged = records.some((record) => {
      const target = record.target?.nodeType === 1 ? record.target : record.target?.parentElement;
      if (target?.closest('.se-tour-layer,.se-tour-help-menu,.se-tour-help,.se-income-calc-backdrop,.se-estimator')) return false;
      const changedNodes = [...record.addedNodes, ...record.removedNodes];
      return !changedNodes.length || changedNodes.some((node) => !insideTourUi(node));
    });
    if (!pageChanged) return;
    clearTimeout(observerUpdateTimer);
    observerUpdateTimer = setTimeout(() => {
      observerUpdateTimer = 0;
      addDashboardTools();
      scheduleAutoGuide(700);
    }, 100);
  });
  tourObserver.observe(document.body, { childList: true, subtree: true });
  window.addEventListener('hashchange', handleRouteChange);
  window.addEventListener('popstate', handleRouteChange);
  window.addEventListener('saleearn:route', handleRouteChange);
  window.addEventListener('resize', scheduleTourLayout, { passive: true });
  window.addEventListener('scroll', scheduleTourLayout, { passive: true, capture: true });
  document.addEventListener('keydown', (event) => {
    if (activeTour && event.key === 'Escape') { event.preventDefault(); confirmSkip(); }
    else if (helpMenu && event.key === 'Escape') closeHelpMenu(true);
    else if (activeTour && event.key === 'ArrowRight') { event.preventDefault(); moveStep(1); }
    else if (activeTour && event.key === 'ArrowLeft') { event.preventDefault(); moveStep(-1); }
  });
  scheduleAutoGuide(900);
})();


/* Keep readable addresses in sync when the live catalog finishes loading. */
(function () {
  const previous = window.render;
  if (typeof previous !== 'function') return;
  window.render = function (...args) {
    const result = previous.apply(this, args);
    setTimeout(() => {
      window.seCleanNormalizeAddress?.();
      const r = window.routeNow?.() || 'home';
      if (r.startsWith('seller/')) {
        try {
          const seller = window.publicSellerView?.(decodeURIComponent(r.slice(7)));
          if (seller?.name && !/^(creator store|seller|creator|user)$/i.test(seller.name)) document.title = `${seller.name} | Sale Earn`;
        } catch (_) {}
      } else if (r !== 'home' && !r.startsWith('product/')) {
        const heading = document.querySelector('#app main h1, #app .dash-content h1, #app .admin-content h1');
        const title = heading?.textContent?.trim().replace(/\s+/g, ' ');
        if (title && title.length < 100) document.title = `${title} | Sale Earn`;
      }
      if (/^(?:seller|product)\//.test(r)) {
        const u = window.sePrettyUrlForRoute?.(r);
        if (u) {
          const c = document.head.querySelector('link[rel="canonical"]'); if (c) c.href = u;
          const og = document.head.querySelector('meta[property="og:url"]'); if (og) og.content = u;
        }
      }
    }, 0);
    return result;
  };
  window.seCleanNormalizeAddress?.();
  try { window.render(); } catch (error) { console.warn('Could not refresh the current route:', error); }
})();

/* Requested seller tools: collaboration requests and private product alerts. */
(function saleEarnRequestedFeatures() {
  'use strict';

  const state = () => { try { return S; } catch (_) { return window.S || {}; } };
  const route = () => String(window.routeNow?.() || location.hash.replace(/^#/, '') || 'home').split('?')[0];
  const html = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
  const isUuid = (value) => /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(String(value || ''));
  const styles = `
  .se-help-chat.is-conversation .se-help-chat-suggestions{display:none}.se-estimator{white-space:normal}.se-estimator output{white-space:pre-line}.se-estimator .se-calc-row{align-items:center;gap:16px;margin:16px 0}.se-estimator .se-calc-row label{font-size:14px}.se-estimator .se-calc-row input[type=range]{cursor:pointer;height:32px;margin:5px 0 0;touch-action:pan-y}.se-estimator .se-calc-type{width:120px;flex:none}.se-estimator .se-calc-type input{min-height:44px;font-size:16px}.se-range-limits{display:flex;justify-content:space-between;color:#6b7280;font-size:12px;font-weight:500}.se-commission-row{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:10px 0}.se-commission-row label{font-size:14px}.se-commission-row select{width:120px;min-height:44px;padding:8px 12px;border:1px solid #d7dbe6;border-radius:8px;background:#fff;color:#151d35;font:600 16px system-ui}.se-estimator output{line-height:1.8;font-size:14px}.se-estimator .se-est-note{font-size:12px;line-height:1.5}.se-estimator :is(input,select):focus-visible{outline:3px solid #aaa4ff;outline-offset:2px}html[data-theme="dark"] .se-commission-row select{background:#0b1324;color:#f1f4fb;border-color:#42516c}html[data-theme="dark"] .se-range-limits{color:#b9c5d8}@media(max-width:380px){.se-estimator .se-calc-type{width:96px!important}.se-commission-row select{width:96px}}
  .se-income-calc-trigger{min-height:44px!important;display:inline-flex!important;align-items:center;justify-content:center;gap:8px;padding:0 13px!important;border:1px solid #dedbf8!important;border-radius:11px!important;background:#f7f6ff!important;color:#4538c9!important;font:700 13px/1.2 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif!important;white-space:nowrap;cursor:pointer}
  .se-income-calc-trigger:hover{background:#eeecff!important;border-color:#aaa3f0!important}.se-income-calc-trigger:focus-visible,.se-collab-trigger:focus-visible,.se-product-alert-send:focus-visible{outline:3px solid #aaa4ff!important;outline-offset:2px}
  .se-income-calc-backdrop,.se-collab-backdrop{position:fixed;inset:0;z-index:2147482500;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(20,24,42,.48);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px)}
  .se-income-calc-dialog,.se-collab-dialog{box-sizing:border-box;width:min(540px,calc(100vw - 32px));max-height:min(86dvh,780px);overflow:auto;border:1px solid #e5e4ed;border-radius:20px;background:#fff;color:#2c2c2b;box-shadow:0 22px 70px rgba(17,20,40,.24);font:15px/1.5 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
  .se-income-calc-head{position:sticky;top:0;z-index:1;display:flex;align-items:flex-start;justify-content:space-between;gap:14px;padding:20px 20px 12px;background:#fff;border-bottom:1px solid #efedf3}.se-income-calc-kicker,.se-collab-kicker{color:#6257cf;font-size:11px;font-weight:800;letter-spacing:.12em;text-transform:uppercase}.se-income-calc-head h2{margin:4px 0 2px;font-size:22px;line-height:1.25}.se-income-calc-head p{margin:0;color:#6d7280;font-size:14px}.se-income-calc-close,.se-collab-close{flex:none;width:44px;height:44px;border:1px solid #e7e6ec;border-radius:12px;background:#fff;color:#4d5160;font-size:24px;line-height:1;cursor:pointer}.se-income-calc-estimator{max-width:none!important;margin:0!important;border:0!important;border-radius:0!important;box-shadow:none!important;padding:12px 20px 20px!important}.se-income-calc-estimator .se-calc-row{gap:12px}.se-income-calc-estimator input[type=number]{min-height:44px}
  .se-collab-trigger{min-height:44px!important;display:inline-flex!important;align-items:center;justify-content:center;gap:8px;padding:0 15px!important;border-radius:11px!important;white-space:nowrap}
  .se-collab-backdrop{z-index:2147482500}.se-collab-dialog{width:min(620px,calc(100vw - 32px));padding:0}.se-collab-head{position:sticky;top:0;z-index:1;display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:20px 22px 14px;background:#fff;border-bottom:1px solid #efedf3}.se-collab-head h2{margin:4px 0;font-size:23px;line-height:1.25}.se-collab-head p{margin:0;color:#686e7a;font-size:14px}.se-collab-form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;padding:18px 22px 22px}.se-collab-field{display:grid;gap:6px;min-width:0;color:#3c4050;font-size:13px;font-weight:700}.se-collab-field input,.se-collab-field select,.se-collab-field textarea{box-sizing:border-box;width:100%;min-width:0;min-height:46px;padding:10px 12px;border:1px solid #d9dce5;border-radius:10px;background:#fff;color:#262a36;font:15px/1.4 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}.se-collab-field textarea{min-height:112px;resize:vertical}.se-collab-field input:focus,.se-collab-field select:focus,.se-collab-field textarea:focus{outline:3px solid rgba(98,87,207,.17);border-color:#6257cf}.se-collab-span2{grid-column:1/-1}.se-collab-actions{grid-column:1/-1;display:flex;align-items:center;justify-content:flex-end;gap:10px;padding-top:2px}.se-collab-actions button{min-height:46px}.se-collab-status{grid-column:1/-1;margin:0;color:#565c6a;font-size:14px}.se-collab-pending{margin:20px 22px;padding:18px;border:1px solid #dcebe0;border-radius:14px;background:#f4faf5;color:#273f30}.se-collab-pending p{margin:6px 0 0;color:#5c6c60}
  .se-follower-alert-card{border:1px solid #e5e7ef;border-radius:17px;background:#fff;padding:18px;margin-top:14px}.se-follower-alert-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}.se-follower-alert-head h2,.se-follower-alert-head h3{margin:0;font-size:18px}.se-follower-alert-head p{margin:4px 0 0;color:#687080;font-size:14px;line-height:1.5}.se-follower-alert-head>.pill{flex:none;min-width:max-content;white-space:nowrap}.se-follower-alert-form{display:flex;align-items:end;gap:10px;margin-top:14px}.se-follower-alert-form label{display:grid;gap:6px;flex:1;min-width:0;font-size:13px;font-weight:700;color:#414657}.se-follower-alert-form select{box-sizing:border-box;width:100%;min-height:46px;padding:0 12px;border:1px solid #d9dce5;border-radius:10px;background:#fff;color:#252938;font:15px system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}.se-product-alert-send{min-height:46px!important;white-space:nowrap}.se-product-alert-status{min-height:22px;margin:10px 0 0;color:#596274;font-size:13px}.se-product-alert-status[data-tone="error"]{color:#b42318}.se-product-alert-status[data-tone="success"]{color:#267347}
  .se-product-alert-section{border-top:1px solid #e9e9f0;padding:10px 14px 12px}.se-product-alert-section h3{margin:2px 0 8px;font-size:13px;color:#35384a}.se-product-alert-list{display:grid;gap:7px;max-height:220px;overflow:auto}.se-product-alert-row{width:100%;display:flex;align-items:flex-start;gap:9px;padding:10px;border:1px solid #e7e7ef;border-radius:11px;background:#fff;color:#35384a;text-align:left;cursor:pointer}.se-product-alert-row:hover{border-color:#9c95ec;background:#faf9ff}.se-product-alert-row.is-unread{border-color:#bcb7f3;background:#f8f7ff}.se-product-alert-row b{display:block;font-size:13px}.se-product-alert-row small{display:block;margin-top:3px;color:#656c7b;font-size:12px;line-height:1.4}.se-product-alert-dot{flex:none;width:8px;height:8px;margin-top:5px;border-radius:50%;background:#6358d4}.se-product-alert-empty{margin:0;color:#697080;font-size:12px}
  .se-collab-admin-page{display:grid;gap:14px}.se-collab-admin-head{display:flex;align-items:flex-end;justify-content:space-between;gap:16px}.se-collab-admin-head h1{margin:3px 0;font-size:25px;line-height:1.25;color:#222536}.se-collab-admin-head p{margin:0;color:#687080;font-size:14px}.se-collab-admin-tools{display:flex;align-items:center;gap:9px;flex-wrap:wrap}.se-collab-admin-tools select,.se-collab-admin-tools input{box-sizing:border-box;min-height:44px;padding:0 12px;border:1px solid #dfe1e8;border-radius:10px;background:#fff;color:#333747;font:14px system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}.se-collab-admin-tools input{min-width:min(280px,100%)}.se-collab-admin-results{display:grid;gap:12px}.se-collab-request-card{padding:17px;border:1px solid #e2e5ec;border-radius:15px;background:#fff;box-shadow:0 1px 2px rgba(20,24,40,.04)}.se-collab-request-top{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}.se-collab-request-top h2{margin:0;font-size:17px;line-height:1.35;color:#24283a}.se-collab-request-sub{margin:3px 0 0;color:#6e7481;font-size:13px}.se-collab-status-chip{display:inline-flex;align-items:center;min-height:27px;padding:3px 9px;border-radius:99px;background:#f0efff;color:#4b43b2;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.04em}.se-collab-status-chip[data-status="APPROVED"]{background:#e8f1ec;color:#286541}.se-collab-status-chip[data-status="REJECTED"]{background:#fce9e7;color:#a33831}.se-collab-request-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:14px}.se-collab-request-grid div{min-width:0;padding:10px 11px;border:1px solid #eff0f3;border-radius:10px;background:#fafafc;overflow-wrap:anywhere}.se-collab-request-grid small{display:block;margin-bottom:4px;color:#777d89;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.05em}.se-collab-request-grid b{font-size:13px;color:#34394a}.se-collab-request-pitch{margin:13px 0 0;padding:12px 13px;border-left:3px solid #8279df;border-radius:0 10px 10px 0;background:#f8f7ff;color:#41465a;font-size:14px;line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere}.se-collab-request-note{display:grid;gap:5px;margin-top:12px;color:#4a4f5e;font-size:12px;font-weight:700}.se-collab-request-note textarea{box-sizing:border-box;width:100%;min-height:72px;padding:10px;border:1px solid #dfe1e8;border-radius:10px;background:#fff;color:#303442;font:14px/1.45 system-ui,sans-serif;resize:vertical}.se-collab-request-actions{display:flex;justify-content:flex-end;gap:9px;flex-wrap:wrap;margin-top:11px}.se-collab-request-actions button{min-height:42px}.se-collab-empty,.se-collab-loading,.se-collab-error{padding:28px 18px;border:1px dashed #d9dce6;border-radius:14px;background:#fff;color:#697080;text-align:center}.se-collab-loading[hidden]{display:none}
  @media(max-width:700px){.se-collab-form{grid-template-columns:1fr;padding:16px}.se-collab-span2,.se-collab-actions,.se-collab-status{grid-column:auto}.se-collab-head{padding:17px 16px 13px}.se-collab-form{gap:12px}.se-collab-actions{flex-direction:column-reverse;align-items:stretch}.se-collab-actions button{width:100%}.se-follower-alert-form{align-items:stretch;flex-direction:column}.se-follower-alert-form label,.se-product-alert-send{width:100%}.se-collab-admin-head{align-items:flex-start;flex-direction:column}.se-collab-admin-tools{width:100%}.se-collab-admin-tools select,.se-collab-admin-tools input{flex:1;min-width:0;width:100%}.se-collab-request-grid{grid-template-columns:1fr 1fr}.se-collab-request-card{padding:14px}.se-collab-request-actions{justify-content:stretch}.se-collab-request-actions button{flex:1}.se-income-calc-backdrop,.se-collab-backdrop{align-items:flex-end;padding:0}.se-income-calc-dialog,.se-collab-dialog{width:100%;max-height:calc(100dvh - 12px);border-radius:20px 20px 0 0;padding-bottom:env(safe-area-inset-bottom,0px)}.se-income-calc-estimator{padding:10px 16px 18px!important}.se-income-calc-estimator .se-calc-row{gap:8px}.se-income-calc-estimator .se-calc-type{width:44%}}
  @media(max-width:380px){.se-collab-request-grid{grid-template-columns:1fr}.se-income-calc-estimator .se-calc-type{width:46%}.se-income-calc-estimator .se-calc-type button{display:none}}
  @media(prefers-reduced-motion:reduce){.se-income-calc-backdrop,.se-collab-backdrop{scroll-behavior:auto}}
  html[data-theme="dark"] .se-income-calc-dialog,html[data-theme="dark"] .se-collab-dialog,html[data-theme="dark"] .se-follower-alert-card,html[data-theme="dark"] .se-collab-request-card,html[data-theme="dark"] .se-product-alert-row{background:#202020;color:#f5f5f5;border-color:rgba(255,255,255,.2)}html[data-theme="dark"] .se-income-calc-head,html[data-theme="dark"] .se-collab-head{background:#202020;color:#fff;border-color:rgba(255,255,255,.16)}html[data-theme="dark"] .se-income-calc-head h2,html[data-theme="dark"] .se-collab-head h2,html[data-theme="dark"] .se-collab-admin-head h1,html[data-theme="dark"] .se-collab-request-top h2{color:#fff}html[data-theme="dark"] .se-collab-field,html[data-theme="dark"] .se-follower-alert-form label{color:#eee}html[data-theme="dark"] .se-collab-field input,html[data-theme="dark"] .se-collab-field select,html[data-theme="dark"] .se-collab-field textarea,html[data-theme="dark"] .se-follower-alert-form select,html[data-theme="dark"] .se-collab-admin-tools select,html[data-theme="dark"] .se-collab-admin-tools input,html[data-theme="dark"] .se-collab-request-note textarea{background:#191919;color:#f5f5f5;border-color:rgba(255,255,255,.2)}
  `;
  const style = document.createElement('style');
  style.id = 'saleearn-requested-features-style';
  style.textContent = styles;
  document.head.appendChild(style);

  function authUid() {
    const u = state().currentUser || {};
    for (const value of [u.authId, u.id]) if (isUuid(value)) return String(value);
    return '';
  }
  async function getAuthUid() {
    const local = authUid();
    if (local) return local;
    try {
      const r = await window.supabaseClient?.auth?.getUser?.();
      const id = r?.data?.user?.id;
      return isUuid(id) ? String(id) : '';
    } catch (_) { return ''; }
  }
  function sellerOwnerAuthId(sellerId) {
    const s = state();
    const id = String(sellerId || '');
    if (isUuid(id)) return id;
    const store = s.sellers?.[id] || {};
    const owner = String(store.owner || store.user_id || store.userId || store.authId || '');
    const user = (Array.isArray(s.users) ? s.users : []).find((u) =>
      String(u?.sellerId || '') === id || [u?.id,u?.authId,u?.userId].some((v) => v && String(v) === owner)
    );
    for (const value of [user?.authId, user?.id, store.user_id, store.userId, store.authId, owner]) if (isUuid(value)) return String(value);
    return '';
  }
  async function rpc(name, args = {}) {
    if (!window.supabaseClient?.rpc) throw new Error('Secure backend is unavailable. Please try again later.');
    const result = await window.supabaseClient.rpc(name, args);
    if (result?.error) throw new Error(result.error.message || 'The request could not be completed.');
    return result?.data;
  }

  /* Product-alert delivery uses private database functions, not the shared app snapshot. */
  function productAlertProducts() {
    const s = state();
    const sellerId = String(s.currentUser?.sellerId || window.currentSeller?.()?.id || '');
    const ownerId = sellerOwnerAuthId(sellerId);
    const products = Array.isArray(s.products) ? s.products : [];
    return products.filter((p) => {
      if (!p?.id || (String(p.sellerId || '') !== sellerId && String(p.seller_id || '') !== ownerId)) return false;
      if (p.hiddenByAdmin || p.deletedAt || p.status === 'deleted') return false;
      const status = String(p.status || '').toLowerCase();
      const approval = String(p.approvalStatus || 'APPROVED').toLowerCase();
      return (!status || ['active','live','published','approved'].includes(status)) && ['active','live','published','approved'].includes(approval);
    });
  }
  function mountFollowerAlerts() {
    if (route() !== 'dashboard/followers') return;
    const content = document.querySelector('.dashboard-shell .dash-content');
    if (!content || content.querySelector('.se-follower-alert-card')) return;
    const products = productAlertProducts();
    const card = document.createElement('section');
    card.className = 'se-follower-alert-card';
    card.setAttribute('aria-labelledby', 'se-follower-alert-title');
    const options = products.map((p) => `<option value="${html(p.id)}">${html(p.title || 'Untitled product')}</option>`).join('');
    card.innerHTML = `<div class="se-follower-alert-head"><div><h2 id="se-follower-alert-title">Send a product alert</h2><p>Choose a published product to notify your followers in their SaleEarn alert center. One alert per product each day.</p></div><span class="pill" aria-label="Follower count">${Object.keys(state().follows || {}).filter((key) => key.endsWith('_' + String(state().currentUser?.sellerId || ''))).length} followers</span></div><form class="se-follower-alert-form"><label for="se-follower-alert-product">Product<select id="se-follower-alert-product" name="productId" ${products.length ? '' : 'disabled'}><option value="">${products.length ? 'Choose a product…' : 'No published products available'}</option>${options}</select></label><button class="btn primary se-product-alert-send" type="submit" ${products.length ? 'disabled' : 'disabled'}>↗ Send alert</button></form><p class="se-product-alert-status" role="status" aria-live="polite">${products.length ? 'Alerts are sent through the in-app notification center.' : 'Publish a product before sending an alert.'}</p>`;
    content.appendChild(card);
    const form = card.querySelector('form');
    const select = card.querySelector('select');
    const button = card.querySelector('button[type="submit"]');
    const status = card.querySelector('.se-product-alert-status');
    select?.addEventListener('change', () => { button.disabled = !select.value; });
    form?.addEventListener('submit', async (event) => {
      event.preventDefault();
      const productId = String(select?.value || '');
      if (!productId || button.disabled) return;
      const product = products.find((p) => String(p.id) === productId);
      button.disabled = true;
      status.dataset.tone = '';
      status.textContent = 'Sending to followers…';
      try {
        const result = await rpc('se_product_alert_send', { p_product_id: productId });
        const count = Number(result?.recipient_count ?? result?.[0]?.recipient_count ?? 0);
        status.dataset.tone = 'success';
        status.textContent = count ? `Alert sent to ${count} follower${count === 1 ? '' : 's'}${product?.title ? ` about “${product.title}”` : ''}.` : 'The alert was recorded, but there were no eligible followers to notify.';
        window.toast?.(count ? `Product alert sent to ${count} followers` : 'No eligible followers to notify');
      } catch (error) {
        status.dataset.tone = 'error';
        status.textContent = error.message || 'The alert could not be sent.';
      } finally {
        button.disabled = !select?.value;
      }
    });
  }

  let alertListToken = 0;
  async function mountProductAlertsInInbox() {
    const panel = document.querySelector('.se-notif-panel');
    if (!panel || panel.querySelector('.se-product-alert-section')) return;
    const section = document.createElement('section');
    section.className = 'se-product-alert-section';
    section.innerHTML = '<h3>Product alerts</h3><div class="se-product-alert-list"><p class="se-product-alert-empty">Loading product alerts…</p></div>';
    const list = section.querySelector('.se-product-alert-list');
    const existing = panel.querySelector('.se-notif-list');
    if (existing) existing.before(section); else panel.appendChild(section);
    const token = ++alertListToken;
    try {
      const rows = await rpc('se_product_alerts_for_me', { p_limit: 50 });
      if (!section.isConnected || token !== alertListToken) return;
      if (!Array.isArray(rows) || !rows.length) {
        list.innerHTML = '<p class="se-product-alert-empty">No product alerts yet.</p>';
        return;
      }
      list.innerHTML = rows.map((row) => `<button type="button" class="se-product-alert-row ${row.read_at ? '' : 'is-unread'}" data-alert-id="${html(row.alert_id)}" data-product-id="${html(row.product_id)}" aria-label="${html(row.read_at ? '' : 'New alert: ')}${html(row.product_title || 'Product update')}"><span class="se-product-alert-dot" ${row.read_at ? 'hidden' : ''}></span><span><b>${html(row.product_title || 'Product update')}</b><small>${html(row.seller_name || 'A store you follow')} shared a product update · ${html(row.sent_at ? new Date(row.sent_at).toLocaleString('en-IN') : '')}</small></span></button>`).join('');
      list.querySelectorAll('[data-alert-id]').forEach((button) => button.addEventListener('click', async () => {
        const alertId = button.dataset.alertId;
        try { await rpc('se_product_alert_mark_read', { p_alert_id: alertId }); } catch (error) { console.warn('Product alert read state could not be saved:', error); }
        button.classList.remove('is-unread');
        button.querySelector('.se-product-alert-dot')?.setAttribute('hidden', '');
        const productId = button.dataset.productId;
        window.closeSENotifications?.();
        if (productId) window.go?.('product/' + encodeURIComponent(productId));
      }));
    } catch (error) {
      if (section.isConnected) list.innerHTML = `<p class="se-product-alert-empty">${html(error.message || 'Product alerts are temporarily unavailable.')}</p>`;
    }
  }
  const openNotifications = window.openSENotifications;
  if (typeof openNotifications === 'function') {
    window.openSENotifications = function (...args) {
      const result = openNotifications.apply(this, args);
      setTimeout(() => { mountProductAlertsInInbox(); mountCollabNotifications(); }, 0);
      return result;
    };
  }

  async function mountCollabNotifications() {
    const panel=document.querySelector('.se-notif-panel'); if(!panel || panel.querySelector('.se-collab-alert-section')) return;
    const section=document.createElement('section'); section.className='se-product-alert-section se-collab-alert-section';
    section.innerHTML='<h3>Collaboration updates</h3><div class="se-product-alert-list"><p class="se-product-alert-empty">Loading updates…</p></div>';
    (panel.querySelector('.se-notif-list') || panel.firstChild)?.before(section); if(!section.isConnected)panel.appendChild(section);
    const list=section.querySelector('.se-product-alert-list');
    try {const rows=await rpc('se_collab_notifications_for_me');if(!section.isConnected)return;list.innerHTML=rows.length?rows.map(r=>`<button type="button" class="se-product-alert-row ${r.read_at?'':'is-unread'}" data-collab-notification="${html(r.id)}"><span class="se-product-alert-dot" ${r.read_at?'hidden':''}></span><span><b>${html(r.message)}</b><small>${html(collabDate(r.created_at))}</small></span></button>`).join(''):'<p class="se-product-alert-empty">No collaboration updates yet.</p>';list.querySelectorAll('[data-collab-notification]').forEach(btn=>btn.onclick=async()=>{try{await rpc('se_collab_notification_read',{p_id:btn.dataset.collabNotification});btn.classList.remove('is-unread');btn.querySelector('.se-product-alert-dot')?.setAttribute('hidden','');}catch(e){window.toast?.(e.message);}});}
    catch(e){list.innerHTML=`<p class="se-product-alert-empty">${html(e.message || 'Updates unavailable.')}</p>`;}
  }

  /* Backfill only the signed-in user's own legacy follows into a private relation table. */
  let followSyncAttemptedFor = '';
  async function syncCurrentUserFollows(force = false) {
    try { if (typeof ONLINE_READY !== 'undefined' && (!ONLINE_READY || ONLINE_LOADING)) return; } catch (_) {}
    const uid = await getAuthUid();
    if (!uid || (!force && followSyncAttemptedFor === uid)) return;
    if (followSyncAttemptedFor === uid && !force) return;
    followSyncAttemptedFor = uid;
    const s = state();
    const refs = [...new Set([uid, s.currentUser?.authId, s.currentUser?.id, s.currentUser?.userId].filter(Boolean).map(String))];
    const targetIds = new Set();
    for (const key of Object.keys(s.follows || {})) {
      const ref = refs.find((value) => key.startsWith(value + '_'));
      if (!ref) continue;
      const publicSellerId = key.slice(ref.length + 1);
      const ownerId = sellerOwnerAuthId(publicSellerId);
      if (ownerId && ownerId !== uid) targetIds.add(ownerId);
    }
    if (targetIds.size > 1000) {
      console.warn('Secure follow sync skipped: too many followed stores for one batch.');
      followSyncAttemptedFor = '';
      return;
    }
    try {
      await rpc('se_seller_follow_sync', { p_seller_ids: [...targetIds] });
    } catch (error) {
      console.warn('Secure follow sync is unavailable:', error.message || error);
    }
  }
  const oldToggleFollow = window.toggleFollow;
  if (typeof oldToggleFollow === 'function' && !window.__seRequestedFollowWrapper) {
    window.__seRequestedFollowWrapper = true;
    window.toggleFollow = function (...args) {
      const result = oldToggleFollow.apply(this, args);
      followSyncAttemptedFor = '';
      setTimeout(() => syncCurrentUserFollows(true), 0);
      return result;
    };
  }
  const oldRestoreSession = window.restoreSupabaseSession;
  if (typeof oldRestoreSession === 'function' && !window.__seRequestedFollowRestoreWrapped) {
    window.__seRequestedFollowRestoreWrapped = true;
    window.restoreSupabaseSession = async function (...args) {
      const result = await oldRestoreSession.apply(this, args);
      followSyncAttemptedFor = '';
      setTimeout(() => syncCurrentUserFollows(true), 0);
      return result;
    };
  }
  window.addEventListener('online', () => { followSyncAttemptedFor = ''; syncCurrentUserFollows(true); });

  function closeCollabDialog() {
    const overlay = document.querySelector('.se-collab-backdrop');
    if (!overlay) return;
    document.removeEventListener('keydown', overlay.__seKeydown);
    overlay.remove();
    overlay.__seTrigger?.focus?.();
  }
  function showCollabRequestForm(dialog, existing) {
    const user = state().currentUser || {};
    dialog.insertAdjacentHTML('beforeend', `<form class="se-collab-form"><label class="se-collab-field">Your name<input name="creator_name" autocomplete="name" minlength="2" maxlength="120" required value="${html(user.name || '')}"></label><label class="se-collab-field">Email<input name="contact_email" type="email" autocomplete="email" maxlength="254" required value="${html(user.email || '')}"></label><label class="se-collab-field">Phone / WhatsApp <span style="font-weight:400;color:#737987">(optional)</span><input name="contact_phone" type="tel" autocomplete="tel" maxlength="30" placeholder="+91…"></label><label class="se-collab-field">Platform<select name="platform" required><option value="">Choose a platform…</option><option>Instagram</option><option>YouTube</option><option>TikTok</option><option>X</option><option>Other</option></select></label><label class="se-collab-field se-collab-span2">Profile or channel URL<input name="profile_url" type="url" autocomplete="url" maxlength="400" placeholder="https://…" required></label><label class="se-collab-field">Audience size<input name="audience_size" type="number" min="0" max="1000000000" step="1" inputmode="numeric" placeholder="e.g. 12000" required></label><label class="se-collab-field">Content category<select name="category" required><option value="">Choose a category…</option><option>Education</option><option>Business</option><option>Design</option><option>Technology</option><option>Entertainment</option><option>Fitness & wellness</option><option>Other</option></select></label><label class="se-collab-field se-collab-span2">Tell us about your audience and collaboration idea<textarea name="pitch" minlength="20" maxlength="2000" placeholder="Describe your audience, content, and what kind of collaboration you have in mind." required></textarea></label><p class="se-collab-status" role="status" aria-live="polite"></p><div class="se-collab-actions"><button type="button" class="btn" data-collab-close>Cancel</button><button type="submit" class="btn primary">Submit request</button></div></form>`);
    dialog.querySelectorAll('[data-collab-close]').forEach((button) => button.addEventListener('click', closeCollabDialog));
    const form = dialog.querySelector('form');
    form?.addEventListener('submit', async (event) => {
      event.preventDefault();
      const status = form.querySelector('.se-collab-status');
      const submit = form.querySelector('[type="submit"]');
      if (!form.reportValidity()) return;
      const values = new FormData(form);
      submit.disabled = true;
      let submitted = false;
      status.textContent = 'Submitting your request…';
      try {
        await rpc('se_collab_submit', {
          p_creator_name: String(values.get('creator_name') || '').trim(),
          p_contact_email: String(values.get('contact_email') || '').trim(),
          p_contact_phone: String(values.get('contact_phone') || '').trim(),
          p_platform: String(values.get('platform') || ''),
          p_profile_url: String(values.get('profile_url') || '').trim(),
          p_audience_size: Number(values.get('audience_size')),
          p_category: String(values.get('category') || ''),
          p_pitch: String(values.get('pitch') || '').trim()
        });
        submitted = true;
        window.toast?.('Collaboration request submitted');
        await showCollabOverview(dialog, 0);
      } catch (error) {
        status.dataset.tone = 'error';
        status.textContent = submitted ? 'Request submitted, but the overview could not load. Close and reopen Collab request to check it.' : (error.message || 'The request could not be submitted.');
        submit.disabled = submitted;
      }
    });
  }
  async function showCollabOverview(dialog, offset = 0) {
    const result = await rpc('se_collab_my_list', { p_offset: offset });
    if (!dialog.isConnected) return;
    dialog.querySelectorAll(':scope > :not(.se-collab-head)').forEach(el => el.remove());
    const rows = Array.isArray(result?.rows) ? result.rows : [];
    const panel = document.createElement('div'); panel.className = 'se-collab-overview';
    panel.innerHTML = `<div class="se-overview-title"><div><h3>Your requests</h3><p>Track decisions and replies here.</p></div><span>${Number(result?.used || 0)} / 3 today · IST</span></div><div class="se-overview-list">${rows.slice(0,10).map(r => `<article class="se-overview-item"><div><b>${html(r.platform)} · ${html(r.category)}</b><span class="se-collab-status-chip" data-status="${html(r.status)}">${html(r.status)}</span></div><p>Submitted ${html(collabDate(r.created_at))}</p><p>${html(r.pitch)}</p>${r.admin_note ? `<p class="se-overview-reply"><strong>Admin reply:</strong> ${html(r.admin_note)}</p>` : r.status === 'APPROVED' ? '<p class="se-overview-reply">Approved. The team has not added a reply yet.</p>' : ''}${r.deleted_by_admin_at ? '<p>Removed from the admin queue.</p>' : ''}${r.status === 'PENDING' && !r.deleted_by_admin_at ? `<button type="button" class="btn" data-cancel-own="${html(r.id)}">Cancel request</button>` : ''}</article>`).join('') || '<p>No requests yet. Start a collaboration below.</p>'}</div><div class="se-collab-pages"><button type="button" class="btn" data-my-prev ${offset <= 0 ? 'disabled' : ''}>← Previous</button><span>Page ${Math.floor(offset/10)+1}</span><button type="button" class="btn" data-my-next ${rows.length <= 10 ? 'disabled' : ''}>Next →</button></div><button type="button" class="btn primary se-new-request" data-new-collab ${Number(result?.used || 0) >= 3 ? 'disabled' : ''}>+ Send another request</button><p class="se-overview-hint">Maximum 3 requests per day, resetting at midnight India time. Cancelling or removing a request does not reset the limit.</p><p class="se-overview-error" role="alert"></p>`;
    dialog.appendChild(panel);
    panel.querySelector('[data-my-prev]').onclick = () => showCollabOverview(dialog, Math.max(0,offset-10)).catch(e => panel.querySelector('.se-overview-error').textContent=e.message);
    panel.querySelector('[data-my-next]').onclick = () => showCollabOverview(dialog, offset+10).catch(e => panel.querySelector('.se-overview-error').textContent=e.message);
    panel.querySelector('[data-new-collab]').onclick = () => { panel.remove(); showCollabRequestForm(dialog); dialog.querySelector('input')?.focus(); };
    panel.querySelectorAll('[data-cancel-own]').forEach(button => button.onclick = async () => {
      if (!confirm('Cancel this pending request? This will not restore your daily limit.')) return;
      button.disabled = true;
      try { await rpc('se_collab_cancel_own', {p_request_id:button.dataset.cancelOwn}); await showCollabOverview(dialog,offset); }
      catch(e) { button.disabled=false; panel.querySelector('.se-overview-error').textContent=e.message; }
    });
  }
  async function openCollabDialog(trigger) {
    if (document.querySelector('.se-collab-backdrop')) return;
    const overlay = document.createElement('div');
    overlay.className = 'se-collab-backdrop';
    overlay.setAttribute('role', 'presentation');
    overlay.__seTrigger = trigger || document.activeElement;
    const dialog = document.createElement('section');
    dialog.className = 'se-collab-dialog';
    dialog.setAttribute('role', 'dialog');
    dialog.setAttribute('aria-modal', 'true');
    dialog.setAttribute('aria-labelledby', 'se-collab-title');
    dialog.innerHTML = `<header class="se-collab-head"><div><span class="se-collab-kicker">CREATOR PARTNERSHIPS</span><h2 id="se-collab-title">Request a collaboration</h2><p>Share a few details so the SaleEarn team can review your idea.</p></div><button type="button" class="se-collab-close" aria-label="Close collaboration request">×</button></header><p class="se-collab-status" role="status" aria-live="polite" style="padding:18px 22px">Checking your request status…</p>`;
    overlay.appendChild(dialog);
    overlay.addEventListener('click', (event) => { if (event.target === overlay) closeCollabDialog(); });
    overlay.__seKeydown = (event) => { if (event.key === 'Escape') { event.preventDefault(); closeCollabDialog(); } };
    document.addEventListener('keydown', overlay.__seKeydown);
    dialog.querySelector('.se-collab-close')?.addEventListener('click', closeCollabDialog);
    document.body.appendChild(overlay);
    try {
      await showCollabOverview(dialog, 0);
      dialog.querySelector('button[data-new-collab]')?.focus();
    } catch (error) {
      const status = dialog.querySelector('.se-collab-status');
      if (status) {
        status.dataset.tone = 'error';
        status.textContent = error.message || 'The collaboration form is temporarily unavailable.';
      }
    }
  }
  window.openSECollabRequest = openCollabDialog;
  function mountPartnerCollab() {
    if (!['dashboard/partner','dashboard/referral'].includes(route())) return;
    if (window.seAdminPreviewing?.()) return;
    const root = document.getElementById('pe-root');
    const actions = root?.querySelector('.pe-hero-actions');
    if (actions && !actions.querySelector('.se-collab-trigger')) {
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'btn primary se-collab-trigger';
      button.setAttribute('aria-haspopup', 'dialog');
      button.innerHTML = '<span aria-hidden="true">🤝</span><span>Collab request</span>';
      button.addEventListener('click', () => openCollabDialog(button));
      actions.appendChild(button);
      return;
    }
    if (route() === 'dashboard/referral') {
      const content = document.querySelector('.dashboard-shell .dash-content');
      if (content && !content.querySelector('.se-collab-trigger')) {
        const card = document.createElement('section');
        card.className = 'se-follower-alert-card';
        card.innerHTML = '<div class="se-follower-alert-head"><div><h2>Partner with SaleEarn</h2><p>Have a creator collaboration idea? Send the team a request for review.</p></div><button type="button" class="btn primary se-collab-trigger">Collab request</button></div>';
        card.querySelector('button').addEventListener('click', (event) => openCollabDialog(event.currentTarget));
        content.prepend(card);
      }
    }
  }

  let adminLoadToken = 0;
  let adminFilter = 'PENDING';
  function mountAdminNavigation() {
    if (!route().startsWith('admin/')) return;
    const nav = document.querySelector('.admin-side .as-nav, .admin-side nav');
    if (!nav || nav.querySelector('[data-se-collab-nav]')) return;
    const group = [...nav.querySelectorAll('.admin-nav-title')].find((el) => el.textContent.trim().toUpperCase() === 'BUSINESS');
    if (!group) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'admin-link se-collab-admin-nav' + (route() === 'admin/collab-requests' ? ' active' : '');
    button.dataset.seCollabNav = 'true';
    if (route() === 'admin/collab-requests') button.setAttribute('aria-current', 'page');
    button.innerHTML = '<span aria-hidden="true">🤝</span><span class="label">Collab requests</span>';
    button.addEventListener('click', () => window.adminNav?.('collab-requests'));
    group.after(button);
  }
  function collabDate(value) {
    const date = value ? new Date(value) : null;
    return date && Number.isFinite(date.getTime()) ? date.toLocaleString('en-IN') : '—';
  }
  let collabRows = [], collabOffset = 0, collabSearch = '', collabDebounce;
  function collabCard(row) {
    return `<button type="button" class="se-collab-request-card se-compact-request" data-open-collab="${html(row.id)}"><span><strong>${html(row.creator_name || 'Creator')}</strong><small>${html(row.platform)} · ${html(row.category)} · ${html(collabDate(row.created_at))}</small></span><span class="se-collab-status-chip" data-status="${html(row.status)}">${html(row.status)}</span><span aria-hidden="true">→</span></button>`;
  }
  function showAdminCollabDetail(root, row) {
    const overlay = document.createElement('div'); overlay.className='se-collab-backdrop';
    const pending = row.status === 'PENDING';
    overlay.innerHTML = `<section class="se-collab-dialog se-admin-detail" role="dialog" aria-modal="true" aria-labelledby="se-admin-detail-title"><header class="se-collab-head"><div><span class="se-collab-kicker">COLLAB REQUEST</span><h2 id="se-admin-detail-title">${html(row.creator_name)}</h2><p>Received ${html(collabDate(row.created_at))}</p></div><button type="button" class="se-collab-close" data-detail-close aria-label="Close details">×</button></header><div class="se-detail-body"><span class="se-collab-status-chip" data-status="${html(row.status)}">${html(row.status)}</span><div class="se-collab-request-grid"><div><small>Contact</small><b>${html(row.contact_email)}${row.contact_phone ? `<br>${html(row.contact_phone)}` : ''}</b></div><div><small>Platform</small><b>${html(row.platform)}<br>${html(row.profile_url)}</b></div><div><small>Audience / category</small><b>${html(Number(row.audience_size||0).toLocaleString('en-IN'))} · ${html(row.category)}</b></div></div><h3>Collaboration idea</h3><p class="se-collab-request-pitch">${html(row.pitch)}</p>${pending ? `<label class="se-collab-request-note">Reply to creator (visible to them)<textarea maxlength="1000" data-detail-note placeholder="Add a helpful reply or next steps…"></textarea></label>` : `<p><strong>Admin reply:</strong> ${html(row.admin_note || 'No reply added.')}</p>`}<p class="se-detail-error" role="alert"></p><div class="se-detail-actions">${pending ? '<button type="button" class="btn" data-decision="CANCELLED">Cancel request</button><button type="button" class="btn" data-decision="REJECTED">Reject</button><button type="button" class="btn primary" data-decision="APPROVED">Approve</button>' : ''}<button type="button" class="btn se-remove-request" data-remove-request>Delete from admin list</button></div></div></section>`;
    const trigger=document.activeElement;
    const close=()=>{document.removeEventListener('keydown',onkey);overlay.remove();trigger?.focus?.();};
    const onkey=e=>{if(e.key==='Escape') close();}; document.addEventListener('keydown',onkey);
    overlay.addEventListener('click', async e=>{
      if(e.target===overlay || e.target.closest('[data-detail-close]')) {close();return;}
      const decision=e.target.closest('[data-decision]'), remove=e.target.closest('[data-remove-request]');
      if(!decision && !remove) return;
      if(remove && !confirm('Remove this request from the admin list? The sender keeps their history. Pending requests will be cancelled.')) return;
      const btn=decision||remove; btn.disabled=true;
      try { if(remove) await rpc('se_collab_admin_remove',{p_request_id:row.id}); else await rpc('se_collab_admin_update',{p_request_id:row.id,p_status:decision.dataset.decision,p_admin_note:overlay.querySelector('[data-detail-note]')?.value || ''}); close(); await loadAdminCollabs(root); }
      catch(err){ overlay.querySelector('.se-detail-error').textContent=err.message || 'Could not update request.'; btn.disabled=false; }
    });
    document.body.appendChild(overlay); overlay.querySelector('[data-detail-close]').focus();
  }
  function mountAdminCollabPanel() {
    if (route() !== 'admin/collab-requests' || !window.isAdmin?.()) return;
    let root = document.querySelector('.admin-content');
    if (!root) { const app=document.getElementById('app'); const shell=window.adminLayout?.('collab-requests','Collab requests',''); if(app && shell) app.innerHTML=shell; root=document.querySelector('.admin-content'); }
    if(!root || root.dataset.seCollabPage==='true') return;
    mountAdminNavigation(); root.dataset.seCollabPage='true';
    const crumb=document.querySelector('.admin-top .as-breadcrumb b'); if(crumb) crumb.textContent='Collab requests';
    root.innerHTML=`<section class="se-collab-admin-page"><div class="se-collab-admin-head"><div><span class="se-collab-kicker">BUSINESS</span><h1>Collab requests</h1><p>Select a request to review its details and reply.</p></div><div class="se-collab-admin-tools"><select aria-label="Filter collaboration requests" data-collab-filter><option value="PENDING">Pending</option><option value="APPROVED">Approved</option><option value="REJECTED">Rejected</option><option value="CANCELLED">Cancelled</option><option value="ALL">All requests</option></select><input type="search" aria-label="Search collaboration requests" placeholder="Search requests…" data-collab-search><button type="button" class="btn" data-collab-refresh>Refresh</button></div></div><div class="se-collab-admin-results" aria-live="polite">Loading requests…</div><div class="se-collab-pages"><button type="button" class="btn" data-admin-prev>← Previous</button><span data-admin-page></span><button type="button" class="btn" data-admin-next>Next →</button></div></section>`;
    root.querySelector('[data-collab-filter]').value=adminFilter;
    root.onclick = e=>{if(e.target.closest('[data-collab-refresh]')) loadAdminCollabs(root); const open=e.target.closest('[data-open-collab]'); if(open){const row=collabRows.find(r=>r.id===open.dataset.openCollab);if(row)showAdminCollabDetail(root,row);} if(e.target.closest('[data-admin-prev]')){collabOffset=Math.max(0,collabOffset-10);loadAdminCollabs(root);} if(e.target.closest('[data-admin-next]')){collabOffset+=10;loadAdminCollabs(root);} };
    root.querySelector('[data-collab-filter]').onchange=e=>{adminFilter=e.target.value;collabOffset=0;loadAdminCollabs(root);};
    root.querySelector('[data-collab-search]').oninput=e=>{collabSearch=e.target.value.trim();clearTimeout(collabDebounce);collabDebounce=setTimeout(()=>{collabOffset=0;loadAdminCollabs(root);},300);};
    loadAdminCollabs(root);
  }
  async function loadAdminCollabs(root = document.querySelector('.admin-content')) {
    if(!root || route()!=='admin/collab-requests') return;
    const target=root.querySelector('.se-collab-admin-results'); if(!target)return; const token=++adminLoadToken;
    target.innerHTML='<div class="se-collab-loading" role="status">Loading requests…</div>';
    try {const rows=await rpc('se_collab_admin_list_v2',{p_status:adminFilter,p_search:collabSearch,p_offset:collabOffset}); if(!target.isConnected || token!==adminLoadToken)return; collabRows=Array.isArray(rows)?rows:[]; target.innerHTML=collabRows.length?collabRows.slice(0,10).map(collabCard).join(''):'<div class="se-collab-empty"><b>No requests found</b><p>Try a different filter or search.</p></div>'; root.querySelector('[data-admin-prev]').disabled=collabOffset===0;root.querySelector('[data-admin-next]').disabled=collabRows.length<=10;root.querySelector('[data-admin-page]').textContent=`Page ${Math.floor(collabOffset/10)+1}`;}
    catch(error){if(target.isConnected && token===adminLoadToken)target.innerHTML=`<div class="se-collab-error" role="alert"><b>Couldn’t load requests</b><p>${html(error.message || 'Please try again.')}</p><button type="button" class="btn" data-collab-refresh>Try again</button></div>`;}
  }
  window.seCollabAdminLoad = loadAdminCollabs;

  const seInterfaceStyle = document.createElement('style');
  seInterfaceStyle.id = 'se-chat-device-polish-v1';
  seInterfaceStyle.textContent = `
  .se-tour-help-menu.se-help-chat{width:min(430px,calc(100vw - 32px));height:min(700px,calc(100dvh - 96px));border:1px solid rgba(82,73,165,.18);border-radius:20px;box-shadow:0 24px 64px rgba(22,25,53,.24)}
  .se-help-chat-header{min-height:74px;padding:12px 14px;background:linear-gradient(115deg,#1c2344 0%,#343273 58%,#5546bd 100%);border-bottom:0;color:#fff}
  .se-help-brand{display:flex;align-items:center;gap:11px;min-width:0}
  .se-help-brand-mark{display:grid;place-items:center;flex:none;width:42px;height:42px;border:1px solid rgba(255,255,255,.25);border-radius:14px;background:rgba(255,255,255,.14);box-shadow:inset 0 1px rgba(255,255,255,.12)}
  .se-help-brand-mark svg{width:26px;height:26px;fill:none;stroke:#fff;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
  .se-help-chat-heading h2{color:#fff;font-size:17px;letter-spacing:-.02em}
  .se-help-chat-heading p{color:rgba(255,255,255,.78);font-size:12px}
  .se-help-chat-controls{display:flex;gap:7px;flex:none}
  .se-help-chat-controls button{display:grid;place-items:center;width:38px;height:38px;border:1px solid rgba(255,255,255,.22);border-radius:12px;background:rgba(255,255,255,.12);color:#fff;cursor:pointer}
  .se-help-chat-controls button:hover,.se-help-chat-controls button:focus-visible{background:rgba(255,255,255,.22);outline:2px solid rgba(255,255,255,.7);outline-offset:2px}
  .se-help-chat-controls .se-menu-close{font-size:24px;line-height:1}
  .se-help-chat-controls .se-chat-new svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
  .se-help-chat-suggestions{padding:2px 13px 12px;background:#fff}
  .se-help-chat-prompt-label{display:flex;align-items:center;gap:6px;margin:0 0 8px;color:#77798a;font-size:10px;font-weight:850;letter-spacing:.11em}
  .se-help-chat-prompt-label span{color:#695ce2;font-size:15px;line-height:1}
  .se-help-chat-prompts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;padding:0;background:transparent;overflow:visible}
  .se-help-chat-prompts button{display:flex;align-items:center;gap:7px;width:100%;min-width:0;min-height:42px;padding:7px 9px;border:1px solid #e7e6f0;border-radius:12px;background:#fff;color:#35374c;font:650 12px/1.25 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;white-space:normal;text-align:left;cursor:pointer;transition:background .15s,border-color .15s,transform .15s}
  .se-help-chat-prompts button:hover,.se-help-chat-prompts button:focus-visible{border-color:#8c83e6;background:#f8f7ff;outline:2px solid rgba(101,89,232,.16);outline-offset:1px}
  .se-help-prompt-icon{display:grid;place-items:center;flex:none;width:24px;height:24px;border-radius:8px;background:#f2f0ff;font-size:14px}
  .se-help-prompt-text{min-width:0;overflow-wrap:anywhere}
  .se-help-prompt-arrow{flex:none;width:14px;height:14px;margin-left:auto;fill:none;stroke:#77768e;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
  .se-help-chat-guides{padding:0 13px 10px}
  .se-help-chat-form{padding:11px 13px max(11px,env(safe-area-inset-bottom));}
  .se-help-chat-form input{height:46px;font-size:16px}
  .se-help-chat-form button{display:grid;place-items:center;flex:none;width:46px;min-width:46px;height:46px;padding:0;border-radius:14px}
  .se-help-chat-form button svg{width:20px;height:20px;fill:none;stroke:#fff;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
  @media(max-width:767px){
    .se-tour-help-menu.se-help-chat{inset:12px 12px auto;left:12px;bottom:auto;width:auto;height:min(88dvh,calc(100dvh - 24px));max-height:none;border-radius:22px}
    .se-help-chat-messages{min-height:100px;padding:14px}
    .se-help-chat-header{min-height:76px;padding:13px 14px}
  }
  @media(max-width:360px){.se-help-chat-prompts{grid-template-columns:1fr}.se-tour-help-menu.se-help-chat{inset:8px 8px max(8px,env(safe-area-inset-bottom));left:8px}}
  @media(prefers-reduced-motion:reduce){.se-tour-help-menu.se-help-chat,.se-help-chat-prompts button{animation:none!important;transition:none!important}}
  html[data-theme="dark"] .se-help-chat-suggestions,html[data-theme="dark"] .se-help-chat-prompts button,html[data-theme="dark"] .se-help-chat-guides{background:#202020;color:#f5f5f5}
  html[data-theme="dark"] .se-help-chat-prompts button{border-color:rgba(255,255,255,.2);color:#f5f5f5}
  html[data-theme="dark"] .se-help-prompt-icon{background:#393550}
  /* Chat empty state: suggested questions sit just below the greeting;
     when a question is sent the message area grows and suggestions move down. */
  .se-help-chat:not(.is-conversation) .se-help-chat-messages{flex:0 1 auto;min-height:0;max-height:30%;padding-bottom:8px}
  .se-help-chat:not(.is-conversation) .se-help-chat-suggestions{padding-top:10px}
  .se-help-chat:not(.is-conversation) .se-help-chat-guides{margin-top:auto}
  .se-help-chat.is-conversation .se-help-chat-messages{flex:1 1 0;min-height:70px}
  .se-help-chat-suggestions{flex:none;max-height:35%;overflow-y:auto;overscroll-behavior:contain}
  .se-help-chat-guides,.se-help-chat-form,.se-help-chat-header{flex-shrink:0}
  .se-help-chat-prompts button{min-height:48px}
  .se-help-prompt-icon svg,.se-help-chat-controls .se-menu-close svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
  .se-help-prompt-icon{color:#574bd4}
  .category-card .cat-icon svg{width:23px;height:23px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
  .category-card .cat-icon{color:#5b4dd2}
  html[data-theme="dark"] .category-card .cat-icon{color:#c5bbff}
  .category-filter-icon svg{width:19px;height:19px;vertical-align:middle;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
  @media(max-width:380px){.se-tour-actions{gap:6px}.se-tour-actions button{white-space:nowrap;padding:0 8px;font-size:12px}.se-tour-actions .spacer{min-width:0}}
  @media(max-width:360px){.se-help-chat-prompts{grid-template-columns:repeat(2,minmax(0,1fr))}.se-help-chat-prompts button{font-size:11px;padding:7px}}
  @media(max-height:560px){.se-help-chat-suggestions{max-height:30%}.se-help-chat:not(.is-conversation) .se-help-chat-messages{max-height:23%}}
  /* Explicit website theme takes precedence over the operating system theme. */
  html[data-theme="dark"] .se-tour-help-menu.se-help-chat{background:#11192c;color:#e8ecf7;border-color:#36415b;box-shadow:0 24px 64px rgba(0,0,0,.48)}
  html[data-theme="dark"] .se-tour-help-menu.se-help-chat .se-menu-close{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.28);color:#fff}
  html[data-theme="dark"] .se-help-chat-messages{background:#0b1324}
  html[data-theme="dark"] .se-help-message.assistant,html[data-theme="dark"] .se-help-result-intro,html[data-theme="dark"] .se-help-product{background:#18233a;color:#edf1fb;border-color:#35445f}
  html[data-theme="dark"] .se-help-message.user{background:#5b4ce1;color:#fff;border-color:#7668f0}
  html[data-theme="dark"] .se-help-chat-suggestions,html[data-theme="dark"] .se-help-chat-guides,html[data-theme="dark"] .se-help-chat-form{background:#11192c;color:#edf1fb;border-color:#34415b}
  html[data-theme="dark"] .se-help-chat-prompts button,html[data-theme="dark"] .se-tour-help-menu.se-help-chat button[data-guide]{background:#18233a;color:#edf1fb;border-color:#3a4863}
  html[data-theme="dark"] .se-help-chat-prompts button:hover,html[data-theme="dark"] .se-tour-help-menu.se-help-chat button[data-guide]:hover{background:#262e50;border-color:#a99eff}
  html[data-theme="dark"] .se-help-chat-prompt-label{color:#b7c2d7}
  html[data-theme="dark"] .se-help-prompt-icon{background:#322d59;color:#d7d0ff}
  html[data-theme="dark"] .se-help-prompt-arrow{stroke:#c5c1e6}
  html[data-theme="dark"] .se-help-chat-form input{background:#0b1324;color:#f3f5fc;border-color:#42516c}
  html[data-theme="dark"] .se-help-chat-form input::placeholder{color:#abb7cd;opacity:1}
  html[data-theme="dark"] .se-help-message-action{background:#302a56;color:#e2dcff;border-color:#655ca5}
  html[data-theme="dark"] .se-help-product-meta{color:#b5c1d5}
  html[data-theme="dark"] .se-help-product-price{color:#d2caff}
  html[data-theme="dark"] .se-tour-help{background:#18233a;color:#f2f4fb;border-color:#3e4c67}
  html[data-theme="dark"] .se-tour-help svg{stroke:#bfb5ff}
  html[data-theme="dark"] .se-tour-card,html[data-theme="dark"] .se-tour-dialog{background:#151f32;color:#edf1fb;border-color:#46536d;box-shadow:0 22px 65px rgba(0,0,0,.48)}
  html[data-theme="dark"] .se-tour-card h2,html[data-theme="dark"] .se-tour-dialog h2{color:#f5f7ff!important}
  html[data-theme="dark"] .se-tour-copy,html[data-theme="dark"] .se-tour-dialog p{color:#c4cede!important}
  html[data-theme="dark"] .se-tour-meta{color:#c1b8ff}
  html[data-theme="dark"] .se-tour-progress span{background:#414c62}
  html[data-theme="dark"] .se-tour-progress span.active{background:#a99cff}
  html[data-theme="dark"] .se-tour-actions button,html[data-theme="dark"] .se-tour-confirm-actions button{background:#202c43;color:#edf1fb;border-color:#465570}
  html[data-theme="dark"] .se-tour-actions button:hover,html[data-theme="dark"] .se-tour-confirm-actions button:hover{background:#303c58;border-color:#a99eff}
  html[data-theme="dark"] .se-tour-actions .primary,html[data-theme="dark"] .se-tour-confirm-actions .primary{background:#6556e8;color:#fff;border-color:#8c81f6}
  html[data-theme="dark"] .se-tour-actions .skip{color:#d2d9e8}
  html[data-theme="dark"] .se-desc-toolbar{background:#151f32;border-color:#3a4863}
  html[data-theme="dark"] .se-desc-toolbar .btn{background:#202c43!important;color:#eef2fb!important;border-color:#465570!important}
  html[data-theme="dark"] .se-desc-toolbar .btn:hover,html[data-theme="dark"] .se-desc-toolbar .btn[aria-pressed="true"]{background:#302b5a!important;color:#fff!important;border-color:#a99eff!important}
  html[data-theme="dark"] .se-desc-toolbar label,html[data-theme="dark"] .se-desc-live-note{color:#c5cfe1}
  html[data-theme="dark"] .se-desc-toolbar select,html[data-theme="dark"] [data-se-desc-live="true"],html[data-theme="dark"] .se-estimator input{background:#0b1324!important;color:#f1f4fb!important;border-color:#42516c!important}
  html[data-theme="dark"] [data-se-desc-live="true"] a{color:#c2b9ff}
  html[data-theme="dark"] .se-estimator{background:#18233a;color:#edf1fb;border-color:#42516c;box-shadow:none}
  html[data-theme="dark"] .se-estimator h3,html[data-theme="dark"] .se-estimator label{color:#f0f3fb}
  html[data-theme="dark"] .se-estimator p,html[data-theme="dark"] .se-estimator .se-est-note{color:#b9c5d8}
  html[data-theme="dark"] .se-device-notification-trigger{background:#292452;color:#eeeaff;border-color:#6e64b5}
  html[data-theme="dark"] .se-device-notification-trigger:hover{background:#393168;border-color:#afa5ff}
  html[data-theme="dark"] .se-device-notification-trigger[aria-pressed="true"]{background:#173a2a;color:#baf1cb;border-color:#42825d}
  .se-guide-spotlight .se-guide-copy{width:100%}
  .se-guide-spotlight .se-guide-copy>div{flex:1;min-width:0}
  .se-guide-spotlight .se-guide-actions{display:flex;flex-direction:row;align-items:center;gap:8px;flex:none}
  .se-device-notification-trigger{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 14px;border:1px solid #dcd9f4;border-radius:11px;background:#f7f6ff;color:#4035bc;font:750 13px/1.2 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;white-space:nowrap;cursor:pointer;transition:background .16s,border-color .16s,transform .16s}
  .se-device-notification-trigger:hover{background:#eeecff;border-color:#9e96ed;transform:translateY(-1px)}
  .se-device-notification-trigger:focus-visible{outline:3px solid rgba(100,82,235,.35);outline-offset:2px}
  .se-device-notification-trigger svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
  .se-device-notification-trigger[aria-pressed="true"]{border-color:#b9dfc8;background:#edf8f0;color:#216c40}
  .se-device-island{position:fixed;z-index:2147482005;top:max(12px,env(safe-area-inset-top));left:50%;display:grid;grid-template-columns:38px minmax(0,1fr);align-items:center;gap:10px;width:min(390px,calc(100vw - 24px));min-height:64px;padding:10px 15px 10px 11px;border:1px solid rgba(255,255,255,.18);border-radius:24px;background:linear-gradient(125deg,#15192c,#28264c 65%,#37316f);color:#fff;box-shadow:0 16px 45px rgba(11,13,28,.3);opacity:0;transform:translate(-50%,-145%) scale(.82);transform-origin:50% 0;pointer-events:none;transition:opacity .25s ease,transform .48s cubic-bezier(.18,.88,.28,1.22)}
  .se-device-island[data-visible="true"]{opacity:1;transform:translate(-50%,0) scale(1)}
  .se-device-island-icon{display:grid;place-items:center;width:38px;height:38px;border-radius:13px;background:rgba(255,255,255,.14);color:#bdb5ff}
  .se-device-island-icon svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
  .se-device-island[data-status="success"] .se-device-island-icon{background:#d9f4e4;color:#16723e}
  .se-device-island[data-status="warning"] .se-device-island-icon{background:#fff1d9;color:#985d05}
  .se-device-island-copy{min-width:0;display:grid;gap:2px}
  .se-device-island-copy strong{color:#fff;font-size:13px;line-height:1.3;letter-spacing:-.01em}
  .se-device-island-copy span{color:rgba(255,255,255,.78);font-size:12px;line-height:1.35;overflow-wrap:anywhere}
  @media(prefers-reduced-motion:reduce){.se-device-island{transition:opacity .15s linear,transform .15s linear}}
  @media(max-width:600px){.se-guide-spotlight{align-items:stretch!important;flex-direction:column!important;gap:12px}.se-guide-spotlight .se-guide-copy{width:100%!important}.se-guide-spotlight .se-guide-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));width:100%}.se-guide-spotlight .se-guide-actions .se-guide-start,.se-guide-spotlight .se-guide-actions .se-device-notification-trigger{display:flex;width:100%;min-width:0;min-height:46px;justify-content:center;box-sizing:border-box;margin:0;padding:0 8px;font-size:12px}.se-guide-spotlight .se-guide-actions .se-device-notification-trigger{gap:6px}}
  @media(max-width:360px){.se-guide-spotlight .se-guide-actions{grid-template-columns:1fr}}
  `;
  document.head.appendChild(seInterfaceStyle);

  let seDeviceIslandTimer = 0;
  function showDeviceIsland(status, title, message) {
    let island = document.querySelector('.se-device-island');
    if (!island) {
      island = document.createElement('div');
      island.className = 'se-device-island';
      island.setAttribute('role', 'status');
      island.setAttribute('aria-live', 'polite');
      island.innerHTML = '<span class="se-device-island-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></svg></span><span class="se-device-island-copy"><strong></strong><span></span></span>';
      document.body.appendChild(island);
    }
    island.dataset.status = status;
    const islandTitle = island.querySelector('strong');
    const islandMessage = island.querySelector('.se-device-island-copy span');
    islandTitle.textContent = title;
    islandTitle.style.setProperty('color', '#fff', 'important');
    islandMessage.textContent = message;
    islandMessage.style.setProperty('color', 'rgba(255,255,255,.82)', 'important');
    island.dataset.visible = 'false';
    clearTimeout(seDeviceIslandTimer);
    requestAnimationFrame(() => { if (island.isConnected) island.dataset.visible = 'true'; });
    seDeviceIslandTimer = window.setTimeout(() => { if (island.isConnected) island.dataset.visible = 'false'; }, 4300);
  }
  const draftStyle=document.createElement('style');
  draftStyle.textContent=`
  .se-help-message.has-listing-draft{width:min(100%,360px);max-width:100%;box-sizing:border-box;white-space:normal}
  .se-chat-draft-section{margin-top:10px;border:1px solid #dedfeb;border-radius:10px;background:#fff;overflow:hidden;color:#232738}
  .se-chat-draft-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:6px 10px;background:#f3f3f8;border-bottom:1px solid #e4e4ec}
  .se-chat-draft-head strong{font-size:13px}.se-chat-draft-section p{margin:0;padding:10px;white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px;line-height:1.5}
  .se-chat-copy{min-height:36px;display:inline-flex;align-items:center;gap:5px;padding:4px 8px;border:1px solid #d7d8e4;border-radius:7px;background:#fff;color:#41465b;cursor:pointer;font:600 12px system-ui}
  .se-chat-copy svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.7}.se-chat-copy:focus-visible{outline:2px solid #6559e8;outline-offset:2px}
  [data-listing-apply][hidden]{display:none!important}
  html[data-theme="dark"] .se-chat-draft-section{background:#18233a;border-color:#46536c;color:#f3f5fc}html[data-theme="dark"] .se-chat-draft-head{background:#242f47;border-color:#46536c}html[data-theme="dark"] .se-chat-copy{background:#303b54;color:#fff;border-color:#65718a}
  `;document.head.appendChild(draftStyle);

  const collabPolish = document.createElement('style');
  collabPolish.textContent = `
  .se-compact-request{display:flex!important;align-items:center;gap:16px;width:100%;text-align:left;cursor:pointer;margin:0 0 8px;min-height:76px;font:inherit}
  .se-compact-request>span:first-child{flex:1;min-width:0}.se-compact-request strong,.se-compact-request small{display:block;overflow-wrap:anywhere}.se-compact-request small{margin-top:5px;color:#687080;font-size:13px}
  .se-compact-request:hover,.se-compact-request:focus-visible{border-color:#7468e8;outline-offset:2px}.se-detail-body,.se-collab-overview{padding:20px 22px}.se-detail-body h3{font-size:16px;margin:20px 0 8px}.se-detail-body .se-collab-request-grid{margin-top:16px}.se-detail-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}.se-detail-actions button,.se-collab-pages button,.se-overview-item button{min-height:44px}.se-remove-request{color:#b12a35!important}.se-detail-error,.se-overview-error{color:#bb2635}.se-collab-status-chip[data-status="CANCELLED"]{background:#f1f1f2;color:#50535a}.se-collab-pages{display:flex;align-items:center;justify-content:center;gap:12px;margin:16px 0}.se-collab-pages span{font-size:13px}.se-collab-pages button:disabled,.se-new-request:disabled{opacity:.5;cursor:not-allowed}
  .se-overview-title{display:flex;align-items:start;justify-content:space-between;gap:8px}.se-overview-title h3{margin:0;font-size:18px}.se-overview-title p,.se-overview-hint{margin:4px 0 12px;color:#687080;font-size:13px}.se-overview-title span{white-space:nowrap;font-size:12px;font-weight:700}.se-overview-list{display:grid;gap:10px;max-height:48dvh;overflow-y:auto;overscroll-behavior:contain}.se-overview-item{padding:14px;border:1px solid #e6e5ef;border-radius:12px;overflow-wrap:anywhere}.se-overview-item>div{display:flex;justify-content:space-between;gap:8px}.se-overview-item p{margin:7px 0;color:#626a79;font-size:14px;white-space:pre-wrap}.se-overview-reply{padding:10px;background:#f4f2ff;border-radius:8px;color:#302d54!important}.se-new-request{width:100%;min-height:46px}.se-overview-hint{margin:8px 0 0}
  html[data-theme="dark"] .se-collab-head p,html[data-theme="dark"] .se-collab-admin-head p{color:#b8c2d4}html[data-theme="dark"] .se-detail-body .se-collab-request-grid div{background:#2a3040;border-color:#46536c}html[data-theme="dark"] .se-detail-body .se-collab-request-grid b{color:#f4f6fb}html[data-theme="dark"] .se-detail-body .se-collab-request-grid small{color:#b8c2d4}html[data-theme="dark"] .se-detail-body .se-collab-request-pitch{background:#2b304a;color:#eef1fa}html[data-theme="dark"] .se-detail-body .se-collab-request-note{color:#edf1fb}html[data-theme="dark"] .se-overview-item{border-color:#44506b}html[data-theme="dark"] .se-overview-item p,html[data-theme="dark"] .se-overview-title p,html[data-theme="dark"] .se-overview-hint,html[data-theme="dark"] .se-compact-request small{color:#b8c2d4}html[data-theme="dark"] .se-overview-reply{background:#262f4d;color:#edf1fb!important}html[data-theme="dark"] .se-collab-status-chip[data-status="CANCELLED"]{background:#343d4c;color:#fff}
  @media(max-width:700px){.se-detail-body,.se-collab-overview{padding:16px}.se-detail-actions button{flex:1 1 42%}.se-overview-title{flex-wrap:wrap}.se-compact-request{gap:8px}}
  @media(max-width:600px){.se-help-chat:not(.is-conversation) .se-help-chat-messages{flex:1 1 0;max-height:none;min-height:80px}.se-help-chat-suggestions{max-height:none;overflow:hidden;padding:6px 12px 8px}.se-help-chat-prompts{display:flex;gap:8px;overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x proximity;scrollbar-width:thin;padding:0 0 4px}.se-help-chat-prompts button{flex:0 0 auto;width:auto;max-width:230px;min-height:44px;white-space:nowrap;scroll-snap-align:start}.se-help-prompt-text{overflow:hidden;text-overflow:ellipsis}.se-help-chat-prompt-label{margin-bottom:4px}.se-help-chat-prompts .se-help-prompt-arrow{display:none}}
  `; document.head.appendChild(collabPolish);

  function syncDeviceNotificationButton(button) {
    const permission = ('Notification' in window) ? Notification.permission : 'unsupported';
    const enabled = permission === 'granted';
    button.setAttribute('aria-pressed', String(enabled));
    button.dataset.permission = permission;
    button.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${enabled ? '<path d="m5 12 4 4L19 6"/>' : '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>'}</svg><span>${enabled ? 'Alerts on' : 'Turn on alerts'}</span>`;
    button.title = enabled ? 'Browser notification permission is enabled' : 'Turn on device notifications for this browser';
  }
  async function enableDeviceNotifications(button) {
    if (!window.isSecureContext || !('Notification' in window)) {
      showDeviceIsland('warning', 'Device alerts unavailable', 'Open SaleEarn in a secure browser that supports notifications.');
      return;
    }
    if (Notification.permission === 'denied') {
      showDeviceIsland('warning', 'Notifications are blocked', 'Allow them in this site’s browser settings, then try again.');
      return;
    }
    if (Notification.permission === 'granted') {
      showDeviceIsland('success', 'Device permission is on', 'This browser is allowed to show SaleEarn notifications.');
      syncDeviceNotificationButton(button);
      return;
    }
    button.disabled = true;
    try {
      const permission = await Notification.requestPermission();
      syncDeviceNotificationButton(button);
      if (permission === 'granted') showDeviceIsland('success', 'Device permission is on', 'This browser is allowed to show SaleEarn notifications.');
      else if (permission === 'denied') showDeviceIsland('warning', 'Notifications are blocked', 'Allow them in this site’s browser settings, then try again.');
      else showDeviceIsland('info', 'No change made', 'You can enable notifications for this device later.');
    } catch (_) {
      showDeviceIsland('warning', 'Could not enable alerts', 'Your browser did not complete the notification request.');
    } finally { button.disabled = false; }
  }
  function layoutDeviceSpotlight(card) {
    const mobile = window.matchMedia('(max-width:600px)').matches;
    card.style.setProperty('flex-direction', mobile ? 'column' : 'row', 'important');
    card.style.setProperty('align-items', mobile ? 'stretch' : 'center', 'important');
    const copy = card.querySelector('.se-guide-copy');
    if (copy) {
      copy.style.setProperty('width', mobile ? '100%' : 'auto', 'important');
      copy.style.setProperty('align-self', mobile ? 'stretch' : 'auto', 'important');
      const text = copy.querySelector(':scope > div');
      if (text) { text.style.setProperty('flex', '1 1 auto', 'important'); text.style.setProperty('min-width', '0', 'important'); }
    }
    const actions = card.querySelector('.se-guide-actions');
    if (actions) {
      actions.style.setProperty('display', mobile ? 'grid' : 'flex', 'important');
      actions.style.setProperty('flex-direction', 'row', 'important');
      actions.style.setProperty('grid-template-columns', mobile ? (window.innerWidth <= 360 ? '1fr' : 'repeat(2,minmax(0,1fr))') : 'none', 'important');
      actions.style.setProperty('width', mobile ? '100%' : 'auto', 'important');
      actions.style.setProperty('gap', '8px', 'important');
      for (const button of actions.querySelectorAll('.se-guide-start,.se-device-notification-trigger')) {
        button.style.setProperty('width', mobile ? '100%' : 'auto', 'important');
        button.style.setProperty('min-width', '0', 'important');
        button.style.setProperty('min-height', mobile ? '46px' : '44px', 'important');
        button.style.setProperty('box-sizing', 'border-box', 'important');
      }
    }
  }
  let deviceLayoutResizeBound = false;
  function mountDeviceNotificationCTA() {
    const user = state().currentUser || {};
    const role = String(user.role || user.userRole || user.accountType || '').toLowerCase();
    if (route() !== 'dashboard/overview' || !(user.sellerId || user.isSeller || role === 'seller')) return;
    document.querySelectorAll('.se-guide-spotlight[data-guide-first-sale]').forEach((card) => {
      let button = card.querySelector('.se-device-notification-trigger');
      let guide = card.querySelector('.se-guide-start');
      let actions = card.querySelector('.se-guide-actions');
      if (!button) {
        if (!guide) return;
        actions = document.createElement('div');
        actions.className = 'se-guide-actions';
        guide.parentNode.insertBefore(actions, guide);
        actions.appendChild(guide);
        button = document.createElement('button');
        button.type = 'button';
        button.className = 'se-device-notification-trigger';
        button.setAttribute('aria-pressed', 'false');
        button.addEventListener('click', () => enableDeviceNotifications(button));
        actions.appendChild(button);
      }
      layoutDeviceSpotlight(card);
      syncDeviceNotificationButton(button);
    });
    if (!deviceLayoutResizeBound) {
      deviceLayoutResizeBound = true;
      window.addEventListener('resize', () => {
        document.querySelectorAll('.se-guide-spotlight[data-guide-first-sale]').forEach(layoutDeviceSpotlight);
      }, { passive: true });
    }
  }

  function polishCategoryIcons() {
    const paths = {
      'All':'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
      'Courses':'<path d="m2 9 10-5 10 5-10 5-10-5ZM6 11v5c3 3 9 3 12 0v-5M22 9v6"/>',
      'Reel Content Pack':'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 4l3 5M14 4l3 5m-7 3 5 2.5-5 2.5z"/>',
      'Editing Assets':'<circle cx="6" cy="6" r="2"/><circle cx="6" cy="18" r="2"/><path d="m8 7 12 11M8 17 20 6"/>',
      'Templates':'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/>',
      'Games':'<path d="M7 8h10c2 0 3 1 4 4l1 4c.4 2-1.4 3-3 2l-3-2H8l-3 2c-1.6 1-3.4 0-3-2l1-4c1-3 2-4 4-4ZM7 11v4M5 13h4M16 12h.01M19 14h.01"/>'
    };
    document.querySelectorAll('.sidebar-filter .filter-cat .category-filter-icon:not([data-se-icon])').forEach((slot) => {
      const label = slot.parentElement?.textContent || '';
      const name = Object.keys(paths).find((key) => label.includes(key));
      if (!name) return;
      slot.dataset.seIcon = name; slot.setAttribute('aria-hidden', 'true');
      slot.innerHTML = `<svg viewBox="0 0 24 24" focusable="false">${paths[name]}</svg>`;
    });
    document.querySelectorAll('.category-grid .category-card .cat-icon:not([data-se-icon])').forEach((slot) => {
      const label = slot.closest('.category-card')?.querySelector('h3')?.textContent.trim();
      if (!paths[label]) return;
      slot.dataset.seIcon = label; slot.setAttribute('aria-hidden', 'true');
      slot.innerHTML = `<svg viewBox="0 0 24 24" focusable="false">${paths[label]}</svg>`;
    });
  }
  function installFeatures() {
    polishCategoryIcons();
    mountDeviceNotificationCTA();
    mountFollowerAlerts();
    mountPartnerCollab();
    mountAdminNavigation();
    mountAdminCollabPanel();
    if (state().currentUser) syncCurrentUserFollows();
  }
  const oldRender = window.render;
  if (typeof oldRender === 'function' && !window.__seRequestedFeaturesRenderWrapped) {
    window.__seRequestedFeaturesRenderWrapped = true;
    window.render = function (...args) {
      const result = oldRender.apply(this, args);
      setTimeout(installFeatures, 0);
      return result;
    };
  }
  let featureTimer = 0;
  const featureObserver = new MutationObserver((records) => {
    if (!records.some(record => {
      const el = record.target.nodeType === 1 ? record.target : record.target.parentElement;
      return !el?.closest('.se-tour-layer,.se-tour-help-menu,.se-tour-help,.se-income-calc-backdrop,.se-estimator');
    })) return;
    clearTimeout(featureTimer);
    featureTimer = setTimeout(installFeatures, 80);
  });
  featureObserver.observe(document.body, { childList: true, subtree: true });
  window.addEventListener('hashchange', installFeatures);
  installFeatures();
})();
