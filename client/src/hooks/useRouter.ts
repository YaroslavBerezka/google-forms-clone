import { useState, useEffect } from "react";

export function useRouter() {
  const [hash, setHash] = useState(window.location.hash || "#/");

  useEffect(() => {
    const handler = () => setHash(window.location.hash || "#/");
    window.addEventListener("hashchange", handler);
    return () => window.removeEventListener("hashchange", handler);
  }, []);

  const navigate = (path: string) => {
    window.location.hash = path;
  };
  return { currentPath: hash.replace("#", ""), navigate };
}

export function matchRoute(
  routePattern: string,
  currentPath: string,
): Record<string, string> | null {
  const patternParts = routePattern.split("/").filter(Boolean);
  const pathParts = currentPath.split("/").filter(Boolean);
  if (patternParts.length !== pathParts.length) return null;

  const params: Record<string, string> = {};
  for (let i = 0; i < patternParts.length; i++) {
    if (patternParts[i].startsWith(":")) {
      params[patternParts[i].substring(1)] = pathParts[i];
    } else if (patternParts[i] !== pathParts[i]) {
      return null;
    }
  }
  return params;
}
