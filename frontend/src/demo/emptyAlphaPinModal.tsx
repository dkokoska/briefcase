import React from "react";

interface AlphaPinModalProps {
  open: boolean;
  pinEnabled?: boolean;
  onClose: () => void;
  onSavedToast?: (tone: "ok" | "err", message: string) => void;
}

export const AlphaPinModal: React.FC<AlphaPinModalProps> = () => null;
