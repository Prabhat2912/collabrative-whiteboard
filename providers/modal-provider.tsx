"use client";
import RenameModal from "@/components/modals/rename-modal";
import { useSyncExternalStore } from "react";

const ModalProvider = () => {
  // Render modals client-side only (portals need the DOM).
  const isMounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  if (!isMounted) {
    return null;
  }

  return (
    <>
      <RenameModal />
    </>
  );
};

export default ModalProvider;
