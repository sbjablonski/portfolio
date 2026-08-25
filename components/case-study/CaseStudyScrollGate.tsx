"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";

export type CaseStudyScrollGateHandler = {
  /** Return true when the gesture is consumed (frame should not advance). */
  tryAdvance: (direction: 1 | -1) => boolean;
};

type ScrollGateContextValue = {
  register: (handler: CaseStudyScrollGateHandler) => () => void;
};

const CaseStudyScrollGateContext =
  createContext<ScrollGateContextValue | null>(null);

export function CaseStudyScrollGateProvider({
  register,
  children,
}: {
  register: ScrollGateContextValue["register"];
  children: ReactNode;
}) {
  return (
    <CaseStudyScrollGateContext value={{ register }}>
      {children}
    </CaseStudyScrollGateContext>
  );
}

/** Register a frame-local scroll consumer (e.g. carousel sub-steps). */
export function useCaseStudyScrollGate(handler: CaseStudyScrollGateHandler | null) {
  const context = useContext(CaseStudyScrollGateContext);
  const handlerRef = useRef(handler);
  handlerRef.current = handler;

  useEffect(() => {
    if (!context || !handler) return;

    return context.register({
      tryAdvance: (direction) =>
        handlerRef.current?.tryAdvance(direction) ?? false,
    });
  }, [context, handler]);
}
