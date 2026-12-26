// A component whose file is downloaded only when it is asked for. `React.lazy` throws a download that fails at the page, and
// keeps the failure for good; here the caller is told, and may ask again: the map of the gate, the television.
import * as React from "react";

export function useOnDemand<P>(load: () => Promise<React.ComponentType<P>>) {
  const [Loaded, setLoaded] = React.useState<React.ComponentType<P> | null>(null);
  const [failed, setFailed] = React.useState(false);
  // Asked for once, whoever asks (the button, then the frame it opened coming into view): a second component would replace the
  // first on the page, and take the focus with it.
  const asked = React.useRef(false);
  const ask = React.useCallback(() => {
    if (asked.current) {
      return;
    }
    asked.current = true;
    setFailed(false);
    load().then(
      (component) => setLoaded(() => component),
      () => {
        asked.current = false;
        setFailed(true);
      },
    );
  }, [load]);
  return { Loaded, failed, ask };
}
