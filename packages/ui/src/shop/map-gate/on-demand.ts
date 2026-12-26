// A component whose file is downloaded only when it is asked for. `React.lazy` throws a download that fails at the page, and
// keeps the failure for good; here the caller is told, and may ask again.
import * as React from "react";

export function useOnDemand<P>(load: () => Promise<React.ComponentType<P>>) {
  const [Loaded, setLoaded] = React.useState<React.ComponentType<P> | null>(null);
  const [failed, setFailed] = React.useState(false);
  const ask = React.useCallback(() => {
    setFailed(false);
    load().then((component) => setLoaded(() => component), () => setFailed(true));
  }, [load]);
  return { Loaded, failed, ask };
}
