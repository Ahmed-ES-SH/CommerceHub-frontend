"use client";

import { useEffect, useRef, useState } from "react";

export function useCreateStoreLogoPreview() {
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const logoUrlRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (logoUrlRef.current) URL.revokeObjectURL(logoUrlRef.current);
    };
  }, []);

  function updateLogoPreview(file: File | null) {
    if (logoUrlRef.current) URL.revokeObjectURL(logoUrlRef.current);
    const url = file ? URL.createObjectURL(file) : null;
    logoUrlRef.current = url;
    setLogoUrl(url);
  }

  return { logoUrl, updateLogoPreview };
}
