const DEBUG_MODE_ATTRIBUTE = "data-dn-debug-mode";

const getDocumentBody = () => {
  if (typeof document === "undefined") {
    return null;
  }

  return document.body;
};

export const setDensityDebugMode = (enabled: boolean): void => {
  const body = getDocumentBody();

  if (!body) {
    return;
  }

  if (enabled) {
    body.setAttribute(DEBUG_MODE_ATTRIBUTE, "");
    return;
  }

  body.removeAttribute(DEBUG_MODE_ATTRIBUTE);
};

export const getDensityDebugMode = (): boolean => {
  const body = getDocumentBody();

  if (!body) {
    return false;
  }

  return body.hasAttribute(DEBUG_MODE_ATTRIBUTE);
};

export const toggleDensityDebugMode = (): boolean => {
  const enabled = !getDensityDebugMode();

  setDensityDebugMode(enabled);

  return enabled;
};
