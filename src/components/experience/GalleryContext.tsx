import { createContext, useContext } from "react";

export const GalleryContext = createContext<(photoId: string) => void>(() => {});

export const useOpenPhoto = () => useContext(GalleryContext);
