"use client";

import Link from "next/link";
import * as S from "./styles";

function MarkGlyph() {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M7.5 21.5L16 26l8.5-4.5"
        stroke="white"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.5"
      />
      <path
        d="M7.5 16.25L16 20.75l8.5-4.5"
        stroke="white"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.78"
      />
      <path d="M16 5.5l8.5 4.6L16 14.7 7.5 10.1 16 5.5z" fill="white" />
    </svg>
  );
}

export default function Logo({
  size = 34,
  light = false,
  withText = true,
  href = "/",
}: {
  size?: number;
  light?: boolean;
  withText?: boolean;
  href?: string | null;
}) {
  const content = (
    <S.Wrapper $size={size}>
      <S.Mark $size={size}>
        <MarkGlyph />
      </S.Mark>
      {withText && (
        <S.Wordmark $size={size} $light={light}>
          Gen<em>Site</em>
        </S.Wordmark>
      )}
    </S.Wrapper>
  );

  if (href === null) return content;
  return (
    <Link href={href} aria-label="GenSite — início">
      {content}
    </Link>
  );
}
