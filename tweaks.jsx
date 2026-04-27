// MiND Lab — Tweaks panel
// Exposes a small, purposeful set of knobs: theme, density, hero motif, accent tuning.

const { useEffect } = React;

const MIND_TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "light",
  "density": "compact",
  "heroMotif": "network",
  "accent": "#00A8A8",
  "showPulse": true
}/*EDITMODE-END*/;

function MiNDTweaksApp() {
  const [t, setTweak] = useTweaks(MIND_TWEAK_DEFAULTS);

  // Apply to document root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', t.theme);
    document.documentElement.setAttribute('data-density', t.density);
    document.documentElement.style.setProperty('--teal', t.accent);

    // Hero motif switching (only on pages with #hero-vis)
    const vis = document.getElementById('hero-vis');
    if (vis) {
      vis.setAttribute('data-motif', t.heroMotif);
      // Simple visibility toggle
      vis.style.opacity = t.heroMotif === 'off' ? '0' : '1';
      vis.style.transform = t.heroMotif === 'minimal' ? 'scale(0.85)' : 'scale(1)';
      vis.style.transition = 'opacity 300ms ease, transform 400ms ease';
    }

    // Pulse toggle
    document.documentElement.style.setProperty('--pulse-on', t.showPulse ? '1' : '0');
  }, [t.theme, t.density, t.accent, t.heroMotif, t.showPulse]);

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Appearance" />
      <TweakRadio
        label="Theme"
        value={t.theme}
        options={['light', 'dark']}
        onChange={(v) => setTweak('theme', v)}
      />
      <TweakRadio
        label="Density"
        value={t.density}
        options={['compact', 'regular', 'roomy']}
        onChange={(v) => setTweak('density', v)}
      />
      <TweakColor
        label="Accent"
        value={t.accent}
        onChange={(v) => setTweak('accent', v)}
      />

      <TweakSection label="Hero" />
      <TweakRadio
        label="Motif"
        value={t.heroMotif}
        options={['network', 'minimal', 'off']}
        onChange={(v) => setTweak('heroMotif', v)}
      />
      <TweakToggle
        label="Pulse nodes"
        value={t.showPulse}
        onChange={(v) => setTweak('showPulse', v)}
      />
    </TweaksPanel>
  );
}

const __tw_root = document.getElementById('tweaks-root');
if (__tw_root) {
  ReactDOM.createRoot(__tw_root).render(<MiNDTweaksApp />);
}
