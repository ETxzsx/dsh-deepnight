window.__ModuleLoader__.load({
  id: 'dsh-deepnight',
  factory: function () {
    var module = { exports: {} }
    var exports = module.exports
    var STYLE_ID = 'dsh-deepnight-style'
    var CSS = [
      'html.dsh-deepnight{color-scheme:dark;background:#070d18}',
      'body[data-ds-dark-theme]{',
      '  --dsw-static-neutral-bluish-00:#f2f7ff !important;',
      '  --dsw-static-neutral-bluish-50:#e8effc !important;',
      '  --dsw-static-neutral-bluish-60:#e2ebfa !important;',
      '  --dsw-static-neutral-bluish-75:#dbe6f7 !important;',
      '  --dsw-static-neutral-bluish-100:#cfdcf1 !important;',
      '  --dsw-static-neutral-bluish-150:#c6d4ec !important;',
      '  --dsw-static-neutral-bluish-200:#b7c8e4 !important;',
      '  --dsw-static-neutral-bluish-300:#9db1d2 !important;',
      '  --dsw-static-neutral-bluish-400:#8298bc !important;',
      '  --dsw-static-neutral-bluish-500:#6980a4 !important;',
      '  --dsw-static-neutral-bluish-600:#52688b !important;',
      '  --dsw-static-neutral-bluish-700:#3d5273 !important;',
      '  --dsw-static-neutral-bluish-750:#31445f !important;',
      '  --dsw-static-neutral-bluish-800:#25374e !important;',
      '  --dsw-static-neutral-bluish-850:#1a2a3f !important;',
      '  --dsw-static-neutral-bluish-875:#162437 !important;',
      '  --dsw-static-neutral-bluish-900:#111c2d !important;',
      '  --dsw-static-neutral-bluish-950:#0b1322 !important;',
      '  --dsw-static-neutral-bluish-1000:#070d18 !important;',
      '  --dsw-alias-brand-primary:#7aa2ff !important;',
      '  --dsw-alias-brand-primary-invert:#7aa2ff !important;',
      '  --dsw-alias-button-primary-fill:#7aa2ff !important;',
      '  --dsw-alias-button-primary-hover:#99b8ff !important;',
      '  --dsw-alias-button-primary-dimmed:#31445f !important;',
      '  --dsw-menu-surface-fill:rgba(23,35,53,.78) !important;',
      '  --dsw-alias-border-l1:rgba(122,162,255,.10) !important;',
      '  --dsw-alias-border-l2:rgba(122,162,255,.16) !important;',
      '  --dsw-alias-border-l3:rgba(122,162,255,.24) !important;',
      '  --dsw-alias-bg-mask-2:#050a12cc !important;',
      '  --dsh-scrollbar-thumb:#25374e;',
      '  --dsh-scrollbar-thumb-hover:#3d5273;',
      '  --dsh-scrollbar-thumb-border:#0b1322;',
      '}',
      'body[data-ds-dark-theme].dsh-deepnight{',
      '  background-color:#0b1322;',
      '  background-image:',
      '    radial-gradient(1100px 720px at 100% -12%, rgba(86,120,255,.12), transparent 62%),',
      '    radial-gradient(900px 620px at -12% 112%, rgba(0,190,255,.06), transparent 58%);',
      '  background-attachment:fixed;',
      '}',
      'body[data-ds-dark-theme].dsh-deepnight ::selection{background:rgba(122,162,255,.34);color:#f2f7ff}',
      'body[data-ds-dark-theme].dsh-deepnight :focus-visible{outline-color:rgba(122,162,255,.55)}',
      'body[data-ds-dark-theme].dsh-deepnight *::-webkit-scrollbar{width:10px;height:10px}',
      'body[data-ds-dark-theme].dsh-deepnight *::-webkit-scrollbar-thumb{background:#25374e;border:2px solid transparent;background-clip:padding-box;border-radius:8px}',
      'body[data-ds-dark-theme].dsh-deepnight *::-webkit-scrollbar-thumb:hover{background:#3d5273;border:2px solid transparent;background-clip:padding-box}',
      'body[data-ds-dark-theme].dsh-deepnight *::-webkit-scrollbar-track{background:transparent}',
    ].join('\n')


    function injectStyle() {
      if (typeof document === 'undefined') return
      var head = document.head || document.documentElement
      if (!head) return
      var old = document.getElementById(STYLE_ID)
      if (old) old.parentNode.removeChild(old)
      var el = document.createElement('style')
      el.id = STYLE_ID
      el.dataset.plugin = 'dsh-deepnight'
      el.textContent = CSS
      head.appendChild(el)
    }

    function uninstall() {
      if (typeof document === 'undefined') return
      var el = document.getElementById(STYLE_ID)
      if (el) el.parentNode.removeChild(el)
    }

    function apply(ctx) {
      injectStyle()
      try {
        if (ctx && ctx.theme && typeof ctx.theme.setTheme === 'function') ctx.theme.setTheme('dark')
      } catch (_) {}
      try {
        if (ctx && typeof ctx.effect === 'function') {
          ctx.effect(function () { return uninstall }, 'deepnight skin')
        }
      } catch (_) {}
    }

    exports.name = 'dsh-deepnight'
    exports.apply = apply
    exports.inject = ['theme']
    return module.exports
  },
})
